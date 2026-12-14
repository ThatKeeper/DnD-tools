import { app, on } from './app.js';
import { crearStore, activo, porId } from './state.js';
import { esc, copiar, toast, cerrarModal, modalAbierto, tirarAqui, num } from './ui/util.js';
import { renderPista } from './ui/pista.js';
import { renderMesa, activarMesa } from './ui/mesa.js';
import { renderPanel, abrirHistorial } from './ui/panel.js';
import { tirarConsola, abrirDados } from './ui/dados.js';
import { abrirAtaque, ataqueAbierto } from './ui/ataque.js';
import { refrescarFicha } from './ui/ficha.js';
import './ui/acciones.js';
import './ui/clases.js';
import './ui/menu.js';

app.store = crearStore();

/* ---------- Barra superior ---------- */

function renderBarra(s) {
  const c = activo(s);
  const el = document.getElementById('barra');
  el.innerHTML = `
    <div class="b-enc">
      <button class="b-nombre" data-act="renombrar" title="Cambiar el nombre del encuentro">${esc(s.nombre)}</button>
      ${s.iniciado ? `<p class="b-estado">Ronda ${s.ronda}. Turno de <b>${esc(c?.nombre || 'nadie')}</b></p>` : '<p class="b-estado">Preparando el encuentro</p>'}
    </div>
    <div class="b-acc">
      <button class="ico" data-act="deshacer" title="Deshacer (Ctrl+Z)" aria-label="Deshacer" ${app.store.puedeDeshacer() ? '' : 'disabled'}>↶</button>
      <button class="ico" data-act="rehacer" title="Rehacer (Ctrl+Y)" aria-label="Rehacer" ${app.store.puedeRehacer() ? '' : 'disabled'}>↷</button>
      <button class="btn sutil" data-act="abrir-dados" title="Dados (D)">Dados</button>
      <button class="btn sutil" data-act="menu">Encuentros</button>
      <button class="btn sutil" data-act="atajos" aria-label="Atajos de teclado" title="Atajos de teclado">?</button>
      ${
        s.iniciado
          ? `<button class="btn sutil" data-act="terminar">Terminar</button><button class="btn primario" data-act="siguiente" title="Siguiente turno (N)">Siguiente turno</button>`
          : `<button class="btn primario" data-act="iniciar" ${s.combatientes.some((x) => x.iniciativa != null) ? '' : 'disabled'} title="Hace falta al menos una iniciativa">Empezar combate</button>`
      }
    </div>`;
}

app.renderers = [renderBarra, renderPista, renderMesa, renderPanel, refrescarFicha];
app.store.subscribe(() => app.render());

/* ---------- Delegación de eventos ---------- */

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = app.handlers[el.dataset.act];
  if (fn) {
    e.preventDefault();
    fn(el, e);
  }
});

document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-cambio]');
  if (!el) return;
  app.cambios[el.dataset.cambio]?.(el, e);
});

document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  if (f.dataset.form === 'dados') {
    const v = f.querySelector('#dc-expr').value.trim();
    if (v) tirarConsola(v);
  }
  if (f.dataset.form === 'vida') {
    const boton = e.submitter?.closest('[data-act]') ? null : e.submitter;
    const modo = boton?.value || 'dano';
    const cant = Math.round(num(f.elements.n.value, 0));
    if (!cant) return toast('Escribe una cantidad', { tipo: 'aviso' });
    app.handlers.rapido({ dataset: { id: f.dataset.id, modo }, cantidad: cant });
  }
});

on('cerrar-modal', () => cerrarModal());
on('copiar', (el) => copiar(el.dataset.texto, 'Comando copiado: pégalo en Discord'));
on('deshacer', () => {
  const r = app.store.deshacer();
  if (r) toast(`Deshecho: ${r}`, { ms: 1600 });
});
on('rehacer', () => {
  const r = app.store.rehacer();
  if (r) toast(`Rehecho: ${r}`, { ms: 1600 });
});

