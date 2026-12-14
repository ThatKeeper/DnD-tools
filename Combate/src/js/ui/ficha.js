import { app, on, onCambio, update, S } from '../app.js';
import { esc, iniciales, toast, abrirModal, cerrarModal, num, copiar } from './util.js';
import { BANDOS, porId, activo, statEfectiva, recalcularVida, uid, plantillaDe, nuevoCombatiente, CLAVE_PLANTILLAS, registrar } from '../state.js';
import { STATS, STAT, TIPOS_DANO_LISTA, TIPOS_DANO, MAX_TIPOS_DANO, vidaMaxBase, TIPOS_ACCION, modDesafio } from '../rules.js';
import { validar, comando } from '../dice.js';

/** Abre la ficha de un combatiente para editarla. */
export function abrirFicha(id, { enfocarNombre = false } = {}) {
  app.ui.fichaId = id;
  abrirModal(`<div id="ficha-cuerpo">${renderFicha(S())}</div>`, { clase: 'modal-ficha', alCerrar: () => (app.ui.fichaId = null) });
  if (enfocarNombre) setTimeout(() => document.getElementById('ficha-nombre')?.select(), 40);
}

/** Repinta la ficha abierta tras un cambio, sin perder el campo en el que se estaba. */
export function refrescarFicha(s) {
  const el = document.getElementById('ficha-cuerpo');
  if (!el || !app.ui.fichaId) return;
  if (!porId(s, app.ui.fichaId)) return cerrarModal();
  const foco = document.activeElement?.closest('#ficha-cuerpo') ? document.activeElement.id : null;
  const scroll = el.closest('.modal')?.scrollTop;
  el.innerHTML = renderFicha(s);
  if (scroll != null) el.closest('.modal').scrollTop = scroll;
  if (foco) document.getElementById(foco)?.focus();
}

