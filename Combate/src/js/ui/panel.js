import { app, on, update, S } from '../app.js';
import { esc, iniciales, barraVida, chipComando, toast, copiar, tirarAqui } from './util.js';
import { BANDOS, porId, activo, bloqueoAccion, statEfectiva, empates, masCercano } from '../state.js';
import { ACCIONES, TIPOS_ACCION, STATS, STAT, comandoDesafio, ZONAS, zonaDe, distancia, REGLA_CD_MAXIMO, TIPOS_DANO } from '../rules.js';
import { tirar, comando, validar, fmtDados } from '../dice.js';
import { renderFicha } from './ficha.js';

const root = () => document.getElementById('panel');

const TABS = [
  ['turno', '⚔', 'Turno'],
  ['ficha', '📜', 'Ficha'],
  ['registro', '🕮', 'Registro'],
  ['dados', '🎲', 'Dados'],
];

export function renderPanel(s) {
  const el = root();
  const tab = app.ui.tab;
  // Conservar lo escrito en la consola de dados entre repintados
  const consola = document.getElementById('dc-expr')?.value ?? '';
  el.innerHTML = `
    <nav class="tabs" role="tablist">${TABS.map(([k, i, t]) => `<button role="tab" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}" data-act="tab" data-tab="${k}"><span>${i}</span>${t}${k === 'registro' && s.log.length ? `<small>${s.log.length}</small>` : ''}</button>`).join('')}</nav>
    <div class="tab-cuerpo" id="tab-cuerpo">${tab === 'turno' ? turno(s) : tab === 'ficha' ? renderFicha(s) : tab === 'registro' ? registro(s) : dados(s)}</div>`;
  if (tab === 'dados') {
    const inp = document.getElementById('dc-expr');
    if (inp) inp.value = consola;
  }
  if (tab === 'registro') {
    const l = el.querySelector('.log');
    if (l) l.scrollTop = l.scrollHeight;
  }
}

/* ---------- Turno ---------- */

function turno(s) {
  if (!s.iniciado) return preparacion(s);
  const c = activo(s);
  if (!c) return '<p class="pista">No queda nadie en el orden de turno.</p>';
  const b = BANDOS[c.bando] || BANDOS.neutral;
  const pierde = c.estados.find((e) => (e.bloquea || []).includes('turno'));
  const grupos = { ataque: [], movimiento: [], otras: [], defensivas: [] };
  for (const a of ACCIONES) {
    if (a.k === 'pasar') continue;
    if (a.clase && !(c.clases || []).some((k) => k.clase === a.clase)) continue;
    const g = a.tipo === 'defensiva' ? 'defensivas' : a.ataque ? 'ataque' : a.flujo === 'movimiento' ? 'movimiento' : 'otras';
    grupos[g].push(a);
  }
  const boton = (a) => {
    const motivo = bloqueoAccion(c, a);
    const t = TIPOS_ACCION[a.tipo];
    const cd = c.cds[a.k];
    return `<button class="accion-b ${motivo ? 'bloq' : ''}" style="--c:${t.color}" data-act="accion" data-k="${a.k}" data-id="${c.id}" title="${esc(`${a.nombre} · ${t.nombre}${a.cd ? ` · CD ${a.cd}` : ''}\n${a.desc}${motivo ? `\n⚠ ${motivo}` : ''}`)}">
      <span class="ai">${a.icono}</span><span class="an">${esc(a.nombre)}</span>
      ${cd ? `<i class="cd">${cd.turnos === 'combate' ? '✓' : cd.turnos}</i>` : a.cd ? `<i class="cd-base">${a.cd}</i>` : ''}
    </button>`;
  };
  const habs = (c.habilidades || []).filter((h) => h.accion !== 'pasiva');
  const pasivas = (c.habilidades || []).filter((h) => h.accion === 'pasiva');
  const cds = Object.entries(c.cds).filter(([, v]) => v.turnos === 'combate' || v.turnos > 0);
  const cerca = masCercano(s, c);
  return `
  <div class="turno-cab" style="--bando:${b.color}">
    <div class="avatar grande">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</div>
    <div class="tc-info">
      <span class="m-eti">Ronda ${s.ronda} · ${b.nombre}${c.nivel ? ` · Nv ${c.nivel}` : ''}</span>
      <h2>${esc(c.nombre)}</h2>
      ${barraVida(c, { grande: true })}
    </div>
  </div>
  ${c.caido ? `<div class="banner mal">💀 Caído: ${c.caido.turnos} turno(s) para recibir ${Math.ceil(c.vidaMax / 3)} de curación (lleva ${c.caido.curado}). <button class="btn mini" data-act="caido-estabilizar" data-id="${c.id}">Estabilizar</button></div>` : ''}
  ${c.muerto ? `<div class="banner mal">☠ Muerto. <button class="btn mini" data-act="revivir" data-id="${c.id}">Revivir</button></div>` : ''}
  ${pierde ? `<div class="banner aviso">⏭ ${esc(pierde.nombre)}: este turno no actúa. <button class="btn mini" data-act="siguiente">Pasar al siguiente</button></div>` : ''}
  <div class="rapido">
    <input id="rp-${c.id}" type="number" inputmode="numeric" placeholder="Cantidad" aria-label="Cantidad">
    <button class="btn mini rojo" data-act="rapido" data-modo="dano" data-id="${c.id}">− Daño</button>
    <button class="btn mini verde" data-act="rapido" data-modo="curar" data-id="${c.id}">＋ Curar</button>
    <button class="btn mini" data-act="rapido" data-modo="sa" data-id="${c.id}" title="Dar sobrearmadura">🛡</button>
    ${c.sobrearmadura > 0 ? `<button class="btn mini ghost" data-act="quitar-sa" data-id="${c.id}" title="Quitarse la sobrearmadura (Acción Menor, CD 3)">🛡✕</button>` : ''}
  </div>
  <div class="eco-grande" role="group" aria-label="Acciones de este turno">
    ${['regular', 'menor', 'defensiva']
      .map((k) => `<button class="eco-b ${k} ${c.turno[k] ? 'usada' : ''}" data-act="toggle-eco" data-k="${k}" data-id="${c.id}" title="Pulsa para marcar o desmarcar"><i></i>${TIPOS_ACCION[k].corto}<small>${c.turno[k] ? 'gastada' : 'disponible'}</small></button>`)
      .join('')}
  </div>
  ${cerca ? `<p class="cercano">Enemigo más cercano: <b>${esc(cerca.c.nombre)}</b> a <b style="color:${ZONAS[zonaDe(cerca.d)].color}">${cerca.d} m</b> (${ZONAS[zonaDe(cerca.d)].nombre})</p>` : ''}
  <section class="bloque"><h3>Atacar</h3><div class="acciones">${grupos.ataque.map(boton).join('')}</div></section>
  <section class="bloque"><h3>Moverse</h3><div class="acciones">${grupos.movimiento.map(boton).join('')}</div></section>
  ${habs.length ? `<section class="bloque"><h3>Habilidades</h3><div class="acciones">${habs.map((h) => habBoton(c, h)).join('')}</div></section>` : ''}
  <section class="bloque"><h3>Otras acciones</h3><div class="acciones">${grupos.otras.map(boton).join('')}</div></section>
  <details class="bloque plegable"><summary><h3>Defensivas (se usan al recibir un ataque)</h3></summary><div class="acciones">${grupos.defensivas.map(boton).join('')}</div></details>
  ${pasivas.length ? `<details class="bloque plegable"><summary><h3>Pasivas (${pasivas.length})</h3></summary><ul class="pasivas">${pasivas.map((h) => `<li><b>${esc(h.nombre)}</b> ${esc((h.texto || '').split('\n')[0])}</li>`).join('')}</ul></details>` : ''}
  <section class="bloque">
    <h3>Estados y recargas <button class="btn mini" data-act="add-estado" data-id="${c.id}">＋ Estado</button></h3>
    ${estadosHtml(c)}
    ${cds.length ? `<ul class="cds">${cds.map(([k, v]) => `<li><span>⏳ ${esc(v.nombre)}</span><b>${v.turnos === 'combate' ? 'usada' : `${v.turnos} t`}</b>${v.turnos !== 'combate' ? `<button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="-1" title="Reducir CD">−</button><button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="1" title="Aumentar CD">＋</button>` : `<button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="-99" title="Quitar">✕</button>`}</li>`).join('')}</ul><p class="pista">${esc(REGLA_CD_MAXIMO)}</p>` : '<p class="pista">Sin recargas activas.</p>'}
  </section>
  <button class="btn primario ancho fin-turno" data-act="siguiente">Terminar turno <kbd>N</kbd></button>`;
}

export function estadosHtml(c) {
  if (!c.estados.length) return '<p class="pista">Sin estados.</p>';
  return `<ul class="estados">${c.estados
    .map(
      (e) => `<li style="--c:${e.color}" title="${esc(e.nota || '')}"><span class="chip-e">${esc(e.icono)}</span><span class="en">${esc(e.nombre)}${e.nota ? `<small>${esc(e.nota)}</small>` : ''}</span>
      ${e.turnos != null ? `<button class="ico" data-act="ajustar-estado" data-id="${c.id}" data-e="${e.id}" data-d="-1">−</button><b>${e.turnos}${e.fresco ? '<sup title="Aplicado este turno: empieza a contar al terminarlo">•</sup>' : ''}</b><button class="ico" data-act="ajustar-estado" data-id="${c.id}" data-e="${e.id}" data-d="1">＋</button>` : '<b>∞</b>'}
      <button class="ico" data-act="quitar-estado" data-id="${c.id}" data-e="${e.id}" title="Quitar">✕</button></li>`,
    )
    .join('')}</ul>`;
}

function habBoton(c, h) {
  const t = TIPOS_ACCION[h.accion] || TIPOS_ACCION.regular;
  const cd = c.cds[`hab:${h.id}`];
  const bloq = cd && (cd.turnos === 'combate' || cd.turnos > 0) ? `En CD: ${cd.turnos === 'combate' ? 'usada' : cd.turnos}` : h.accion && c.turno[h.accion] ? `Ya gastó su ${t.nombre}` : '';
  return `<button class="accion-b hab ${bloq ? 'bloq' : ''}" style="--c:${t.color}" data-act="habilidad" data-id="${c.id}" data-h="${h.id}" title="${esc(`${h.nombre} · ${t.nombre}${h.cd ? ` · CD ${h.cd}` : ''}${h.origen ? ` · ${h.origen}` : ''}\n${h.texto || ''}${bloq ? `\n⚠ ${bloq}` : ''}`)}">
    <span class="ai">${h.ataque || h.dado ? '✦' : '✧'}</span><span class="an">${esc(h.nombre)}</span>
    ${cd ? `<i class="cd">${cd.turnos === 'combate' ? '✓' : cd.turnos}</i>` : h.cd ? `<i class="cd-base">${h.cd === 'combate' ? '1×' : h.cd}</i>` : ''}
  </button>`;
}

function preparacion(s) {
  const n = s.combatientes.length;
  const conIni = s.combatientes.filter((c) => c.iniciativa != null).length;
  const emp = empates(s).length;
  const pasos = [
    [n > 0, `Añade combatientes <small>(${n})</small>`, 'Jugadores, aliados y enemigos. Guarda los habituales como plantilla.'],
    [n > 0, 'Colócalos en el campo', 'Arrastra las fichas. Por defecto todos empiezan en el metro 0 (CaC).'],
    [n > 0 && conIni === n && !emp, `Tira la iniciativa <small>(${conIni}/${n})</small>`, 'Desafío de Destreza: 1d20 + 1 por cada 10 DES. Los empates se repiten.'],
  ];
  return `<div class="prep">
    <h2>Preparar el encuentro</h2>
    <ol class="pasos-prep">${pasos.map(([ok, t, d]) => `<li class="${ok ? 'ok' : ''}"><i>${ok ? '✓' : ''}</i><div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ol>
    <button class="btn primario ancho" data-act="iniciar" ${conIni ? '' : 'disabled'}>⚔ Comenzar combate</button>
    ${conIni && conIni < n ? `<p class="pista">Quien no tenga iniciativa se quedará fuera del orden.</p>` : ''}
    ${referencia()}
  </div>`;
}

function referencia() {
  return `<details class="bloque plegable ref" open><summary><h3>Reglas rápidas</h3></summary>
    <ul class="lista-ref">
      <li><b>Daño</b><span>Ataque (1d stat + bonos) − Defensa (1d CON + bonos)</span></li>
      <li><b>Crítico</b><span>Dado de stat &gt; 3/4 de su máximo → +25% (Cortante +50%)</span></li>
      <li><b>Fallo crítico</b><span>1 natural: pierde el próximo turno</span></li>
      <li><b>Vida</b><span>CON × 5. A 0: 2 turnos para curar 1/3 o muere</span></li>
      <li><b>Por turno</b><span>1 Regular · 1 Menor · 1 Defensiva</span></li>
      ${Object.values(ZONAS).map((z) => `<li><b style="color:${z.color}">${z.nombre}</b><span>${z.rango}</span></li>`).join('')}
    </ul>
    <button class="btn mini ghost" data-act="dificultades">Dificultades de desafío</button>
    <button class="btn mini ghost" data-act="ver-tipos">Tipos de daño</button>
  </details>`;
}

/* ---------- Registro ---------- */

const FILTROS = [
  ['todo', 'Todo'],
  ['ataque', 'Ataques'],
  ['dano', 'Daño/curas'],
  ['estado', 'Estados'],
  ['mov', 'Movimiento'],
];

function registro(s) {
  const f = app.ui.filtroLog;
  const pasa = (l) => f === 'todo' || l.tipo === f || (f === 'dano' && (l.tipo === 'curacion' || l.tipo === 'muerte')) || l.tipo === 'ronda';
  const lista = s.log.filter(pasa);
  return `<div class="log-cab">
      <div class="seg">${FILTROS.map(([k, t]) => `<button class="${f === k ? 'on' : ''}" data-act="filtro-log" data-f="${k}">${t}</button>`).join('')}</div>
      <div class="log-btns">
        <button class="btn mini" data-act="copiar-log" data-que="ronda" title="Copia la ronda actual con formato de Discord">⧉ Ronda</button>
        <button class="btn mini ghost" data-act="copiar-log" data-que="todo">⧉ Todo</button>
        <button class="btn mini ghost" data-act="limpiar-log" title="Vaciar el registro">🗑</button>
      </div>
    </div>
    <ol class="log">${lista.length ? lista.map((l) => `<li class="l-${l.tipo || 'info'}"><div class="lt">${l.tipo === 'ronda' ? `<b>${esc(l.texto)}</b>` : formatear(l.texto)}</div>${l.discord ? `<button class="ico" data-act="copiar" data-texto="${esc(l.discord)}" title="Copiar para Discord">⧉</button>` : ''}</li>`).join('') : '<li class="pista">Aquí aparecerá todo lo que pase en el combate.</li>'}</ol>`;
}

function formatear(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n&gt; ?/g, '<br>')
    .replace(/\n/g, '<br>');
}

