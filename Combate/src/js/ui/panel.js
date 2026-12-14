import { on, update, S } from '../app.js';
import { esc, iniciales, abrirModal, cerrarModal } from './util.js';
import { BANDOS, porId, activo, bloqueoAccion, masCercano, empates } from '../state.js';
import { ACCIONES, TIPOS_ACCION, ZONAS, zonaDe, TIPOS_DANO, REGLA_CD_MAXIMO, DIFICULTADES } from '../rules.js';

/** Panel derecho: la ficha seleccionada y lo que puede hacer ahora. */
export function renderPanel(s) {
  const el = document.getElementById('panel');
  const c = porId(s, s.seleccion) || activo(s);
  el.innerHTML = c ? ficha(s, c) : vacio(s);
}

function vacio(s) {
  if (!s.combatientes.length)
    return `<div class="panel-vacio">
      <h2>Prepara el encuentro</h2>
      <p>Añade a los jugadores y a sus rivales, colócalos en el tapete y tira la iniciativa.</p>
      <button class="btn primario" data-act="nuevo-combatiente">Añadir combatiente</button>
      <button class="btn sutil" data-act="cargar-demo">Probar con un encuentro de ejemplo</button>
    </div>`;
  return `<div class="panel-vacio"><p>Pulsa una ficha del tapete o de la pista de turnos para verla aquí.</p>${preparacion(s)}</div>`;
}

function preparacion(s) {
  if (s.iniciado) return '';
  const con = s.combatientes.filter((c) => c.iniciativa != null).length;
  const n = s.combatientes.length;
  const falta = con < n ? `Faltan ${n - con} iniciativas: quien no la tenga se queda fuera del orden.` : empates(s).length ? 'Hay un empate en la iniciativa.' : 'Todos tienen iniciativa.';
  return `<div class="prep">
    <p>${falta}</p>
    <button class="btn primario ancho" data-act="iniciar" ${con ? '' : 'disabled'}>Empezar combate</button>
  </div>`;
}

function ficha(s, c) {
  const b = BANDOS[c.bando] || BANDOS.neutral;
  const suTurno = s.iniciado && s.orden[s.turno] === c.id;
  const act = activo(s);
  const pct = c.vidaMax ? Math.max(0, Math.min(100, (c.vida / c.vidaMax) * 100)) : 0;
  const cerca = masCercano(s, c);
  const pierde = c.estados.find((e) => (e.bloquea || []).includes('turno'));
  const cds = Object.entries(c.cds).filter(([, v]) => v.turnos === 'combate' || v.turnos > 0);

  return `<article class="hoja" style="--tinta:${b.color}">
    <header class="hoja-cab">
      <span class="base">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</span>
      <div class="hoja-id">
        <h2>${esc(c.nombre)}</h2>
        <p>${b.nombre}${c.nivel ? `, nivel ${c.nivel}` : ''}${suTurno ? ' <em class="turno">Su turno</em>' : ''}</p>
      </div>
      <button class="btn sutil" data-act="abrir-ficha" data-id="${c.id}">Editar</button>
    </header>

    <section class="vida-bloque">
      <div class="vida-num"><b>${c.vida}</b><span>de ${c.vidaMax} PV</span>${c.sobrearmadura > 0 ? `<span class="sa-num">+${c.sobrearmadura} de sobrearmadura</span>` : ''}</div>
      <div class="vida-barra ${pct <= 30 ? 'baja' : pct <= 60 ? 'media' : ''}"><i style="width:${pct}%"></i>${c.noCurable ? `<i class="nc" style="width:${Math.min(100, (c.noCurable / c.vidaMax) * 100)}%" title="No se puede curar hasta la siguiente ronda"></i>` : ''}</div>
      <form class="vida-ajuste" data-form="vida" data-id="${c.id}">
        <input type="number" inputmode="numeric" min="0" name="n" placeholder="Cantidad" aria-label="Cantidad">
        <button class="btn rojo" name="modo" value="dano">Daño</button>
        <button class="btn verde" name="modo" value="curar">Curar</button>
        <button class="btn sutil" name="modo" value="sa" title="Dar sobrearmadura">Escudo</button>
      </form>
      ${c.caido ? `<p class="alerta">Caído: le quedan ${c.caido.turnos} turno(s) para recibir ${Math.ceil(c.vidaMax / 3)} de curación (lleva ${c.caido.curado}). <button class="enlace" data-act="caido-estabilizar" data-id="${c.id}">Estabilizar</button></p>` : ''}
      ${c.muerto ? `<p class="alerta">Muerto. <button class="enlace" data-act="revivir" data-id="${c.id}">Devolver al combate</button></p>` : ''}
    </section>

    ${cerca ? `<p class="cerca">Enemigo más cercano: ${esc(cerca.c.nombre)}, a <b class="${zonaDe(cerca.d)}">${cerca.d} m</b> (${ZONAS[zonaDe(cerca.d)].nombre.toLowerCase()}).</p>` : ''}

    ${suTurno ? turno(c, pierde) : s.iniciado && act && act.id !== c.id && !c.muerto ? `<button class="btn primario ancho" data-act="atacar-a" data-id="${c.id}">${esc(act.nombre)} ataca a ${esc(c.nombre)}</button>` : ''}
    ${!s.iniciado ? preparacion(s) : ''}

    <section class="bloque">
      <div class="bloque-cab"><h3>Estados y recargas</h3><button class="enlace" data-act="add-estado" data-id="${c.id}">Añadir estado</button></div>
      ${
        c.estados.length || cds.length
          ? `<ul class="marcas">
        ${c.estados.map((e) => `<li style="--c:${e.color}" title="${esc(e.nota || '')}"><span>${esc(e.icono)} ${esc(e.nombre)}</span>${e.turnos != null ? `<button class="ico" data-act="ajustar-estado" data-id="${c.id}" data-e="${e.id}" data-d="-1" aria-label="Un turno menos">−</button><b>${e.turnos}</b><button class="ico" data-act="ajustar-estado" data-id="${c.id}" data-e="${e.id}" data-d="1" aria-label="Un turno más">+</button>` : '<b>∞</b>'}<button class="ico" data-act="quitar-estado" data-id="${c.id}" data-e="${e.id}" aria-label="Quitar">×</button></li>`).join('')}
        ${cds.map(([k, v]) => `<li class="cd"><span>⏳ ${esc(v.nombre)}</span>${v.turnos === 'combate' ? '<b>usada</b>' : `<button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="-1" aria-label="Reducir recarga">−</button><b>${v.turnos}</b><button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="1" aria-label="Aumentar recarga">+</button>`}<button class="ico" data-act="ajustar-cd" data-id="${c.id}" data-k="${esc(k)}" data-d="-99" aria-label="Quitar recarga">×</button></li>`).join('')}
      </ul>`
          : '<p class="nada">Nada activo.</p>'
      }
    </section>

    ${historial(s)}
  </article>`;
}