/** 🎲 de un comando: tira aquí y rellena los inputs destino (o va al historial). */
on('tirar-aqui', (el) => {
  let r;
  try {
    r = tirarAqui(el.dataset.expr);
  } catch (err) {
    return toast(err.message, { tipo: 'error' });
  }
  const [selNat, selTot] = (el.dataset.destino || '').split('|');
  const inNat = selNat && document.querySelector(selNat);
  const inTot = selTot && document.querySelector(selTot);
  if (!inNat && !inTot) {
    tirarConsola(el.dataset.expr);
    return toast(`${el.dataset.expr} → ${r.total}`, { ms: 2200 });
  }
  if (inNat) {
    inNat.value = selNat === selTot ? r.total : r.natural;
    inNat.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (inTot && selTot !== selNat) {
    inTot.value = r.total;
    inTot.dispatchEvent(new Event('input', { bubbles: true }));
  }
  el.closest('.cmd')?.setAttribute('data-ultimo', r.texto);
  el.closest('.cmd')?.classList.add('tirado');
});

/* ---------- Teclado ---------- */

document.addEventListener('keydown', (e) => {
  const enInput = e.target.closest('input, textarea, select, [contenteditable]');
  if (e.key === 'Escape' && modalAbierto()) return cerrarModal();
  if (e.key === 'Escape' && app.ui.mover) {
    app.ui.mover = null;
    return app.render();
  }
  if ((e.ctrlKey || e.metaKey) && !enInput) {
    if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      return app.handlers.deshacer();
    }
    if (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) {
      e.preventDefault();
      return app.handlers.rehacer();
    }
  }
  if (enInput || modalAbierto() || e.ctrlKey || e.metaKey || e.altKey) return;
  const s = app.store.get();
  const k = e.key.toLowerCase();
  if (k === 'n' && s.iniciado) app.handlers.siguiente();
  else if (k === 'a' && s.iniciado) abrirAtaque();
  else if (k === 'd') abrirDados();
  else if (k === 'h') abrirHistorial();
  else if (k === 'e' && s.seleccion) app.handlers['abrir-ficha']({ dataset: { id: s.seleccion } });
  else if (k === '?') app.handlers.atajos();
});

on('atajos', () => {
  import('./ui/util.js').then(({ abrirModal }) =>
    abrirModal(
      `<header class="m-cab"><h2>Atajos de teclado</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
    <div class="m-cuerpo"><dl class="ref">
      <dt><kbd>N</kbd></dt><dd>Siguiente turno</dd>
      <dt><kbd>A</kbd></dt><dd>Atacar con quien tiene el turno</dd>
      <dt><kbd>D</kbd></dt><dd>Dados</dd>
      <dt><kbd>H</kbd></dt><dd>Historial</dd>
      <dt><kbd>E</kbd></dt><dd>Editar la ficha seleccionada</dd>
      <dt><kbd>Ctrl</kbd> <kbd>Z</kbd> / <kbd>Y</kbd></dt><dd>Deshacer y rehacer</dd>
      <dt><kbd>Enter</kbd></dt><dd>Aplicar el resultado de un ataque</dd>
      <dt><kbd>Esc</kbd></dt><dd>Cerrar la ventana o cancelar un movimiento</dd>
    </dl><p class="nota">Pulsa una ficha para medir las distancias desde ella. Arrástrala para recolocarla sin gastar acciones.</p></div>`,
      { clase: 'estrecho' },
    ),
  );
});

activarMesa();
app.render();

// Selección por defecto
const s0 = app.store.get();
if (!s0.seleccion && s0.combatientes.length) app.store.update((s) => (s.seleccion = (activo(s) || s.combatientes[0]).id), { deshacer: false });

window.addEventListener('storage', (e) => {
  // Otra pestaña cambió el encuentro: avisar en lugar de pisar
  if (e.key === 'arkenadia.combate.v1' && !ataqueAbierto()) toast('El encuentro cambió en otra pestaña. Recarga para verlo.', { tipo: 'aviso', ms: 5000 });
});

export { porId };
