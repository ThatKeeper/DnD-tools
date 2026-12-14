import { app, on } from './app.js';
import { crearStore, activo, porId } from './state.js';
import { esc, copiar, toast, cerrarModal, modalAbierto, tirarAqui } from './ui/util.js';
import { renderOrden } from './ui/orden.js';
import { renderCampo, activarArrastre } from './ui/campo.js';
import { renderPanel, tirarConsola } from './ui/panel.js';
import { abrirAtaque, ataqueAbierto } from './ui/ataque.js';
import './ui/acciones.js';
import './ui/ficha.js';
import './ui/clases.js';
import './ui/menu.js';

app.store = crearStore();

/* ---------- Barra superior ---------- */

function renderBarra(s) {
  const c = activo(s);
  const el = document.getElementById('barra');
  el.innerHTML = `
    <div class="b-enc">
      <button class="b-nombre" data-act="renombrar" title="Renombrar encuentro">${esc(s.nombre)} <span>✎</span></button>
      ${s.iniciado ? `<span class="b-ronda">Ronda <b>${s.ronda}</b></span><span class="b-turno">Turno de <b>${esc(c?.nombre || '—')}</b></span>` : '<span class="b-prep">Preparación</span>'}
    </div>
    <div class="b-acc">
      <button class="ico-b" data-act="deshacer" title="Deshacer (Ctrl+Z)" ${app.store.puedeDeshacer() ? '' : 'disabled'}>↶</button>
      <button class="ico-b" data-act="rehacer" title="Rehacer (Ctrl+Y)" ${app.store.puedeRehacer() ? '' : 'disabled'}>↷</button>
      <button class="ico-b" data-act="menu" title="Encuentros, exportar e importar">☰</button>
      ${
        s.iniciado
          ? `<button class="btn ghost" data-act="terminar">Terminar</button><button class="btn primario" data-act="siguiente" title="Siguiente turno (N)">Siguiente turno ▸</button>`
          : `<button class="btn primario" data-act="iniciar" ${s.combatientes.some((x) => x.iniciativa != null) ? '' : 'disabled'} title="Necesita al menos una iniciativa">⚔ Comenzar combate</button>`
      }
    </div>`;
}

app.renderers = [renderBarra, renderOrden, renderCampo, renderPanel];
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
  const f = e.target.closest('[data-form="dados"]');
  if (!f) return;
  e.preventDefault();
  const v = f.querySelector('#dc-expr').value.trim();
  if (v) tirarConsola(v);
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
  else if (k === 't') setTab('turno');
  else if (k === 'f') setTab('ficha');
  else if (k === 'r') setTab('registro');
  else if (k === 'd') setTab('dados');
  else if (k === '?') app.handlers.atajos();
});

function setTab(t) {
  app.ui.tab = t;
  app.render();
}

on('atajos', () => {
  import('./ui/util.js').then(({ abrirModal }) =>
    abrirModal(
      `<header class="m-cab"><h2>Atajos de teclado</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
    <div class="m-cuerpo"><ul class="lista-ref">
      <li><b><kbd>N</kbd></b><span>Siguiente turno</span></li>
      <li><b><kbd>A</kbd></b><span>Atacar con quien tiene el turno</span></li>
      <li><b><kbd>T</kbd> <kbd>F</kbd> <kbd>R</kbd> <kbd>D</kbd></b><span>Turno · Ficha · Registro · Dados</span></li>
      <li><b><kbd>Ctrl</kbd>+<kbd>Z</kbd></b><span>Deshacer (también <kbd>Ctrl</kbd>+<kbd>Y</kbd> para rehacer)</span></li>
      <li><b><kbd>Enter</kbd></b><span>Aplicar el resultado de un ataque</span></li>
      <li><b><kbd>Esc</kbd></b><span>Cerrar ventana o cancelar movimiento</span></li>
    </ul><p class="pista">Arrastra cualquier ficha en el campo para recolocarla sin gastar acciones.</p></div>`,
      { clase: 'estrecho' },
    ),
  );
});

activarArrastre();
app.render();

// Selección por defecto
const s0 = app.store.get();
if (!s0.seleccion && s0.combatientes.length) app.store.update((s) => (s.seleccion = (activo(s) || s.combatientes[0]).id), { deshacer: false });

window.addEventListener('storage', (e) => {
  // Otra pestaña cambió el encuentro: avisar en lugar de pisar
  if (e.key === 'arkenadia.combate.v1' && !ataqueAbierto()) toast('El encuentro cambió en otra pestaña. Recarga para verlo.', { tipo: 'aviso', ms: 5000 });
});

export { porId };
