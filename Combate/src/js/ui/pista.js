import { app, on, onCambio, update, S } from '../app.js';
import { esc, iniciales, toast, copiar, num, tirarAqui } from './util.js';
import { BANDOS, porId, nuevoCombatiente, empates, ordenarIniciativa, statEfectiva } from '../state.js';
import { comandoDesafio } from '../rules.js';
import { comando } from '../dice.js';

/** Pista de turnos: fila horizontal en orden de iniciativa. */
export function renderPista(s) {
  const el = document.getElementById('pista');
  const lista = s.iniciado
    ? [...s.orden.map((id) => porId(s, id)).filter(Boolean), ...s.combatientes.filter((c) => !s.orden.includes(c.id))]
    : [...s.combatientes].sort((a, b) => (b.iniciativa ?? -99) - (a.iniciativa ?? -99) || (b.desempate || 0) - (a.desempate || 0));
  const emp = empates(s);
  const faltan = s.combatientes.filter((c) => c.iniciativa == null).length;

  el.innerHTML = `
    <ol class="fichas-turno">${lista.map((c) => chip(s, c)).join('')}</ol>
    <div class="pista-acc">
      ${!s.iniciado && faltan ? `<button class="btn" data-act="iniciativa-todas" title="1d20 + 1 por cada 10 de Destreza">Tirar iniciativa (${faltan})</button>` : ''}
      ${emp.length ? `<button class="btn aviso" data-act="desempatar" title="${esc(emp.map((g) => g.map((c) => c.nombre).join(' = ')).join(', '))}">Desempatar</button>` : ''}
      <button class="btn" data-act="nuevo-combatiente">Añadir</button>
      <button class="btn sutil" data-act="abrir-plantillas">Plantillas</button>
    </div>`;
  el.querySelector('.fichas-turno .activo')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function chip(s, c) {
  const activo = s.iniciado && s.orden[s.turno] === c.id;
  const fuera = s.iniciado && !s.orden.includes(c.id);
  const bando = BANDOS[c.bando] || BANDOS.neutral;
  const pct = c.vidaMax ? Math.max(0, Math.min(100, (c.vida / c.vidaMax) * 100)) : 0;
  const cds = Object.values(c.cds).filter((v) => v.turnos === 'combate' || v.turnos > 0).length;
  const clase = [activo && 'activo', s.seleccion === c.id && 'sel', c.muerto && 'muerto', c.caido && 'caido', fuera && 'fuera'].filter(Boolean).join(' ');
  return `<li class="ft ${clase}" style="--tinta:${bando.color}" data-act="seleccionar" data-id="${c.id}" title="${esc(c.nombre)} · ${c.vida}/${c.vidaMax} PV">
    ${
      s.iniciado
        ? `<span class="ft-ini">${c.iniciativa ?? '–'}</span>`
        : `<input class="ft-ini" type="number" inputmode="numeric" value="${c.iniciativa ?? ''}" placeholder="?" data-cambio="iniciativa" data-id="${c.id}" aria-label="Iniciativa de ${esc(c.nombre)}">`
    }
    <span class="ft-base">${c.retrato ? esc(c.retrato) : iniciales(c.nombre)}</span>
    <span class="ft-txt">
      <b>${esc(c.nombre)}</b>
      <span class="ft-pv"><i style="width:${pct}%"></i>${c.sobrearmadura > 0 ? '<i class="sa"></i>' : ''}</span>
      <small>${c.muerto ? 'Muerto' : c.caido ? `Caído · ${c.caido.turnos} t` : `${c.vida}/${c.vidaMax}${c.sobrearmadura ? ` +${c.sobrearmadura}` : ''}`}${c.estados.length ? ` ${c.estados.map((e) => e.icono).join('')}` : ''}${cds ? ` ⏳${cds}` : ''}</small>
    </span>
  </li>`;
}

/* ---------- Eventos ---------- */

on('seleccionar', (el, ev) => {
  if (ev.target.closest('input')) return;
  update((s) => (s.seleccion = el.dataset.id), 'seleccionar', false);
});

onCambio('iniciativa', (el) => {
  const v = el.value === '' ? null : Math.round(num(el.value));
  update((s) => {
    const c = porId(s, el.dataset.id);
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
      lineas.push(`${c.nombre} ${r.total}`);
    }
    ordenarIniciativa(s);
  }, 'tirar iniciativa');
  if (lineas.length) toast(`Iniciativa: ${lineas.join(', ')}`);
});

on('iniciativa-copiar', () => {
  copiar(S().combatientes.map((c) => `${c.nombre}: ${comando(comandoDesafio(c.stats.des))}`).join('\n'), 'Comandos de iniciativa copiados');
});

on('desempatar', () => {
  update((s) => {
    let guard = 0;
    while (empates(s).length && guard++ < 20) for (const g of empates(s)) for (const c of g) c.desempate = (c.desempate || 0) * 100 + tirarAqui('1d20').total;
    ordenarIniciativa(s);
  }, 'desempate');
  toast('Empate resuelto con una nueva tirada de 1d20');
});

on('nuevo-combatiente', async () => {
  const n = S().combatientes.length;
  let id;
  update((st) => {
    const bando = n % 2 ? 'enemigo' : 'pj';
    const c = nuevoCombatiente({ nombre: `Combatiente ${n + 1}`, bando, pos: { x: bando === 'enemigo' ? 1 : 0, y: 0 } });
    c.reglaCaida = bando !== 'enemigo';
    st.combatientes.push(c);
    st.seleccion = c.id;
    if (st.iniciado) st.orden.push(c.id);
    id = c.id;
  }, 'añadir combatiente');
  const { abrirFicha } = await import('./ficha.js');
  abrirFicha(id, { enfocarNombre: true });
});
