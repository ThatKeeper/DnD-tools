import { app, on, onCambio, update, S } from '../app.js';
import { esc, iniciales, barraVida, chipComando, tirarAqui, toast, copiar, num } from './util.js';
import { BANDOS, porId, nuevoCombatiente, empates, ordenarIniciativa, statEfectiva } from '../state.js';
import { comandoDesafio, modDesafio } from '../rules.js';
import { comando } from '../dice.js';

const root = () => document.getElementById('orden');

export function renderOrden(s) {
  const el = root();
  const lista = s.iniciado ? s.orden.map((id) => porId(s, id)).filter(Boolean) : [...s.combatientes].sort((a, b) => (b.iniciativa ?? -99) - (a.iniciativa ?? -99) || (b.desempate || 0) - (a.desempate || 0));
  const fuera = s.iniciado ? s.combatientes.filter((c) => !s.orden.includes(c.id)) : [];
  const emp = empates(s);
  const sinIni = s.combatientes.filter((c) => c.iniciativa == null).length;

  el.innerHTML = `
    <div class="orden-cab">
      <h2>${s.iniciado ? 'Orden de turno' : 'Combatientes'}</h2>
      <div class="orden-btns">
        <button class="btn mini" data-act="nuevo-combatiente" title="Añadir combatiente">＋ Nuevo</button>
        <button class="btn mini" data-act="abrir-plantillas" title="Añadir desde plantillas guardadas">📜</button>
      </div>
    </div>
    ${
      !s.iniciado && s.combatientes.length
        ? `<div class="ini-cab">
        <button class="btn mini" data-act="iniciativa-todas" title="Tira 1d20 + mod. de Destreza a todos los que no tengan iniciativa">🎲 Tirar iniciativa</button>
        <button class="btn mini ghost" data-act="iniciativa-copiar" title="Copia los comandos de iniciativa para Rollem">⧉ Comandos</button>
      </div>
      ${sinIni ? `<p class="pista">Faltan ${sinIni} iniciativa${sinIni === 1 ? '' : 's'}. Iniciativa = Desafío de Destreza (1d20 + 1 por cada 10 DES).</p>` : ''}`
        : ''
    }
    ${emp.length ? `<div class="aviso-empate">⚖ Empate en iniciativa: ${emp.map((g) => g.map((c) => esc(c.nombre)).join(' = ')).join(' · ')} <button class="btn mini" data-act="desempatar">Desempatar</button></div>` : ''}
    <ol class="lista-orden ${s.iniciado ? 'en-combate' : ''}">
      ${lista.map((c, i) => tarjeta(s, c, i)).join('')}
      ${fuera.map((c) => tarjeta(s, c, -1)).join('')}
    </ol>
    ${!s.combatientes.length ? vacio() : ''}
  `;
}

function vacio() {
  return `<div class="vacio">
    <div class="vacio-ico">⚔</div>
    <p>Aún no hay nadie en el campo.</p>
    <button class="btn primario" data-act="nuevo-combatiente">＋ Añadir combatiente</button>
    <button class="btn ghost" data-act="cargar-demo">Cargar encuentro de ejemplo</button>
  </div>`;
}

