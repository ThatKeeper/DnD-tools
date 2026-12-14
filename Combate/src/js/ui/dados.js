import { app, on, S } from '../app.js';
import { esc, abrirModal, chipComando } from './util.js';
import { porId, activo, statEfectiva } from '../state.js';
import { STATS, comandoDesafio } from '../rules.js';
import { tirar, validar } from '../dice.js';

/** Ventana de dados: consola con la sintaxis de Rollem y tiradas rápidas del seleccionado. */
export function abrirDados() {
  abrirModal(contenido(), { clase: 'estrecho modal-dados' });
  document.getElementById('dc-expr')?.focus();
}

function contenido() {
  const s = S();
  const c = porId(s, s.seleccion) || activo(s);
  const hist = app.ui.historialDados;
  return `<header class="m-cab"><h2>Dados</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">×</button></header>
  <div class="m-cuerpo">
    <form class="consola" data-form="dados">
      <input id="dc-expr" placeholder="1d20+3, 4d6d1, 2d20k1…" autocomplete="off" spellcheck="false" aria-label="Tirada con la sintaxis de Rollem">
      <button class="btn primario" type="submit">Tirar</button>
    </form>
    <p class="error" id="dc-err" role="alert"></p>
    <div class="rapidas">${[4, 6, 8, 10, 12, 20, 100].map((n) => `<button class="btn sutil" data-act="dado-rapido" data-e="1d${n}">d${n}</button>`).join('')}</div>
    <ol class="tiradas">${hist.map((h) => `<li><code>${esc(h.cmd)}</code><span>${h.lineas.map(fmt).join('<br>')}</span><b>${h.total}</b></li>`).join('')}</ol>
    ${
      c
        ? `<details class="desplegable"><summary>Tiradas de ${esc(c.nombre)}</summary><table class="tabla-tiradas"><tbody>${STATS.map(
            (x) => `<tr><th>${x.nombre} ${statEfectiva(c, x.k)}</th><td>${chipComando(`1d${Math.max(2, statEfectiva(c, x.k))}${c.bonos?.[x.k] ? `+${String(c.bonos[x.k]).replace(/^\+/, '')}` : ''}`, { destino: '#dc-nada' })}</td><td>${chipComando(comandoDesafio(statEfectiva(c, x.k)), { destino: '#dc-nada' })}</td></tr>`,
          ).join('')}</tbody></table></details>`
        : ''
    }
    <details class="desplegable"><summary>Sintaxis de Rollem</summary><dl class="ref">
      <dt>XdY</dt><dd>X dados de Y caras</dd>
      <dt>XdY! · XdY!Z</dt><dd>Explota con el máximo o con Z o más</dd>
      <dt>XdYdZ · XdYkZ · XdYklZ</dt><dd>Quita los Z más bajos, se queda los Z más altos o los Z más bajos</dd>
      <dt>XdYcZ</dt><dd>Resalta resultados de Z o más</dd>
      <dt>A++B · A--B</dt><dd>Suma o resta a cada dado</dd>
      <dt>A&gt;&gt;B · A&lt;&lt;B</dt><dd>Cuenta dados de B o más, o de B o menos</dd>
      <dt>N#A · s#A</dt><dd>Repite N veces (hasta 100) · resultado en spoiler</dd>
      <dt>&amp;5+3</dt><dd>Cuentas sin dados</dd>
    </dl><p class="nota">Rollem no tira más de 100 dados, ni dados de una cara, ni números sueltos.</p></details>
  </div>`;
}

const fmt = (t) =>
  esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/~~(.+?)~~/g, '<s>$1</s>');

export function tirarConsola(expr) {
  const e = validar(expr);
  const err = document.getElementById('dc-err');
  if (e) {
    if (err) err.textContent = e;
    return;
  }
  const r = tirar(expr);
  const val = (t) => (t.exito != null ? `${Math.round(t.valor * 100) / 100} ${t.exito ? '✔' : '✘'}` : Math.round(t.total * 100) / 100);
  app.ui.historialDados.unshift({ cmd: expr, lineas: r.tiradas.map((t) => t.texto), total: r.tiradas.map(val).join(', ') });
  app.ui.historialDados.length = Math.min(app.ui.historialDados.length, 30);
  const m = document.querySelector('.modal-dados');
  if (m) {
    m.innerHTML = contenido();
    const inp = document.getElementById('dc-expr');
    inp.value = '';
    inp.focus();
  }
}

on('abrir-dados', abrirDados);
on('dado-rapido', (el) => tirarConsola(el.dataset.e));
