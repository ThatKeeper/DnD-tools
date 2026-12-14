import { app, on, update, S } from '../app.js';
import { esc, iniciales, toast } from './util.js';
import { BANDOS, porId, activo, registrar, gastarAccion, ponerCd } from '../state.js';
import { distancia, zonaDe, ZONAS, ACCION } from '../rules.js';

const root = () => document.getElementById('campo');

/** Combatiente desde el que se miden rangos: el que tiene el turno, si no el seleccionado. */
function foco(s) {
  return porId(s, app.ui.mover?.id) || activo(s) || porId(s, s.seleccion);
}

export function renderCampo(s) {
  const el = root();
  const f = foco(s);
  const vista = s.vista;
  el.innerHTML = `
    <div class="campo-cab">
      <div class="seg" role="group" aria-label="Vista del campo">
        ${['linea', 'cuadricula', 'ambos'].map((v) => `<button class="${vista === v ? 'on' : ''}" data-act="vista" data-v="${v}">${{ linea: '━ Línea', cuadricula: '▦ Cuadrícula', ambos: '◫ Ambas' }[v]}</button>`).join('')}
      </div>
      <div class="seg" role="group" aria-label="Cómo se miden las distancias" title="Cómo se miden las distancias">
        <span class="seg-lbl">Medir en</span>
        <button class="${s.modoDistancia === 'linea' ? 'on' : ''}" data-act="modo-dist" data-v="linea">línea</button>
        <button class="${s.modoDistancia === 'cuadricula' ? 'on' : ''}" data-act="modo-dist" data-v="cuadricula">cuadrícula</button>
      </div>
      <div class="seg tam" role="group" aria-label="Tamaño del campo">
        <button data-act="campo-tam" data-d="-1" title="Reducir campo">−</button>
        <span title="Área de combate">±${s.campo.max} m</span>
        <button data-act="campo-tam" data-d="1" title="Ampliar campo">＋</button>
      </div>
      <div class="leyenda">${Object.entries(ZONAS)
        .map(([k, z]) => `<span style="--z:${z.color}" title="${z.nombre}"><i></i>${z.corto} <small>${z.rango}</small></span>`)
        .join('')}</div>
    </div>
    ${app.ui.mover ? bannerMover(s) : ''}
    <div class="campo-cuerpo vista-${vista}">
      ${vista !== 'cuadricula' ? linea(s, f) : ''}
      ${vista !== 'linea' ? cuadricula(s, f) : ''}
    </div>
    ${f ? distanciasDe(s, f) : '<p class="pista centro">Selecciona un combatiente para ver sus rangos.</p>'}
  `;
}

function bannerMover(s) {
  const m = app.ui.mover;
  const c = porId(s, m.id);
  return `<div class="banner-mover">
    <span>👣 Coloca a <b>${esc(c?.nombre)}</b>: hasta ${m.metros} m${m.sentido ? ` (${m.sentido === 'acercar' ? 'acercándose' : 'alejándose'} del enemigo más cercano)` : ''}. Pulsa una casilla resaltada.</span>
    <button class="btn mini" data-act="mover-auto">Mover automáticamente</button>
    <button class="btn mini ghost" data-act="mover-cancelar">Cancelar</button>
  </div>`;
}

function zonaCelda(s, f, x, y) {
  if (!f) return '';
  const d = distancia(f.pos, { x, y }, s.modoDistancia);
  return { z: zonaDe(d), d };
}

function alcanzable(s, x, y) {
  const m = app.ui.mover;
  if (!m) return false;
  const c = porId(s, m.id);
  if (!c) return false;
  const pasos = distancia(c.pos, { x, y }, s.modoDistancia === 'linea' ? 'linea' : 'cuadricula');
  if (s.modoDistancia === 'linea' && y !== (c.pos.y ?? 0) && S().vista !== 'linea') return false;
  return pasos > 0 && pasos <= m.metros;
}

function ficha(s, c, f) {
  const b = BANDOS[c.bando] || BANDOS.neutral;
  const act = s.iniciado && s.orden[s.turno] === c.id;
  const pct = c.vidaMax ? Math.max(0, c.vida / c.vidaMax) : 0;
  const d = f && f.id !== c.id ? distancia(f.pos, c.pos, s.modoDistancia) : null;
  return `<div class="token ${act ? 'activo' : ''} ${s.seleccion === c.id ? 'sel' : ''} ${c.muerto ? 'muerto' : ''} ${c.caido ? 'caido' : ''} ${s.objetivo === c.id ? 'objetivo' : ''}"
    style="--bando:${b.color};--pv:${pct * 360}deg" draggable="false" data-token="${c.id}" title="${esc(c.nombre)} · ${c.vida}/${c.vidaMax} PV${d != null ? ` · a ${d} m de ${esc(f.nombre)}` : ''}">
      <span class="t-in">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</span>
      ${c.sobrearmadura > 0 ? '<i class="t-sa">🛡</i>' : ''}
      ${c.estados.length ? `<i class="t-est">${esc(c.estados[0].icono)}${c.estados.length > 1 ? '+' : ''}</i>` : ''}
      ${d != null ? `<i class="t-d" style="--z:${ZONAS[zonaDe(d)].color}">${d}m</i>` : ''}
  </div>`;
}