function turno(c, pierde) {
  if (pierde) return `<div class="turno-caja"><p class="alerta">${esc(pierde.nombre)}: este turno no actúa.</p><button class="btn primario ancho" data-act="siguiente">Pasar al siguiente</button></div>`;
  const pip = (k) => `<button class="pip ${k} ${c.turno[k] ? 'gastada' : ''}" data-act="toggle-eco" data-k="${k}" data-id="${c.id}" aria-pressed="${c.turno[k]}" title="${c.turno[k] ? 'Gastada: pulsa para devolverla' : 'Disponible: pulsa para gastarla'}">${TIPOS_ACCION[k].corto}</button>`;
  const habs = (c.habilidades || []).filter((h) => h.accion !== 'pasiva');
  return `<div class="turno-caja">
    <div class="pips" role="group" aria-label="Acciones de este turno">${pip('regular')}${pip('menor')}${pip('defensiva')}</div>
    <div class="botonera">
      <button class="btn primario" data-act="accion" data-k="atacar" data-id="${c.id}">Atacar</button>
      <button class="btn" data-act="moverse" data-id="${c.id}">Moverse</button>
      <button class="btn" data-act="otra-accion" data-id="${c.id}">Otra acción</button>
    </div>
    ${habs.length ? `<ul class="habs">${habs.map((h) => hab(c, h)).join('')}</ul>` : ''}
  </div>`;
}

function hab(c, h) {
  const t = TIPOS_ACCION[h.accion] || TIPOS_ACCION.regular;
  const cd = c.cds[`hab:${h.id}`];
  const enCd = cd && (cd.turnos === 'combate' || cd.turnos > 0);
  return `<li><button class="hab ${enCd ? 'bloq' : ''}" data-act="habilidad" data-id="${c.id}" data-h="${h.id}" title="${esc(h.texto || '')}">
    <span>${esc(h.nombre)}</span><small>${t.corto}${enCd ? `, recarga ${cd.turnos === 'combate' ? 'usada' : cd.turnos}` : h.cd ? `, CD ${h.cd === 'combate' ? '1 por combate' : h.cd}` : ''}</small>
  </button></li>`;
}

