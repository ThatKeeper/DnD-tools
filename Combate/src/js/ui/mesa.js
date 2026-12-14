import { app, on, update, S } from '../app.js';
import { esc, iniciales, toast } from './util.js';
import { BANDOS, porId, activo, registrar } from '../state.js';
import { distancia, zonaDe, ZONAS } from '../rules.js';

const root = () => document.getElementById('mesa');

/** El centro de las distancias es la ficha seleccionada; si no hay, la que tiene el turno. */
export const centroDe = (s) => porId(s, app.ui.mover?.id) || porId(s, s.seleccion) || activo(s);

export function renderMesa(s) {
  const el = root();
  const c = centroDe(s);
  const { min, max, minY, maxY } = s.campo;
  const cols = max - min + 1;
  const filas = maxY - minY + 1;
  const celdas = [];
  for (let y = maxY; y >= minY; y--) {
    for (let x = min; x <= max; x++) {
      const aqui = s.combatientes.filter((k) => k.pos.x === x && (k.pos.y ?? 0) === y);
      const d = c ? distancia(c.pos, { x, y }, 'cuadricula') : null;
      const banda = d == null ? '' : d === 0 ? 'b-centro' : d <= 1 ? 'b-cac' : d === 2 ? 'b-magia' : d <= 4 ? 'b-dist' : 'b-larga';
      const alc = alcanzable(s, x, y);
      celdas.push(`<div class="casilla ${banda} ${alc ? 'alcanzable' : ''} ${x === 0 && y === 0 ? 'origen' : ''} n${Math.min(aqui.length, 4)}" data-celda data-x="${x}" data-y="${y}">
        ${d != null && d > 0 && !aqui.length ? `<span class="metros">${d}</span>` : ''}
        ${aqui.map((k) => ficha(s, k, c)).join('')}
      </div>`);
    }
  }
  const m = app.ui.mover;
  el.innerHTML = `
    <div class="mesa-cab">
      ${c ? `<p class="medida">Metros desde <b style="--tinta:${(BANDOS[c.bando] || BANDOS.neutral).color}">${esc(c.nombre)}</b> <span>Pulsa otra ficha para medir desde ella</span></p>` : '<p class="medida">Pulsa una ficha para medir las distancias desde ella</p>'}
      <ul class="bandas" aria-label="Rangos">
        <li class="b-cac">CaC 0–1</li><li class="b-magia">Magia 2</li><li class="b-dist">Distancia 3–4</li><li class="b-larga">Larga 5+</li>
      </ul>
      <div class="tam" role="group" aria-label="Tamaño del tapete">
        <button class="ico" data-act="campo-tam" data-d="-1" title="Tapete más pequeño" aria-label="Tapete más pequeño">−</button>
        <span>${cols}×${filas}</span>
        <button class="ico" data-act="campo-tam" data-d="1" title="Tapete más grande" aria-label="Tapete más grande">+</button>
      </div>
    </div>
    ${m ? `<div class="aviso-mover"><span>Elige dónde termina <b>${esc(porId(s, m.id)?.nombre)}</b>: hasta ${m.metros} m${m.sentido ? (m.sentido === 'acercar' ? ', acercándose' : ', alejándose') : ''}.</span><button class="btn" data-act="mover-auto">Moverlo solo</button><button class="btn sutil" data-act="mover-cancelar">Cancelar</button></div>` : ''}
    <div class="tapete-marco">
      <div class="tapete" style="--cols:${cols};--filas:${filas}">${celdas.join('')}</div>
    </div>`;
}

function alcanzable(s, x, y) {
  const m = app.ui.mover;
  if (!m) return false;
  const c = porId(s, m.id);
  if (!c) return false;
  const pasos = distancia(c.pos, { x, y }, 'cuadricula');
  return pasos > 0 && pasos <= m.metros;
}