export function renderFicha(s) {
  const c = porId(s, app.ui.fichaId) || porId(s, s.seleccion) || activo(s);
  if (!c) return '<div class="vacio"><p>Selecciona un combatiente en la lista o en el campo para ver y editar su ficha.</p><button class="btn primario" data-act="nuevo-combatiente">Añadir combatiente</button></div>';
  const b = BANDOS[c.bando] || BANDOS.neutral;
  return `<header class="m-cab"><h2>Ficha de ${esc(c.nombre)}</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header>
  <div class="ficha m-cuerpo" style="--tinta:${b.color}">
    <div class="f-cab">
      <input id="fv-retrato" class="f-retrato" value="${esc(c.retrato)}" maxlength="4" data-cambio="ficha" data-k="retrato" placeholder="${esc(iniciales(c.nombre))}" title="Emoji o iniciales para la ficha" aria-label="Icono">
      <div class="f-nombre">
        <input id="ficha-nombre" value="${esc(c.nombre)}" data-cambio="ficha" data-k="nombre" aria-label="Nombre">
        <div class="bandos">${Object.entries(BANDOS).map(([k, v]) => `<button class="${c.bando === k ? 'on' : ''}" style="--c:${v.color}" data-act="ficha-bando" data-v="${k}">${v.nombre}</button>`).join('')}</div>
      </div>
      <label class="f-nivel">Nivel<input id="fv-nivel" type="number" min="0" max="20" value="${c.nivel || 0}" data-cambio="ficha" data-k="nivel" data-num></label>
    </div>

    <section class="bloque">
      <h3>Estadísticas <small>(1d stat para atacar · desafío +1 por cada 10)</small></h3>
      <div class="stats-ed">${STATS.map((x) => {
        const ef = statEfectiva(c, x.k);
        return `<div class="stat-ed" style="--c:${x.color}">
          <label for="st-${x.k}">${x.abbr}</label>
          <input id="st-${x.k}" type="number" min="0" max="99" value="${c.stats[x.k]}" data-cambio="ficha" data-k="stats.${x.k}" data-num>
          ${ef !== c.stats[x.k] ? `<small class="ef ${ef < c.stats[x.k] ? 'baja' : 'sube'}" title="Valor con estados">${ef}</small>` : `<small class="mod">+${modDesafio(c.stats[x.k])}</small>`}
          <input id="bo-${x.k}" class="bono ${c.bonos?.[x.k] && validar(`1d2+${String(c.bonos[x.k]).replace(/^\+/, '')}`) ? 'mal' : ''}" value="${esc(c.bonos?.[x.k] || '')}" data-cambio="ficha" data-k="bonos.${x.k}" placeholder="bonos" title="Dados o fijos extra para ${x.nombre} (p. ej. 1d5 o +3). Se suman a sus tiradas.">
        </div>`;
      }).join('')}</div>
    </section>

    <section class="bloque">
      <h3>Vida y defensa</h3>
      <div class="rejilla-3">
        <label>Vida<input id="fv-vida" type="number" value="${c.vida}" data-cambio="ficha" data-k="vida" data-num></label>
        <label title="${c.vidaMaxManual ? 'Fijada a mano' : 'Constitución × 5'}">Vida máxima${c.vidaMaxManual ? ' <button type="button" class="enlace" data-act="vida-auto">usar CON × 5</button>' : ''}<input id="fv-max" type="number" value="${c.vidaMax}" data-cambio="ficha" data-k="vidaMax" data-num></label>
        <label>Sobrearmadura<input id="fv-sa" type="number" value="${c.sobrearmadura}" data-cambio="ficha" data-k="sobrearmadura" data-num></label>
        <label title="Joyería, armaduras… se resta al daño total recibido">Reducción de daño<input id="fv-red" type="number" value="${c.reduccion || 0}" data-cambio="ficha" data-k="reduccion" data-num></label>
        <label title="Rango de las magias de Arcano y Carisma">Alcance de magia (m)<input id="fv-alc" type="number" min="0" value="${c.alcanceMagia ?? 2}" data-cambio="ficha" data-k="alcanceMagia" data-num></label>
      </div>
      <label class="chk"><input type="checkbox" ${c.bestiaOMaldito ? 'checked' : ''} data-cambio="ficha" data-k="bestiaOMaldito" data-bool> Criatura del Bestiario o con Maldición <small>(Anómalo ×2, Sagrado)</small></label>
      <label class="chk"><input type="checkbox" ${c.reglaCaida ? 'checked' : ''} data-cambio="ficha" data-k="reglaCaida" data-bool> A 0 PV cae y tiene 2 turnos para ser curado <small>(si no, muere al llegar a 0)</small></label>
    </section>

    <section class="bloque">
      <h3>Tipos de daño <small>(máx. ${MAX_TIPOS_DANO})</small></h3>
      <div class="tipos-ed">${TIPOS_DANO_LISTA.map((t) => `<button class="tipo-b ${c.tiposDano.includes(t.k) ? 'on' : ''}" style="--c:${t.color}" data-act="ficha-tipo" data-v="${t.k}" title="${esc(t.desc)}">${t.icono} ${t.nombre}</button>`).join('')}</div>
      ${c.tiposDano.includes('debilitante') ? `<label>Stat que reduce su arma debilitante<select data-cambio="ficha" data-k="statDebilita">${STATS.map((x) => `<option value="${x.k}" ${c.statDebilita === x.k ? 'selected' : ''}>${x.nombre}</option>`).join('')}</select></label>` : ''}
    </section>

    <section class="bloque">
      <h3>Clases <button class="enlace" data-act="abrir-clases">Elegir del catálogo</button></h3>
      ${(c.clases || []).length ? `<ul class="clases-f">${c.clases.map((k, i) => `<li><b>${esc(k.nombre)}</b><span>Tier ${k.tier}</span><button class="ico" data-act="quitar-clase" data-i="${i}" title="Quitar clase y sus habilidades">✕</button></li>`).join('')}</ul>` : '<p class="nota">Añade clases del catálogo para cargar sus habilidades con su CD, o créalas a mano abajo.</p>'}
    </section>

    <section class="bloque">
      <h3>Habilidades <button class="enlace" data-act="nueva-hab">Crear habilidad</button></h3>
      ${(c.habilidades || []).length ? `<ul class="habs-f">${c.habilidades.map((h) => habFila(h)).join('')}</ul>` : '<p class="nota">Sin habilidades.</p>'}
    </section>


    <section class="bloque">
      <h3>Notas</h3>
      <textarea id="fv-notas" rows="3" data-cambio="ficha" data-k="notas" placeholder="Equipo, inventario, tácticas…">${esc(c.notas || '')}</textarea>
    </section>

    <div class="f-pie">
      <button class="btn" data-act="guardar-plantilla">Guardar como plantilla</button>
      <button class="btn sutil" data-act="duplicar">Duplicar</button>
      <button class="btn sutil rojo" data-act="eliminar">Quitar del encuentro</button>
    </div>
  </div>`;
}

function habFila(h) {
  const t = TIPOS_ACCION[h.accion] || TIPOS_ACCION.pasiva;
  return `<li style="--c:${t.color}">
    <div class="hf-cab"><b>${esc(h.nombre)}</b><span class="tag" style="--c:${t.color}">${t.corto}</span>${h.cd ? `<span class="tag">CD ${h.cd === 'combate' ? '1×combate' : h.cd}</span>` : ''}${h.dado ? `<span class="tag">+${esc(h.dado)}</span>` : ''}${h.tipoDano ? `<span class="tag">${TIPOS_DANO[h.tipoDano]?.icono} ${TIPOS_DANO[h.tipoDano]?.nombre}</span>` : ''}
    <button class="ico" data-act="editar-hab" data-h="${h.id}" title="Editar">✎</button><button class="ico" data-act="borrar-hab" data-h="${h.id}" title="Borrar">✕</button></div>
    ${h.origen ? `<small>${esc(h.origen)}</small>` : ''}
  </li>`;
}