function linea(s, f) {
  const { min, max } = s.campo;
  const cols = [];
  for (let x = min; x <= max; x++) {
    const enX = s.combatientes.filter((c) => c.pos.x === x);
    const arriba = enX.filter((c) => c.bando === 'enemigo' || c.bando === 'neutral');
    const abajo = enX.filter((c) => c.bando === 'pj' || c.bando === 'aliado');
    const z = zonaCelda(s, f, x, f?.pos.y ?? 0);
    const alc = app.ui.mover && alcanzable(s, x, porId(s, app.ui.mover.id)?.pos.y ?? 0);
    cols.push(`<div class="l-col ${z ? `z-${z.z}` : ''} ${alc ? 'alcanzable' : ''} ${x === 0 ? 'cero' : ''}" data-celda data-x="${x}" data-y="${f && s.modoDistancia === 'linea' ? '' : ''}">
      <div class="l-carril arriba">${arriba.map((c) => ficha(s, c, f)).join('')}</div>
      <div class="l-eje"><span>${x > 0 ? '+' : ''}${x}</span></div>
      <div class="l-carril abajo">${abajo.map((c) => ficha(s, c, f)).join('')}</div>
    </div>`);
  }
  return `<section class="linea" aria-label="Línea de distancias">
    <div class="l-tit"><span>▲ Enemigos y neutrales</span><span>▼ Jugadores y aliados</span><span>Metros respecto al 0</span></div>
    <div class="l-pista" style="--n:${max - min + 1}">${cols.join('')}</div>
  </section>`;
}

function cuadricula(s, f) {
  const { min, max, minY, maxY } = s.campo;
  const celdas = [];
  for (let y = maxY; y >= minY; y--) {
    for (let x = min; x <= max; x++) {
      const aqui = s.combatientes.filter((c) => c.pos.x === x && (c.pos.y ?? 0) === y);
      const z = zonaCelda(s, f, x, y);
      const alc = alcanzable(s, x, y);
      celdas.push(`<div class="g-celda ${z ? `z-${z.z}` : ''} ${alc ? 'alcanzable' : ''} ${x === 0 && y === 0 ? 'cero' : ''} n${Math.min(aqui.length, 4)}" data-celda data-x="${x}" data-y="${y}" title="(${x}, ${y})${z ? ` · ${z.d} m` : ''}">
        ${aqui.map((c) => ficha(s, c, f)).join('')}
      </div>`);
    }
  }
  const ejeX = [];
  for (let x = min; x <= max; x++) ejeX.push(`<span>${x}</span>`);
  return `<section class="cuadricula" aria-label="Cuadrícula de combate">
    <div class="g-rejilla" style="--cols:${max - min + 1};--filas:${maxY - minY + 1}">${celdas.join('')}</div>
    <div class="g-ejex" style="--cols:${max - min + 1}">${ejeX.join('')}</div>
  </section>`;
}

function distanciasDe(s, f) {
  const otros = s.combatientes.filter((c) => c.id !== f.id);
  if (!otros.length) return '';
  const filas = otros
    .map((c) => ({ c, d: distancia(f.pos, c.pos, s.modoDistancia) }))
    .sort((a, b) => a.d - b.d)
    .map(({ c, d }) => {
      const z = ZONAS[zonaDe(d)];
      const ok = (k) => {
        if (k === 'cac') return d <= 1;
        if (k === 'magia') return d <= (f.alcanceMagia ?? 2);
        if (k === 'dist') return d >= 1 && d <= 4;
        return d >= 5;
      };
      return `<li style="--bando:${(BANDOS[c.bando] || BANDOS.neutral).color};--z:${z.color}" class="${c.muerto ? 'muerto' : ''}">
        <b class="dm">${d}<small>m</small></b><span class="nm">${esc(c.nombre)}</span>
        <span class="rg ${ok('cac') ? 'si' : ''}" title="Fuerza / Inteligencia (0–1 m)">CaC</span>
        <span class="rg ${ok('magia') ? 'si' : ''}" title="Arcano / Carisma (0–${f.alcanceMagia ?? 2} m)">Magia</span>
        <span class="rg ${ok('dist') ? 'si' : ''}" title="Destreza / Arrojar (1–4 m)">Dist.</span>
        <span class="rg ${ok('larga') ? 'si' : ''}" title="Larga distancia (5+ m, desafío)">Larga</span>
      </li>`;
    })
    .join('');
  return `<div class="distancias"><h3>Distancias desde <b>${esc(f.nombre)}</b></h3><ul>${filas}</ul></div>`;
}