function ficha(s, c, centro) {
  const b = BANDOS[c.bando] || BANDOS.neutral;
  const act = s.iniciado && s.orden[s.turno] === c.id;
  const pct = c.vidaMax ? Math.max(0, c.vida / c.vidaMax) : 0;
  const d = centro && centro.id !== c.id ? distancia(centro.pos, c.pos, 'cuadricula') : null;
  const clase = [act && 'activo', centro?.id === c.id && 'centro', c.muerto && 'muerto', c.caido && 'caido'].filter(Boolean).join(' ');
  return `<button class="mini ${clase}" style="--tinta:${b.color};--pv:${pct * 360}deg" data-token="${c.id}"
    title="${esc(c.nombre)} · ${c.vida}/${c.vidaMax} PV${d != null ? ` · a ${d} m de ${esc(centro.nombre)}` : ''}" aria-label="${esc(c.nombre)}">
    <span class="mini-cara">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</span>
    ${d != null ? `<span class="mini-d ${zonaDe(d)}">${d}</span>` : ''}
    ${c.sobrearmadura > 0 ? '<span class="mini-sa" aria-hidden="true"></span>' : ''}
  </button>`;
}

/* ---------- Interacción ---------- */

on('campo-tam', (el) =>
  update((s) => {
    const n = Math.max(3, Math.min(12, s.campo.max + Number(el.dataset.d)));
    s.campo = { min: -n, max: n, minY: -n, maxY: n };
    for (const c of s.combatientes) {
      c.pos.x = Math.max(-n, Math.min(n, c.pos.x));
      c.pos.y = Math.max(-n, Math.min(n, c.pos.y ?? 0));
    }
  }, 'tamaño del tapete'),
);

on('mover-cancelar', () => {
  app.ui.mover = null;
  app.render();
});
on('mover-auto', () => import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento(null)));

/** Arrastrar fichas (movimiento libre) o pulsar para seleccionarlas como centro. */
export function activarMesa() {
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
    if (!drag.movido && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
    if (!drag.movido) {
      drag.movido = true;
      drag.fantasma = drag.origen.cloneNode(true);
      drag.fantasma.classList.add('fantasma');
      drag.fantasma.style.width = `${drag.origen.offsetWidth}px`;
      document.body.append(drag.fantasma);
      drag.origen.classList.add('arrastrando');
    }
    drag.fantasma.style.left = `${e.clientX}px`;
    drag.fantasma.style.top = `${e.clientY}px`;
    el.querySelectorAll('.soltar').forEach((c) => c.classList.remove('soltar'));
    celdaEn(e.clientX, e.clientY)?.classList.add('soltar');
  });

  el.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.fantasma?.remove();
    d.origen.classList.remove('arrastrando');
    if (!d.movido) return update((s) => (s.seleccion = d.id), 'seleccionar', false);
    const celda = celdaEn(e.clientX, e.clientY);
    if (!celda) return app.render();
    soltarEn(d.id, Number(celda.dataset.x), Number(celda.dataset.y));
  });
  el.addEventListener('pointercancel', () => {
    drag?.fantasma?.remove();
    drag = null;
    app.render();
  });

  el.addEventListener('click', (e) => {
    const celda = e.target.closest('[data-celda]');
    if (!celda || e.target.closest('[data-token]') || !app.ui.mover) return;
    const x = Number(celda.dataset.x);
    const y = Number(celda.dataset.y);
    if (!alcanzable(S(), x, y)) return toast('Esa casilla queda fuera del movimiento', { tipo: 'aviso' });
    import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento({ x, y }));
  });
}

function celdaEn(x, y) {
  return document.elementFromPoint(x, y)?.closest('#mesa [data-celda]') || null;
}

function soltarEn(id, x, y) {
  if (app.ui.mover?.id === id) {
    if (!alcanzable(S(), x, y)) {
      toast('Esa casilla queda fuera del movimiento', { tipo: 'aviso' });
      return app.render();
    }
    return import('./acciones.js').then(({ completarMovimiento }) => completarMovimiento({ x, y }));
  }
  update((s) => {
    const c = porId(s, id);
    const antes = { ...c.pos };
    c.pos = { x, y };
    if (s.iniciado && (antes.x !== x || antes.y !== y)) registrar(s, `${c.nombre} se recoloca en ${fmtPos(s, c.pos)}.`, { tipo: 'mov', quien: c.id });
    s.seleccion = id;
  }, 'mover ficha');
}

export const fmtPos = (s, p) => `(${p.x}, ${p.y ?? 0})`;
export { ZONAS };
