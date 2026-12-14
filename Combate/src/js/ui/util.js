import { tirar, validar, comando } from '../dice.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export const iniciales = (n) =>
  String(n || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || '?';

/* ---------- Avisos ---------- */

export function toast(texto, { tipo = 'info', accion = null, ms = 3200 } = {}) {
  const cont = $('#toasts');
  if (!cont) return;
  const t = document.createElement('div');
  t.className = `toast ${tipo}`;
  t.innerHTML = `<span>${esc(texto)}</span>`;
  if (accion) {
    const b = document.createElement('button');
    b.textContent = accion.texto;
    b.onclick = () => {
      accion.fn();
      t.remove();
    };
    t.append(b);
  }
  cont.append(t);
  while (cont.children.length > 3) cont.firstElementChild.remove();
  setTimeout(() => t.classList.add('fuera'), ms);
  setTimeout(() => t.remove(), ms + 400);
}

export async function copiar(texto, aviso = 'Copiado: pégalo en Discord') {
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  toast(aviso, { tipo: 'ok', ms: 1800 });
}

/* ---------- Comandos de Rollem ---------- */

/**
 * Chip con un comando de Rollem: copiar y tirar aquí.
 * destino: selector(es) de inputs a rellenar con la tirada interna:
 *   data-natural => primer dado, data-total => total.
 */
export function chipComando(expr, { destino = '', etiqueta = '', veces = 1 } = {}) {
  const cmd = comando(expr, { veces });
  const err = validar(cmd);
  return `<span class="cmd ${err ? 'mal' : ''}" title="${esc(err || 'Comando para Rollem')}">
    ${etiqueta ? `<small>${esc(etiqueta)}</small>` : ''}<code>${esc(cmd)}</code>
    <button type="button" class="ico" data-act="copiar" data-texto="${esc(cmd)}" title="Copiar comando" aria-label="Copiar comando">⧉</button>
    ${destino ? `<button type="button" class="ico tirar" data-act="tirar-aqui" data-expr="${esc(expr)}" data-destino="${esc(destino)}" title="Tirar aquí" aria-label="Tirar aquí">🎲</button>` : ''}
  </span>`;
}

/** Tira una expresión y devuelve { natural, total, texto } (natural = primer dado). */
export function tirarAqui(expr) {
  const r = tirar(expr).tiradas[0];
  const m = r.texto.match(/\[([^\]]*)\]/);
  let natural = null;
  if (m) {
    const primero = m[1].split(',').map((x) => x.replace(/[*~]/g, '').trim())[0];
    natural = Number(primero);
  } else natural = r.total;
  return { natural, total: Math.round(r.total * 100) / 100, texto: r.texto };
}

/* ---------- Modal ---------- */

let modalCerrar = null;

export function abrirModal(html, { clase = '', alCerrar = null } = {}) {
  cerrarModal();
  const root = $('#modal-root');
  root.innerHTML = `<div class="velo" data-cerrar></div><div class="modal ${clase}" role="dialog" aria-modal="true">${html}</div>`;
  root.hidden = false;
  const modal = $('.modal', root);
  root.querySelector('[data-cerrar]').addEventListener('click', cerrarModal);
  modalCerrar = alCerrar;
  setTimeout(() => modal.querySelector('[autofocus], input, select, button')?.focus(), 30);
  return modal;
}

export function cerrarModal() {
  const root = $('#modal-root');
  if (!root || root.hidden) return;
  root.hidden = true;
  root.innerHTML = '';
  const f = modalCerrar;
  modalCerrar = null;
  f?.();
}

export const modalAbierto = () => !$('#modal-root')?.hidden;

export function num(v, def = 0) {
  const n = Number(String(v ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : def;
}

export function barraVida(c, { grande = false } = {}) {
  const pct = c.vidaMax ? Math.max(0, Math.min(100, (c.vida / c.vidaMax) * 100)) : 0;
  const sa = c.sobrearmadura > 0 ? Math.min(100, (c.sobrearmadura / c.vidaMax) * 100) : 0;
  const nc = c.noCurable ? Math.min(100, (c.noCurable / c.vidaMax) * 100) : 0;
  const nivel = pct > 60 ? 'alta' : pct > 30 ? 'media' : 'baja';
  return `<div class="vida ${grande ? 'grande' : ''} ${nivel}" title="${c.vida}/${c.vidaMax} PV${c.sobrearmadura ? ` · ${c.sobrearmadura} sobrearmadura` : ''}">
    <i class="pv" style="width:${pct}%"></i>${nc ? `<i class="nc" style="width:${nc}%"></i>` : ''}
    ${sa ? `<i class="sa" style="width:${sa}%"></i>` : ''}
    <span>${c.vida}<small>/${c.vidaMax}</small>${c.sobrearmadura ? ` <b class="sa-num">+${c.sobrearmadura}🛡</b>` : ''}</span>
  </div>`;
}