/* ---------- Eventos ---------- */

const sel = () => {
  const s = S();
  return porId(s, app.ui.fichaId) || porId(s, s.seleccion) || activo(s);
};

onCambio('ficha', (el) => {
  const c = sel();
  if (!c) return;
  const path = el.dataset.k.split('.');
  let v = el.dataset.bool != null ? el.checked : el.dataset.num != null ? num(el.value) : el.value;
  if (path[0] === 'bonos' && v && validar(`1d2+${String(v).replace(/^\+/, '')}`)) toast(`Bono no válido para Rollem: ${validar(`1d2+${v}`)}`, { tipo: 'aviso' });
  update((s) => {
    const x = porId(s, c.id);
    if (path.length === 2) {
      x[path[0]] = { ...(x[path[0]] || {}), [path[1]]: v };
      if (path[0] === 'stats' && path[1] === 'con') recalcularVida(x);
    } else {
      if (path[0] === 'vidaMax') {
        v = Math.max(1, Math.round(v));
        x.vidaMaxManual = v !== vidaMaxBase(x.stats.con);
        x.vida = x.vida === x.vidaMax ? v : Math.min(x.vida, v);
      }
      if (path[0] === 'vida') v = Math.max(0, Math.min(x.vidaMax, v));
      x[path[0]] = v;
    }
  }, `editar ${path.join('.')}`);
});

on('vida-auto', () =>
  update((s) => {
    const x = porId(s, sel().id);
    x.vidaMaxManual = false;
    recalcularVida(x);
  }, 'vida automática'),
);

on('ficha-bando', (el) =>
  update((s) => {
    const x = porId(s, sel().id);
    x.bando = el.dataset.v;
    x.reglaCaida = x.bando !== 'enemigo';
  }, 'bando'),
);

on('ficha-tipo', (el) => {
  const c = sel();
  const k = el.dataset.v;
  const ya = c.tiposDano.includes(k);
  if (!ya && c.tiposDano.length >= MAX_TIPOS_DANO) return toast(`Un personaje solo puede tener ${MAX_TIPOS_DANO} tipos de daño activos. Quita uno primero.`, { tipo: 'aviso' });
  update((s) => {
    const x = porId(s, c.id);
    x.tiposDano = ya ? x.tiposDano.filter((t) => t !== k) : [...x.tiposDano, k];
    if (!x.tiposDano.length) x.tiposDano = ['normal'];
  }, 'tipos de daño');
});

on('eliminar', () => {
  const c = sel();
  if (!c || !confirm(`¿Quitar a ${c.nombre} del encuentro?`)) return;
  update((s) => {
    const idx = s.orden.indexOf(c.id);
    s.combatientes = s.combatientes.filter((x) => x.id !== c.id);
    if (idx !== -1) {
      s.orden.splice(idx, 1);
      if (idx < s.turno) s.turno -= 1;
      if (s.turno >= s.orden.length) s.turno = 0;
    }
    s.seleccion = null;
  }, 'quitar combatiente');
  toast(`${c.nombre} quitado`, { accion: { texto: 'Deshacer', fn: () => app.store.deshacer() } });
});

on('duplicar', () => {
  const c = sel();
  update((s) => {
    const base = plantillaDe(porId(s, c.id));
    const n = s.combatientes.filter((x) => x.nombre.replace(/ \d+$/, '') === c.nombre.replace(/ \d+$/, '')).length + 1;
    const copia = nuevoCombatiente({ ...JSON.parse(JSON.stringify(base)), nombre: `${c.nombre.replace(/ \d+$/, '')} ${n}`, pos: { ...c.pos } });
    copia.habilidades = copia.habilidades.map((h) => ({ ...h, id: uid('h') }));
    s.combatientes.push(copia);
    s.seleccion = copia.id;
    if (s.iniciado) s.orden.push(copia.id);
  }, 'duplicar');
});

on('guardar-plantilla', () => {
  const c = sel();
  const lista = leerPlantillas();
  const p = { ...plantillaDe(c), idPlantilla: uid('p'), guardada: Date.now() };
  const i = lista.findIndex((x) => x.nombre === c.nombre);
  if (i >= 0) lista[i] = p;
  else lista.push(p);
  guardarPlantillas(lista);
  toast(`Plantilla «${c.nombre}» guardada`, { tipo: 'ok' });
});