function textoLog(s, que) {
  let l = s.log;
  if (que === 'ronda') {
    const i = l.map((x) => x.tipo).lastIndexOf('ronda');
    l = i >= 0 ? l.slice(i) : l;
  }
  return l.map((x) => (x.discord ? x.discord : x.tipo === 'ronda' ? `**${x.texto}**` : `• ${x.texto}`)).join('\n');
}

/* ---------- Dados ---------- */

function dados(s) {
  const c = porId(s, s.seleccion) || activo(s);
  const hist = app.ui.historialDados;
  return `<div class="consola">
    <form class="dc-form" data-form="dados">
      <input id="dc-expr" placeholder="1d20+3, 4d6d1, 2d20k1, 6#4d6d1…" autocomplete="off" spellcheck="false" aria-label="Tirada en sintaxis Rollem">
      <button class="btn primario" type="submit">Tirar</button>
    </form>
    <p class="pista" id="dc-err"></p>
    <div class="rapidos">${[4, 6, 8, 10, 12, 20, 100].map((n) => `<button class="btn mini" data-act="dado-rapido" data-e="1d${n}">d${n}</button>`).join('')}
      <button class="btn mini" data-act="dado-rapido" data-e="2d20k1">V</button><button class="btn mini" data-act="dado-rapido" data-e="2d20kl1">D</button><button class="btn mini" data-act="dado-rapido" data-e="4dF">dF</button></div>
    ${
      c
        ? `<section class="bloque"><h3>Tiradas de ${esc(c.nombre)}</h3><div class="cmds-pj">
      ${STATS.map((x) => `<div class="cmd-fila"><b style="color:${x.color}">${x.abbr} ${statEfectiva(c, x.k)}</b>${chipComando(`1d${Math.max(2, statEfectiva(c, x.k))}${c.bonos?.[x.k] ? `+${c.bonos[x.k].replace(/^\+/, '')}` : ''}`, { destino: '#dc-null' })}${chipComando(comandoDesafio(statEfectiva(c, x.k)), { destino: '#dc-null', etiqueta: 'Desafío' })}</div>`).join('')}
    </div></section>`
        : ''
    }
    <section class="bloque"><h3>Historial</h3>
      <ol class="hist-dados">${hist.length ? hist.map((h) => `<li><code>${esc(h.cmd)}</code><span>${h.lineas.map((x) => formatear(x)).join('<br>')}</span><b>${h.total}</b></li>`).join('') : '<li class="pista">Las tiradas que hagas aquí usan exactamente la sintaxis de Rollem.</li>'}</ol>
    </section>
    <details class="bloque plegable"><summary><h3>Chuleta de Rollem</h3></summary>
      <ul class="lista-ref">
        <li><b>XdY</b><span>Tira X dados de Y caras</span></li>
        <li><b>XdY!</b> <b>XdY!Z</b><span>Explota con el máximo (o con Z+)</span></li>
        <li><b>XdYdZ</b> <b>XdYkZ</b> <b>XdYklZ</b><span>Quita los Z bajos · se queda Z altos · Z bajos</span></li>
        <li><b>XdYcZ</b><span>Resalta resultados ≥ Z (crítico)</span></li>
        <li><b>A++B</b> <b>A--B</b><span>Suma/resta a cada dado</span></li>
        <li><b>A&gt;&gt;B</b> <b>A&lt;&lt;B</b><span>Cuenta dados ≥ B / ≤ B</span></li>
        <li><b>N#A</b><span>Repite N veces (máx. 100)</span></li>
        <li><b>s#A</b><span>Resultado en spoiler</span></li>
        <li><b>&amp;5+3</b><span>Cuentas sin dados</span></li>
        <li><b>dF</b><span>Dados Fate (−, 0, +)</span></li>
      </ul>
      <p class="pista">Límites: 100 dados por tirada, sin dados de 1 cara ni números sueltos.</p>
    </details>
  </div>`;
}