function historial(s) {
  const ult = s.log.filter((l) => l.tipo !== 'turno').slice(-4).reverse();
  return `<section class="bloque historial">
    <div class="bloque-cab"><h3>Lo último</h3><button class="enlace" data-act="ver-historial">Ver el historial</button></div>
    ${ult.length ? `<ol>${ult.map((l) => `<li>${esc(l.texto.split('\n')[0].replace(/\*\*/g, '').replace(/`/g, ''))}</li>`).join('')}</ol>` : '<p class="nada">Todavía no ha pasado nada.</p>'}
  </section>`;
}

/* ---------- Otras acciones ---------- */

on('otra-accion', (el) => {
  const c = porId(S(), el.dataset.id);
  const lista = ACCIONES.filter((a) => !a.ataque && a.flujo !== 'movimiento' && a.tipo !== 'defensiva' && (!a.clase || (c.clases || []).some((k) => k.clase === a.clase)));
  const fila = (a) => {
    const motivo = bloqueoAccion(c, a);
    const t = TIPOS_ACCION[a.tipo];
    return `<li><button class="opcion ${motivo ? 'bloq' : ''}" data-act="accion" data-k="${a.k}" data-id="${c.id}">
      <b>${esc(a.nombre)}</b><span>${t.nombre}${a.cd ? `, CD ${a.cd}` : ''}${motivo ? `. ${esc(motivo)}` : ''}</span><small>${esc(a.desc)}</small></button></li>`;
  };
  abrirModal(
    `<header class="m-cab"><h2>Otra acción de ${esc(c.nombre)}</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header>
    <div class="m-cuerpo"><ul class="opciones">${lista.map(fila).join('')}</ul>
    <p class="nota">Esquive, Proteger y Sacrificio Supremo se eligen al recibir un ataque. ${esc(REGLA_CD_MAXIMO)}</p></div>`,
    { clase: 'estrecho' },
  );
});

on('moverse', async (el) => {
  const { abrirMovimiento } = await import('./acciones.js');
  abrirMovimiento(porId(S(), el.dataset.id));
});

on('atacar-a', async (el) => {
  const { abrirAtaque } = await import('./ataque.js');
  abrirAtaque({ objetivoId: el.dataset.id });
});

on('abrir-ficha', async (el) => {
  const { abrirFicha } = await import('./ficha.js');
  abrirFicha(el.dataset.id);
});

/* ---------- Historial completo ---------- */

on('ver-historial', () => abrirHistorial());

export function abrirHistorial() {
  const s = S();
  const fmt = (t) =>
    esc(t)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n&gt; ?/g, '<br>')
      .replace(/\n/g, '<br>');
  abrirModal(
    `<header class="m-cab"><h2>Historial del combate</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header>
    <div class="m-cuerpo">
      <div class="fila-botones"><button class="btn" data-act="copiar-log" data-que="ronda">Copiar la ronda para Discord</button><button class="btn sutil" data-act="copiar-log" data-que="todo">Copiar todo</button><button class="btn sutil rojo" data-act="limpiar-log">Vaciar</button></div>
      <ol class="log">${s.log.map((l) => `<li class="l-${l.tipo || 'info'}"><span>${fmt(l.texto)}</span>${l.discord ? `<button class="ico" data-act="copiar" data-texto="${esc(l.discord)}" title="Copiar para Discord" aria-label="Copiar para Discord">⧉</button>` : ''}</li>`).join('') || '<li class="nada">Todavía no ha pasado nada.</li>'}</ol>
    </div>`,
  );
  document.querySelector('.modal .log')?.lastElementChild?.scrollIntoView({ block: 'end' });
}

function textoLog(s, que) {
  let l = s.log;
  if (que === 'ronda') {
    const i = l.map((x) => x.tipo).lastIndexOf('ronda');
    if (i >= 0) l = l.slice(i);
  }
  return l.map((x) => (x.discord ? x.discord : x.tipo === 'ronda' ? `**${x.texto}**` : `• ${x.texto}`)).join('\n');
}

on('copiar-log', async (el) => {
  const { copiar } = await import('./util.js');
  copiar(textoLog(S(), el.dataset.que), 'Historial copiado para Discord');
});
on('limpiar-log', () => {
  if (!confirm('¿Vaciar el historial del combate?')) return;
  update((s) => (s.log = []), 'vaciar historial');
  cerrarModal();
});

on('ver-tipos', () =>
  abrirModal(
    `<header class="m-cab"><h2>Tipos de daño</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header><div class="m-cuerpo"><dl class="ref">${Object.values(TIPOS_DANO)
      .map((t) => `<dt style="--c:${t.color}">${t.icono} ${t.nombre}</dt><dd>${esc(t.desc)}</dd>`)
      .join('')}</dl><p class="nota">Cada personaje puede tener 2 tipos de daño activos.</p></div>`,
  ),
);

on('dificultades', () =>
  abrirModal(
    `<header class="m-cab"><h2>Dificultades de desafío</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header><div class="m-cuerpo"><dl class="ref">${DIFICULTADES.map((d) => `<dt>${d.nombre}</dt><dd>${d.n === 1 ? 'Cualquier resultado menos 1' : `${d.min} o más`}</dd>`).join('')}</dl><p class="nota">Un 1 natural siempre falla y un 20 natural siempre acierta. Ventaja: 2d20k1. Desventaja: 2d20kl1.</p></div>`,
    { clase: 'estrecho' },
  ),
);