function tarjeta(s, c, i) {
  const activo = s.iniciado && s.orden[s.turno] === c.id;
  const sel = s.seleccion === c.id;
  const bando = BANDOS[c.bando] || BANDOS.neutral;
  const cds = Object.values(c.cds).filter((v) => v.turnos === 'combate' || v.turnos > 0);
  const estado = c.muerto ? 'muerto' : c.caido ? 'caido' : '';
  const ya = s.iniciado && i >= 0 && i < s.turno;
  const iniCmd = comandoDesafio(c.stats.des);
  return `<li class="tarjeta-c ${activo ? 'activo' : ''} ${sel ? 'sel' : ''} ${estado} ${ya ? 'ya' : ''}" style="--bando:${bando.color}" data-act="seleccionar" data-id="${c.id}">
    <div class="ini">
      ${
        s.iniciado
          ? `<b>${c.iniciativa ?? '–'}</b>`
          : `<input type="number" inputmode="numeric" value="${c.iniciativa ?? ''}" placeholder="–" data-cambio="iniciativa" data-id="${c.id}" aria-label="Iniciativa de ${esc(c.nombre)}" title="Iniciativa (${iniCmd})">`
      }
    </div>
    <div class="avatar" aria-hidden="true">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</div>
    <div class="info">
      <div class="nombre"><strong>${esc(c.nombre)}</strong>${c.nivel ? `<small>Nv ${c.nivel}</small>` : ''}${estado === 'muerto' ? '<em>☠ muerto</em>' : estado === 'caido' ? `<em>💀 caído (${c.caido.turnos})</em>` : ''}</div>
      ${barraVida(c)}
      <div class="chips">
        ${c.estados.map((e) => `<span class="chip-e" style="--c:${e.color}" title="${esc(e.nombre)}${e.turnos != null ? ` · ${e.turnos} turno(s)` : ''}${e.nota ? `\n${esc(e.nota)}` : ''}">${esc(e.icono)}${e.turnos != null ? `<sub>${e.turnos}</sub>` : ''}</span>`).join('')}
        ${cds.length ? `<span class="chip-cd" title="${cds.map((v) => `${v.nombre}: ${v.turnos === 'combate' ? 'usada' : v.turnos}`).join('\n')}">⏳${cds.length}</span>` : ''}
        ${s.iniciado && !c.muerto ? economia(c) : ''}
      </div>
    </div>
    <div class="pos" title="Posición">${c.pos.x > 0 ? '+' : ''}${c.pos.x}${S().modoDistancia === 'cuadricula' ? `,${c.pos.y}` : ''}<small>m</small></div>
  </li>`;
}

function economia(c) {
  const p = (k, t) => `<i class="pip ${k} ${c.turno[k] ? 'usada' : ''}" title="${t}${c.turno[k] ? ' (gastada)' : ''}"></i>`;
  return `<span class="eco">${p('regular', 'Regular')}${p('menor', 'Menor')}${p('defensiva', 'Defensiva')}</span>`;
}

/* ---------- Acciones ---------- */

on('seleccionar', (el, ev) => {
  if (ev.target.closest('input')) return;
  const id = el.dataset.id;
  update((s) => (s.seleccion = id), 'seleccionar', false);
  if (ev.detail === 2) {
    app.ui.tab = 'ficha';
    app.render();
  }
});

onCambio('iniciativa', (el) => {
  const id = el.dataset.id;
  const v = el.value === '' ? null : Math.round(num(el.value));
  update((s) => {
    const c = porId(s, id);
    c.iniciativa = v;
    c.desempate = 0;
  }, 'iniciativa');
});

on('iniciativa-todas', () => {
  const lineas = [];
  update((s) => {
    for (const c of s.combatientes) {
      if (c.iniciativa != null) continue;
      const r = tirarAqui(comandoDesafio(statEfectiva(c, 'des')));
      c.iniciativa = r.total;
      c.desempate = 0;
      lineas.push(`${c.nombre}: ${r.total}`);
    }
    ordenarIniciativa(s);
  }, 'tirar iniciativa');
  toast(lineas.length ? `Iniciativa · ${lineas.join(' · ')}` : 'Todos tienen ya iniciativa. Borra una casilla para volver a tirarla.');
});

on('iniciativa-copiar', () => {
  const s = S();
  const txt = s.combatientes.map((c) => `${c.nombre}: ${comando(comandoDesafio(c.stats.des))}`).join('\n');
  copiar(txt, 'Comandos de iniciativa copiados');
});

on('desempatar', () => {
  // Las reglas piden repetir la tirada entre empatados hasta que uno quede por encima.
  update((s) => {
    let guard = 0;
    while (empates(s).length && guard++ < 20) {
      for (const g of empates(s)) for (const c of g) c.desempate = (c.desempate || 0) * 100 + tirarAqui('1d20').total;
    }
    ordenarIniciativa(s);
  }, 'desempate');
  toast('Desempate resuelto con nuevas tiradas de 1d20');
});

on('nuevo-combatiente', () => {
  const s = S();
  const n = s.combatientes.length;
  update((st) => {
    const c = nuevoCombatiente({ nombre: `Combatiente ${n + 1}`, bando: n % 2 ? 'enemigo' : 'pj', pos: { x: n % 2 ? 2 : 0, y: 0 } });
    c.reglaCaida = c.bando !== 'enemigo';
    st.combatientes.push(c);
    st.seleccion = c.id;
    if (st.iniciado) st.orden.push(c.id);
  }, 'añadir combatiente');
  app.ui.tab = 'ficha';
  app.render();
  setTimeout(() => document.querySelector('#ficha-nombre')?.select(), 30);
});

export { chipComando, modDesafio };