/* ---------- Interacción ---------- */

on('vista', (el) =>
  update((s) => {
    s.vista = el.dataset.v;
    if (s.vista === 'linea') s.modoDistancia = 'linea';
    if (s.vista === 'cuadricula') s.modoDistancia = 'cuadricula';
  }, 'vista', false),
);
on('modo-dist', (el) => update((s) => (s.modoDistancia = el.dataset.v), 'medición', false));
on('campo-tam', (el) =>
  update((s) => {
    const n = Math.max(2, Math.min(15, s.campo.max + Number(el.dataset.d)));
    s.campo = { min: -n, max: n, minY: -n, maxY: n };
    for (const c of s.combatientes) {
      c.pos.x = Math.max(-n, Math.min(n, c.pos.x));
      c.pos.y = Math.max(-n, Math.min(n, c.pos.y ?? 0));
    }
  }, 'tamaño del campo'),
);

on('mover-cancelar', () => {
  app.ui.mover = null;
  app.render();
});

on('mover-auto', () => {
  const m = app.ui.mover;
  if (!m) return;
  import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento(null));
});

/** Arrastrar fichas (movimiento libre del DM) o colocar un movimiento pendiente. */
export function activarArrastre() {
  const el = root();
  let drag = null;

  el.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('[data-token]');
    if (!t || e.button !== 0) return;
    drag = { id: t.dataset.token, x0: e.clientX, y0: e.clientY, movido: false, fantasma: null, origen: t };
    t.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    if (!drag.movido && Math.hypot(dx, dy) < 6) return;
    if (!drag.movido) {
      drag.movido = true;
      drag.fantasma = drag.origen.cloneNode(true);
      drag.fantasma.classList.add('fantasma');
      document.body.append(drag.fantasma);
      drag.origen.classList.add('arrastrando');
    }
    drag.fantasma.style.left = `${e.clientX}px`;
    drag.fantasma.style.top = `${e.clientY}px`;
    el.querySelectorAll('.drop').forEach((c) => c.classList.remove('drop'));
    celdaEn(e.clientX, e.clientY)?.classList.add('drop');
  });

  const fin = (e) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.fantasma?.remove();
    d.origen.classList.remove('arrastrando');
    if (!d.movido) {
      update((s) => (s.seleccion = d.id), 'seleccionar', false);
      return;
    }
    const celda = celdaEn(e.clientX, e.clientY);
    if (!celda) return app.render();
    soltarEn(d.id, celda);
  };
  el.addEventListener('pointerup', fin);
  el.addEventListener('pointercancel', () => {
    if (drag) {
      drag.fantasma?.remove();
      drag = null;
      app.render();
    }
  });

  // Clic en una casilla: colocar movimiento pendiente o mover al seleccionado con Alt
  el.addEventListener('click', (e) => {
    const celda = e.target.closest('[data-celda]');
    if (!celda || e.target.closest('[data-token]')) return;
    if (app.ui.mover) {
      const s = S();
      const x = Number(celda.dataset.x);
      const y = celda.dataset.y === '' || celda.dataset.y == null ? porId(s, app.ui.mover.id).pos.y : Number(celda.dataset.y);
      if (!alcanzable(s, x, y)) return toast('Esa casilla está fuera del movimiento permitido', { tipo: 'aviso' });
      import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento({ x, y }));
    }
  });
}

function celdaEn(x, y) {
  const el = document.elementFromPoint(x, y);
  return el?.closest('#campo [data-celda]') || null;
}

function soltarEn(id, celda) {
  const x = Number(celda.dataset.x);
  const yAttr = celda.dataset.y;
  if (app.ui.mover && app.ui.mover.id === id) {
    const s = S();
    const y = yAttr === '' || yAttr == null ? porId(s, id).pos.y : Number(yAttr);
    if (!alcanzable(s, x, y)) {
      toast('Fuera del movimiento permitido', { tipo: 'aviso' });
      return app.render();
    }
    import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento({ x, y }));
    return;
  }
  update((s) => {
    const c = porId(s, id);
    const antes = { ...c.pos };
    c.pos.x = x;
    if (yAttr !== '' && yAttr != null) c.pos.y = Number(yAttr);
    if (s.iniciado && (antes.x !== c.pos.x || antes.y !== c.pos.y)) registrar(s, `↔ ${c.nombre} se recoloca en ${fmtPos(s, c.pos)} (movimiento libre del DM).`, { tipo: 'mov', quien: c.id });
    s.seleccion = id;
  }, 'mover ficha');
}

export const fmtPos = (s, p) => (s.modoDistancia === 'cuadricula' ? `(${p.x}, ${p.y})` : `${p.x > 0 ? '+' : ''}${p.x} m`);

export { gastarAccion, ponerCd, ACCION };