export function tirarConsola(expr) {
  const err = document.getElementById('dc-err');
  const e = validar(expr);
  if (e) {
    if (err) err.textContent = `⚠ ${e}`;
    return;
  }
  const r = tirar(expr);
  const lineas = r.tiradas.map((t) => t.texto);
  const val = (t) => (t.exito != null ? `${Math.round(t.valor * 100) / 100} ${t.exito ? '✔' : '✘'}` : Math.round(t.total * 100) / 100);
  const total = r.tiradas.map(val).join(', ');
  app.ui.historialDados.unshift({ cmd: expr, lineas, total });
  app.ui.historialDados.length = Math.min(app.ui.historialDados.length, 40);
  app.render();
}

/* ---------- Eventos ---------- */

on('tab', (el) => {
  app.ui.tab = el.dataset.tab;
  app.render();
});
on('filtro-log', (el) => {
  app.ui.filtroLog = el.dataset.f;
  app.render();
});
on('copiar-log', (el) => copiar(textoLog(S(), el.dataset.que), 'Registro copiado para Discord'));
on('limpiar-log', () => {
  if (!confirm('¿Vaciar el registro del combate?')) return;
  update((s) => (s.log = []), 'vaciar registro');
});
on('dado-rapido', (el) => tirarConsola(el.dataset.e));
on('ver-tipos', async () => {
  const { abrirModal } = await import('./util.js');
  abrirModal(
    `<header class="m-cab"><h2>Tipos de daño</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header><div class="m-cuerpo"><ul class="lista-tipos">${Object.values(TIPOS_DANO)
      .map((t) => `<li style="--c:${t.color}"><span>${t.icono}</span><b>${t.nombre}</b><p>${esc(t.desc)}</p></li>`)
      .join('')}</ul><p class="pista">Un personaje solo puede tener 2 tipos de daño activos a la vez.</p></div>`,
  );
});

export { tirarAqui, comando, fmtDados, distancia, STAT };