export function leerPlantillas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_PLANTILLAS) || '[]');
  } catch {
    return [];
  }
}
export function guardarPlantillas(l) {
  localStorage.setItem(CLAVE_PLANTILLAS, JSON.stringify(l));
}

/* ---------- Habilidades ---------- */

function modalHabilidad(h = null) {
  const c = sel();
  const x = h || { nombre: '', accion: 'regular', cd: 0, dado: '', tipoDano: '', stat: '', texto: '', ataque: false };
  const html = `<header class="m-cab"><div><span class="m-eti">${esc(c.nombre)}</span><h2>${h ? 'Editar' : 'Nueva'} habilidad</h2></div><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
  <div class="m-cuerpo form-hab">
    <label>Nombre<input id="hb-nom" value="${esc(x.nombre)}" autofocus></label>
    <div class="dos-inputs">
      <label>Acción<select id="hb-acc">${Object.entries(TIPOS_ACCION).filter(([k]) => k !== 'libre').map(([k, t]) => `<option value="${k}" ${x.accion === k ? 'selected' : ''}>${t.nombre}</option>`).join('')}</select></label>
      <label>CD (turnos)<input id="hb-cd" value="${x.cd === 'combate' ? 'combate' : x.cd || 0}" placeholder="0 o «combate»"></label>
    </div>
    <div class="dos-inputs">
      <label>Dado extra (Rollem)<input id="hb-dado" value="${esc(x.dado || '')}" placeholder="1d5, 2d6+2…"></label>
      <label>Stat<select id="hb-stat"><option value="">La que elija</option>${STATS.filter((s) => s.k !== 'con').map((s) => `<option value="${s.k}" ${x.stat === s.k ? 'selected' : ''}>${s.nombre}</option>`).join('')}</select></label>
    </div>
    <div class="dos-inputs">
      <label>Tipo de daño<select id="hb-tipo"><option value="">El del personaje</option>${TIPOS_DANO_LISTA.map((t) => `<option value="${t.k}" ${x.tipoDano === t.k ? 'selected' : ''}>${t.icono} ${t.nombre}</option>`).join('')}</select></label>
      <label class="chk"><input type="checkbox" id="hb-atk" ${x.ataque ? 'checked' : ''}> Es un ataque</label>
    </div>
    <label>Descripción<textarea id="hb-txt" rows="5">${esc(x.texto || '')}</textarea></label>
  </div>
  <footer class="m-pie"><button class="btn primario" id="hb-ok">Guardar</button></footer>`;
  const vuelta = app.ui.fichaId;
  const m = abrirModal(html, { clase: 'estrecho', alCerrar: () => vuelta && setTimeout(() => abrirFicha(vuelta)) });
  m.querySelector('#hb-ok').onclick = () => {
    const dado = m.querySelector('#hb-dado').value.trim();
    if (dado && validar(dado.startsWith('+') ? `1d2${dado}` : dado)) return toast(`Dado no válido: ${validar(dado)}`, { tipo: 'aviso' });
    const cdTxt = m.querySelector('#hb-cd').value.trim().toLowerCase();
    const nueva = {
      ...x,
      id: x.id || uid('h'),
      nombre: m.querySelector('#hb-nom').value.trim() || 'Habilidad',
      accion: m.querySelector('#hb-acc').value,
      cd: cdTxt.startsWith('comb') ? 'combate' : Math.max(0, Math.round(num(cdTxt))),
      dado,
      stat: m.querySelector('#hb-stat').value,
      tipoDano: m.querySelector('#hb-tipo').value,
      ataque: m.querySelector('#hb-atk').checked,
      texto: m.querySelector('#hb-txt').value,
    };
    cerrarModal();
    update((s) => {
      const p = porId(s, c.id);
      const i = p.habilidades.findIndex((y) => y.id === nueva.id);
      if (i >= 0) p.habilidades[i] = nueva;
      else p.habilidades.push(nueva);
    }, 'habilidad');
  };
}

on('nueva-hab', () => modalHabilidad());
on('editar-hab', (el) => modalHabilidad(sel().habilidades.find((h) => h.id === el.dataset.h)));
on('borrar-hab', (el) =>
  update((s) => {
    const p = porId(s, sel().id);
    p.habilidades = p.habilidades.filter((h) => h.id !== el.dataset.h);
  }, 'borrar habilidad'),
);
on('quitar-clase', (el) =>
  update((s) => {
    const p = porId(s, sel().id);
    const k = p.clases[+el.dataset.i];
    p.clases.splice(+el.dataset.i, 1);
    p.habilidades = p.habilidades.filter((h) => h.claseId !== k.clase);
  }, 'quitar clase'),
);

export { STAT, copiar, comando, registrar };
