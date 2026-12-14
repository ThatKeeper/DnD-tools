import { app, update, S } from '../app.js';
import { esc, chipComando, abrirModal, cerrarModal, num, toast, copiar, iniciales } from './util.js';
import { porId, activo, statEfectiva, aplicarEstado, quitarEstado, danar, gastarAccion, ponerCd, registrar, tieneEstado, BANDOS, enemigosDe } from '../state.js';
import { STATS, STAT, STATS_ATAQUE, TIPOS_DANO, TIPOS_DANO_LISTA, ESTADOS, ACCION, distancia, rangoAtaque, resolverAtaque, comandoAtaque, comandoDefensa, comandoDesafio, separarBonos, ZONAS, critDesde } from '../rules.js';
import { unir, dadoStat, comando } from '../dice.js';

let w = null; // borrador del ataque en curso

/**
 * Abre el asistente de ataque.
 * opciones: { atacanteId, accion: 'atacar'|'ataque-arcano'|'ataque-sacrificio', habilidad, objetivoId, statFijo }
 */
export function abrirAtaque(opciones = {}) {
  const s = S();
  const atk = porId(s, opciones.atacanteId) || activo(s) || porId(s, s.seleccion);
  if (!atk) return toast('Selecciona quién ataca', { tipo: 'aviso' });
  const accion = ACCION[opciones.accion || 'atacar'];
  const hab = opciones.habilidad || null;
  const stat = opciones.statFijo || hab?.stat || accion.stat || mejorStat(atk);
  const objetivo = porId(s, opciones.objetivoId) || porId(s, s.objetivo) || enemigosDe(s, atk).sort((a, b) => distancia(atk.pos, a.pos, s.modoDistancia) - distancia(atk.pos, b.pos, s.modoDistancia))[0];
  w = {
    atacanteId: atk.id,
    accion: accion.k,
    habilidad: hab,
    stat,
    tipo: hab?.tipoDano || atk.tiposDano?.[0] || 'normal',
    bonosTxt: bonosDe(atk, stat, hab),
    modo: accion.modo || (tieneEstado(atk, 'sigilo') ? 'sigilo' : 'normal'),
    area: false,
    natural: '',
    total: '',
    ceguera: '',
    largaOk: false,
    statDebilita: atk.statDebilita || 'fue',
    objetivos: objetivo ? [nuevoObjetivo(objetivo)] : [],
    efectosOff: {},
  };
  pintar();
}

function bonosDe(atk, stat, hab) {
  const b = unir(atk.bonos?.[stat] || '', hab?.dado || '');
  return b === '0' ? '' : b;
}

function nuevoObjetivo(c) {
  return { id: c.id, reaccion: tieneEstado(c, 'sinDefensa') ? 'nada' : 'defender', natural: '', total: '', extraAbs: '', esqNat: '', esqTot: '', proteger: null };
}

function mejorStat(c) {
  return STATS_ATAQUE.reduce((m, k) => (c.stats[k] > c.stats[m] ? k : m), 'fue');
}

/* ---------- Cálculo ---------- */

function calcular(s) {
  const atk = porId(s, w.atacanteId);
  const valorStat = statEfectiva(atk, w.stat);
  const nat = num(w.natural, NaN);
  const tot = num(w.total, NaN);
  const listo = Number.isFinite(nat) && Number.isFinite(tot);
  const bon = separarBonos(w.bonosTxt);
  const res = w.objetivos.map((o) => {
    const c = porId(s, o.id);
    if (!c) return null;
    const d = distancia(atk.pos, c.pos, s.modoDistancia);
    const rango = rangoAtaque(w.stat, d, { alcanceMagia: atk.alcanceMagia ?? 2, tipoDano: w.tipo });
    const conVal = statEfectiva(c, 'con');
    const bc = separarBonos(c.bonos?.con || '');
    const dn = num(o.natural, NaN);
    const dt = num(o.total, NaN);
    const esqT = num(o.esqTot, NaN);
    const esqN = num(o.esqNat, NaN);
    const defLista = o.reaccion === 'nada' || (o.reaccion === 'defender' ? Number.isFinite(dn) && Number.isFinite(dt) : Number.isFinite(esqT));
    let r = null;
    if (listo && (defLista || c.sobrearmadura > 0 || w.tipo === 'verdadero')) {
      const defPct = c.estados.reduce((p, e) => p + (e.defensaPct || 0), 0);
      r = resolverAtaque(
        { stat: w.stat, valorStat, natural: nat, bonos: tot - nat, tipo: w.tipo, modo: w.modo, area: w.area, statDebilita: w.statDebilita },
        {
          valorCon: conVal,
          natural: Number.isFinite(dn) ? dn : 0,
          bonosFijos: bc.fijo,
          bonosDados: Number.isFinite(dt) ? dt - (Number.isFinite(dn) ? dn : 0) - bc.fijo : 0,
          extraAbsoluta: num(o.extraAbs, 0),
          reaccion: o.reaccion,
          esquive: esqN === 1 ? 1 : esqT,
          sobrearmadura: c.sobrearmadura,
          bestiaOMaldito: c.bestiaOMaldito,
          defensaPct: defPct,
          reduccion: c.reduccion || 0,
          expuesto: tieneEstado(c, 'expuesto'),
        },
      );
      if (tieneEstado(atk, 'ceguera') && !w.area && num(w.ceguera, 0) === 1) {
        r = { ...r, impacta: false, dano: 0, danoVida: 0, danoSobrearmadura: 0, efectos: [], pasos: [...r.pasos, { label: 'Ceguera', valor: 'Sacó 1 en el 1d10: el ataque no se efectúa' }] };
      }
    }
    return { o, c, d, rango, conVal, bc, r };
  });
  return { atk, valorStat, listo, bon, res };
}

/* ---------- Pintado ---------- */

function pintar() {
  const s = S();
  const { atk, valorStat, bon, res } = calcular(s);
  const nombreAccion = w.habilidad ? w.habilidad.nombre : ACCION[w.accion].nombre;
  const candidatos = s.combatientes.filter((c) => c.id !== atk.id && !w.objetivos.some((o) => o.id === c.id) && !c.muerto);
  const cmdAtk = comandoAtaque(valorStat, [...bon.dados, bon.fijo ? (bon.fijo > 0 ? `+${bon.fijo}` : `${bon.fijo}`) : '']);
  const tipoInfo = TIPOS_DANO[w.tipo];
  const ciego = tieneEstado(atk, 'ceguera');

  const html = `
  <header class="m-cab">
    <div><span class="m-eti">${esc(nombreAccion)}</span><h2>${esc(atk.nombre)} ataca</h2></div>
    <button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button>
  </header>
  <div class="ataque">
    <section class="a-col atacante" style="--bando:${(BANDOS[atk.bando] || BANDOS.neutral).color}">
      <h3><span class="av">${iniciales(atk.nombre)}</span> Atacante</h3>
      <label class="lbl">Stat de ataque</label>
      <div class="stats-sel">${STATS_ATAQUE.map((k) => `<button class="stat-b ${w.stat === k ? 'on' : ''}" style="--c:${STAT[k].color}" data-w="stat" data-v="${k}" title="${STAT[k].nombre}"><b>${STAT[k].abbr}</b><span>${statEfectiva(atk, k)}</span></button>`).join('')}</div>
      <label class="lbl">Tipo de daño</label>
      <div class="tipos-sel">
        ${[...new Set([...(atk.tiposDano || []), w.tipo])].map((k) => `<button class="tipo-b ${w.tipo === k ? 'on' : ''}" style="--c:${TIPOS_DANO[k].color}" data-w="tipo" data-v="${k}">${TIPOS_DANO[k].icono} ${TIPOS_DANO[k].nombre}</button>`).join('')}
        <select data-w="tipo" aria-label="Otro tipo de daño"><option value="">Otro…</option>${TIPOS_DANO_LISTA.map((t) => `<option value="${t.k}">${t.icono} ${t.nombre}</option>`).join('')}</select>
      </div>
      <p class="mini-desc">${esc(tipoInfo.desc)}</p>
      ${w.tipo === 'debilitante' ? `<label class="lbl">Stat que debilita</label><select data-w="statDebilita">${STATS.map((x) => `<option value="${x.k}" ${w.statDebilita === x.k ? 'selected' : ''}>${x.nombre}</option>`).join('')}</select>` : ''}
      <label class="lbl" for="w-bonos">Bonos (dados y fijos, sintaxis Rollem)</label>
      <input id="w-bonos" data-w="bonosTxt" value="${esc(w.bonosTxt)}" placeholder="p. ej. 1d5+3" autocomplete="off">
      <div class="modos">
        ${[
          ['normal', 'Normal'],
          ['sacrificio', 'Sacrificio'],
          ['sigilo', 'Desde sigilo'],
        ]
          .map(([k, t]) => `<label class="modo ${w.modo === k ? 'on' : ''}"><input type="radio" name="modo" data-w="modo" value="${k}" ${w.modo === k ? 'checked' : ''}> ${t}</label>`)
          .join('')}
        <label class="modo ${w.area ? 'on' : ''}"><input type="checkbox" data-w="area" ${w.area ? 'checked' : ''}> En área</label>
      </div>
      <div class="tirada">
        ${chipComando(cmdAtk, { destino: '#w-nat|#w-tot', etiqueta: 'Ataque' })}
        <div class="dos-inputs">
          <label>Dado de ${STAT[w.stat].abbr}<input id="w-nat" type="number" data-w="natural" value="${esc(w.natural)}" placeholder="natural" inputmode="numeric"></label>
          <label>Total<input id="w-tot" type="number" data-w="total" value="${esc(w.total)}" placeholder="total" inputmode="numeric"></label>
        </div>
        <p class="pista">Crítico con ${valorStat > 1 ? critDesde(valorStat) : '–'}+ en el dado de ${STAT[w.stat].abbr} (1d${valorStat}). Un 1 natural es fallo crítico.</p>
        ${ciego ? `<div class="aviso">✺ Está cegado: tras atacar tira ${chipComando('1d10', { destino: '#w-ceg|#w-ceg' })} <input id="w-ceg" type="number" data-w="ceguera" value="${esc(w.ceguera)}" class="corto" placeholder="1d10"> (con 1 falla, salvo en área)</div>` : ''}
      </div>
    </section>

    <section class="a-col defensores">
      <h3>🎯 Objetivo${w.objetivos.length > 1 ? 's' : ''}</h3>
      ${res.map((x, i) => (x ? bloqueObjetivo(s, x, i) : '')).join('')}
      <div class="add-obj">
        <select data-w="addObjetivo" aria-label="Añadir objetivo"><option value="">＋ Añadir objetivo…</option>${candidatos.map((c) => `<option value="${c.id}">${esc(c.nombre)} · ${distancia(atk.pos, c.pos, s.modoDistancia)} m</option>`).join('')}</select>
        ${w.tipo === 'sismico' ? '<button class="btn mini" data-w="sismo">Todos los enemigos a &lt;3 m</button>' : ''}
        ${w.tipo === 'carnifice' ? '<span class="pista">Carnífice: hasta 2 objetivos con el mismo dado.</span>' : ''}
      </div>
    </section>

    <section class="a-col resultado" id="w-resultado">${resultadoHtml(s)}</section>
  </div>`;
  const modal = document.querySelector('#modal-root .modal.modal-ataque') ? document.querySelector('#modal-root .modal') : abrirModal('', { clase: 'modal-ataque', alCerrar: () => (w = null) });
  const foco = document.activeElement?.id;
  modal.innerHTML = html;
  conectar(modal);
  if (foco) document.getElementById(foco)?.focus();
}

function bloqueObjetivo(s, x, i) {
  const { o, c, d, rango, conVal, bc } = x;
  const b = BANDOS[c.bando] || BANDOS.neutral;
  const z = ZONAS[rango.zona] || ZONAS.cac;
  const absoluta = tieneEstado(c, 'defensaAbsoluta') || (num(o.natural, 0) === conVal && conVal > 1);
  const statAbs = (c.clases || []).some((k) => k.clase === 'cazador') ? 'des' : 'fue';
  const cmdDef = comandoDefensa(conVal, [...bc.dados, bc.fijo ? `+${bc.fijo}` : '']);
  const cmdEsq = comandoDesafio(statEfectiva(c, 'des'));
  const bloqueos = [];
  if (c.sobrearmadura > 0) bloqueos.push(`🛡 Sobrearmadura ${c.sobrearmadura}: no se defiende, el daño va a la sobrearmadura.`);
  if (tieneEstado(c, 'sinDefensa')) bloqueos.push('Usó Ataque de Sacrificio: no defiende este golpe.');
  if (tieneEstado(c, 'expuesto')) bloqueos.push('Expuesto: este golpe cuenta como Sacrificio.');
  c.estados.filter((e) => e.defensaPct).forEach((e) => bloqueos.push(`${e.icono} ${e.nombre}: defensa ${e.defensaPct}%.`));
  const esqBloq = c.cds.esquive?.turnos > 0 ? `Esquive en CD (${c.cds.esquive.turnos})` : c.turno?.defensiva ? 'Ya usó su Acción Defensiva' : w.area || w.modo === 'sigilo' ? 'No se puede esquivar en área ni sigilo' : '';
  return `<div class="obj" style="--bando:${b.color}">
    <div class="obj-cab">
      <span class="av">${iniciales(c.nombre)}</span>
      <div><strong>${esc(c.nombre)}</strong><small>${c.vida}/${c.vidaMax} PV${c.sobrearmadura ? ` · 🛡${c.sobrearmadura}` : ''} · CON ${conVal}${c.reduccion ? ` · −${c.reduccion} daño` : ''}</small></div>
      <span class="badge-rango ${rango.ok ? 'ok' : 'mal'}" style="--z:${z.color}" title="${esc(rango.aviso || '')}">${d} m · ${rango.ok ? z.corto : 'fuera'}</span>
      <button class="ico" data-w="quitarObjetivo" data-i="${i}" title="Quitar objetivo" aria-label="Quitar objetivo">✕</button>
    </div>
    ${rango.aviso ? `<p class="aviso ${rango.ok ? '' : 'mal'}">${esc(rango.aviso)}</p>` : ''}
    ${rango.avisoTipo ? `<p class="aviso mal">${esc(rango.avisoTipo)}</p>` : ''}
    ${rango.desafio ? `<div class="aviso">🎯 ${chipComando(comandoDesafio(statEfectiva(porId(s, w.atacanteId), 'des'), { desventaja: true }), { etiqueta: `Desafío ${rango.desafio.dificultad}` })} <label class="chk"><input type="checkbox" data-w="largaOk" ${w.largaOk ? 'checked' : ''}> Lo superó (gasta la Acción Menor)</label></div>` : ''}
    ${bloqueos.map((t) => `<p class="aviso">${esc(t)}</p>`).join('')}
    <div class="reacciones" role="radiogroup" aria-label="Reacción de ${esc(c.nombre)}">
      ${[
        ['defender', '🛡 Defender'],
        ['esquivar', '💨 Esquivar'],
        ['nada', '✕ Sin defensa'],
      ]
        .map(([k, t]) => `<button class="reac ${o.reaccion === k ? 'on' : ''}" data-w="reaccion" data-i="${i}" data-v="${k}" ${k === 'esquivar' && esqBloq ? `disabled title="${esc(esqBloq)}"` : ''}>${t}</button>`)
        .join('')}
    </div>
    ${
      o.reaccion === 'defender'
        ? `<div class="tirada">
      ${chipComando(cmdDef, { destino: `#o${i}-nat|#o${i}-tot`, etiqueta: 'Defensa' })}
      <div class="dos-inputs">
        <label>Dado de CON<input id="o${i}-nat" type="number" data-o="natural" data-i="${i}" value="${esc(o.natural)}" placeholder="natural"></label>
        <label>Total<input id="o${i}-tot" type="number" data-o="total" data-i="${i}" value="${esc(o.total)}" placeholder="total"></label>
      </div>
      ${absoluta ? `<div class="aviso">🛡 Defensa absoluta: suma su dado de ${STAT[statAbs].nombre}. ${chipComando(dadoStat(statEfectiva(c, statAbs)), { destino: `#o${i}-abs|#o${i}-abs` })}<input id="o${i}-abs" class="corto" type="number" data-o="extraAbs" data-i="${i}" value="${esc(o.extraAbs)}" placeholder="+"></div>` : ''}
    </div>`
        : o.reaccion === 'esquivar'
          ? `<div class="tirada">
      ${chipComando(cmdEsq, { destino: `#o${i}-enat|#o${i}-etot`, etiqueta: 'Esquive (dif. 15)' })}
      <div class="dos-inputs">
        <label>Dado d20<input id="o${i}-enat" type="number" data-o="esqNat" data-i="${i}" value="${esc(o.esqNat)}" placeholder="natural"></label>
        <label>Total<input id="o${i}-etot" type="number" data-o="esqTot" data-i="${i}" value="${esc(o.esqTot)}" placeholder="total"></label>
      </div>
      <p class="pista">1: +50% · 2–5: 75% · 6–10: 50% · 11–14: 25% · 15+: esquiva. Gasta su Acción Defensiva (CD 1).</p>
    </div>`
          : '<p class="pista">Recibe el golpe como Sacrificio (sin restar defensa).</p>'
    }
  </div>`;
}

function resultadoHtml(s) {
  const { atk, listo, res } = calcular(s);
  if (!listo) return `<div class="res-vacio"><div class="dado-grande">🎲</div><p>Introduce la tirada de ataque (o pulsa 🎲 para tirar aquí) y las defensas.</p></div>`;
  const bloques = res
    .filter(Boolean)
    .map((x, i) => {
      const { c, r } = x;
      if (!r) return `<div class="res-obj pendiente"><h4>${esc(c.nombre)}</h4><p class="pista">Falta la tirada de ${x.o.reaccion === 'esquivar' ? 'esquive' : 'defensa'}.</p></div>`;
      const vidaTras = Math.max(0, c.vida - r.danoVida);
      const saTras = Math.max(0, c.sobrearmadura - r.danoSobrearmadura);
      const efectos = r.efectos.map((e, k) => {
        const key = `${i}:${k}`;
        if (e.nota) return `<li class="nota">ℹ ${esc(e.nota)}</li>`;
        if (e.noCurable) return `<li><label class="chk"><input type="checkbox" data-w="efecto" data-k="${key}" ${w.efectosOff[key] ? '' : 'checked'}> ⚗ ${e.noCurable} de daño no curable hasta la siguiente ronda</label></li>`;
        const est = ESTADOS[e.estado];
        const cdAct = e.cd && atk.cds[`efecto:${e.tipo}`]?.turnos > 0 ? atk.cds[`efecto:${e.tipo}`].turnos : 0;
        const bloqueadoSA = c.sobrearmadura - r.danoSobrearmadura > 0 && !est.sobrearmadura;
        const off = cdAct || bloqueadoSA;
        const marcado = !off && !w.efectosOff[key];
        return `<li class="${off ? 'off' : ''}"><label class="chk"><input type="checkbox" data-w="efecto" data-k="${key}" ${marcado ? 'checked' : ''} ${off ? 'disabled' : ''}>
          <span class="chip-e" style="--c:${est.color}">${est.icono}</span> ${esc(est.nombre)}${est.turnos ? ` · ${est.turnos} t` : ''}${e.estado === 'debilitado' ? ` (${STAT[e.stat]?.abbr})` : ''}
          ${cdAct ? `<em>recarga ${cdAct} t</em>` : bloqueadoSA ? '<em>la sobrearmadura lo evita</em>' : e.cd ? `<em>CD ${e.cd}</em>` : ''}</label></li>`;
      });
      return `<div class="res-obj ${r.impacta ? 'impacta' : 'falla'} ${r.critico ? 'critico' : ''}">
        <h4>${esc(c.nombre)}</h4>
        <div class="dano-grande">${r.esquivado ? '<span class="esquiva">¡Esquiva!</span>' : r.falloCritico ? '<span class="pifia">Fallo crítico</span>' : r.danoSobrearmadura ? `<b>${r.danoSobrearmadura}</b><small>a la sobrearmadura${r.dano > r.danoSobrearmadura ? ` · se rompe (${r.dano - r.danoSobrearmadura} se pierde)` : ''}</small>` : r.dano > 0 ? `<b>${r.dano}</b><small>de daño</small>` : '<span class="nada">Sin daño</span>'}
          ${r.critico && r.impacta ? '<i class="sello-crit">CRÍTICO</i>' : ''}</div>
        <ol class="pasos">${r.pasos.map((p) => `<li><span>${esc(p.label)}</span><b>${esc(p.valor)}</b></li>`).join('')}</ol>
        ${r.avisos.map((a) => `<p class="aviso">${esc(a)}</p>`).join('')}
        ${r.impacta ? `<p class="tras">${c.vida} → <b>${vidaTras}</b> PV${c.sobrearmadura ? ` · 🛡 ${c.sobrearmadura} → ${saTras}` : ''}${vidaTras === 0 && c.vida > 0 ? (c.reglaCaida ? ' · 💀 cae' : ' · ☠ derrotado') : ''}</p>` : ''}
        ${efectos.length ? `<ul class="efectos">${efectos.join('')}</ul>` : ''}
        ${r.defensorPierdeTurno ? '<p class="aviso mal">⏭ El defensor pierde su siguiente turno.</p>' : ''}
      </div>`;
    })
    .join('');
  const algun = res.some((x) => x?.r);
  const fallo = res.find((x) => x?.r?.falloCritico);
  return `${bloques}
    ${fallo ? `<p class="aviso mal">⏭ ${esc(atk.nombre)} pierde su próximo turno por el retroceso.</p>` : ''}
    <div class="res-btns">
      <button class="btn ghost" data-w="discord" ${algun ? '' : 'disabled'}>⧉ Copiar para Discord</button>
      <button class="btn primario" data-w="aplicar" ${algun ? '' : 'disabled'}>Aplicar resultado ⏎</button>
    </div>`;
}

/* ---------- Eventos del modal ---------- */

function conectar(modal) {
  if (modal.dataset.conectado) return;
  modal.dataset.conectado = '1';
  modal.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.w && ['natural', 'total', 'bonosTxt', 'ceguera'].includes(t.dataset.w)) {
      w[t.dataset.w] = t.value;
      if (t.dataset.w === 'bonosTxt') return refrescarComando();
      return refrescarResultado();
    }
    if (t.dataset.o) {
      w.objetivos[+t.dataset.i][t.dataset.o] = t.value;
      // Si la defensa saca el máximo se necesita la tirada de Defensa Absoluta: repintar
      const c = porId(S(), w.objetivos[+t.dataset.i].id);
      if (t.dataset.o === 'natural' && c && (num(t.value) === statEfectiva(c, 'con') || modal.querySelector(`#o${t.dataset.i}-abs`))) return pintar();
      refrescarResultado();
    }
  });
  modal.addEventListener('change', (e) => {
    const t = e.target;
    const k = t.dataset.w;
    if (!k) return;
    if (k === 'tipo' && t.value) {
      w.tipo = t.value;
      w.efectosOff = {};
      return pintar();
    }
    if (k === 'statDebilita') {
      w.statDebilita = t.value;
      return refrescarResultado();
    }
    if (k === 'modo') {
      w.modo = t.value;
      return pintar();
    }
    if (k === 'area') {
      w.area = t.checked;
      return pintar();
    }
    if (k === 'largaOk') {
      w.largaOk = t.checked;
      return;
    }
    if (k === 'efecto') {
      w.efectosOff[t.dataset.k] = !t.checked;
      return;
    }
    if (k === 'addObjetivo' && t.value) {
      const c = porId(S(), t.value);
      if (c) w.objetivos.push(nuevoObjetivo(c));
      return pintar();
    }
  });
  modal.addEventListener('click', (e) => {
    const b = e.target.closest('[data-w]');
    if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
    const k = b.dataset.w;
    if (k === 'stat') {
      const atk = porId(S(), w.atacanteId);
      const viejo = bonosDe(atk, w.stat, w.habilidad);
      w.stat = b.dataset.v;
      if (w.bonosTxt === viejo) w.bonosTxt = bonosDe(atk, w.stat, w.habilidad);
      w.natural = '';
      w.total = '';
      return pintar();
    }
    if (k === 'tipo') {
      w.tipo = b.dataset.v;
      w.efectosOff = {};
      return pintar();
    }
    if (k === 'reaccion') {
      w.objetivos[+b.dataset.i].reaccion = b.dataset.v;
      return pintar();
    }
    if (k === 'quitarObjetivo') {
      w.objetivos.splice(+b.dataset.i, 1);
      return pintar();
    }
    if (k === 'sismo') {
      const s = S();
      const atk = porId(s, w.atacanteId);
      for (const c of enemigosDe(s, atk)) if (distancia(atk.pos, c.pos, s.modoDistancia) < 3 && !w.objetivos.some((o) => o.id === c.id)) w.objetivos.push(nuevoObjetivo(c));
      w.area = true;
      return pintar();
    }
    if (k === 'aplicar') return aplicar();
    if (k === 'discord') return copiar(textoDiscord(S()), 'Resumen copiado para Discord');
  });
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || e.target.tagName !== 'BUTTON')) {
      const btn = modal.querySelector('[data-w="aplicar"]');
      if (btn && !btn.disabled && e.target.tagName !== 'SELECT') {
        e.preventDefault();
        aplicar();
      }
    }
  });
}

function refrescarResultado() {
  const el = document.getElementById('w-resultado');
  if (el) el.innerHTML = resultadoHtml(S());
}

function refrescarComando() {
  // El comando depende de los bonos: repintar sin perder el foco del input
  const pos = document.getElementById('w-bonos')?.selectionStart;
  pintar();
  const inp = document.getElementById('w-bonos');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(pos, pos);
  }
}

/** Llamado desde el botón 🎲 de los chips (rellena los inputs y recalcula). */
export function tirarEnAtaque(destinos, r) {
  if (!w) return false;
  const [selNat, selTot] = destinos.split('|');
  const set = (sel, v) => {
    const inp = document.querySelector(sel);
    if (!inp) return;
    inp.value = v;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  };
  set(selNat, r.natural);
  if (selTot !== selNat) set(selTot, r.total);
  return true;
}

/* ---------- Aplicar ---------- */

function textoDiscord(s) {
  const { atk, valorStat, bon, res } = calcular(s);
  const cmd = comando(comandoAtaque(valorStat, [...bon.dados, bon.fijo ? `+${bon.fijo}` : '']));
  const nombre = w.habilidad ? w.habilidad.nombre : ACCION[w.accion].nombre;
  const lineas = [`**⚔ ${atk.nombre}** usa **${nombre}** · ${STAT[w.stat].nombre} · Daño ${TIPOS_DANO[w.tipo].nombre}`, `> Ataque \`${cmd}\` → **${w.total}** (dado ${w.natural})`];
  for (const x of res) {
    if (!x?.r) continue;
    const r = x.r;
    const def = x.c.sobrearmadura > 0 ? `Sobrearmadura ${x.c.sobrearmadura}` : x.o.reaccion === 'defender' ? `Defensa ${r.defensa ?? '-'}` : x.o.reaccion === 'esquivar' ? `Esquive ${x.o.esqTot}` : 'Sin defensa';
    const tras = Math.max(0, x.c.vida - r.danoVida);
    lineas.push(
      `> → **${x.c.nombre}** · ${def} · ${r.esquivado ? '¡Esquiva!' : r.falloCritico ? 'Fallo crítico' : r.danoSobrearmadura ? `**${r.danoSobrearmadura}** a la sobrearmadura${r.dano > r.danoSobrearmadura ? ' (rota)' : ''}${r.critico ? ' (CRÍTICO)' : ''}` : `**${r.dano} daño**${r.critico ? ' (CRÍTICO)' : ''}`} · ${tras}/${x.c.vidaMax} PV`,
    );
    const est = r.efectos.filter((e) => e.estado).map((e) => ESTADOS[e.estado].nombre);
    if (est.length) lineas.push(`> Efectos: ${est.join(', ')}`);
  }
  return lineas.join('\n');
}

function aplicar() {
  const s0 = S();
  const calc = calcular(s0);
  if (!calc.res.some((x) => x?.r)) return;
  const resumen = textoDiscord(s0);
  const accion = ACCION[w.accion];
  const hab = w.habilidad;
  const ww = w;
  update((s) => {
    const atk = porId(s, ww.atacanteId);
    const tipoAccion = hab?.accion && hab.accion !== 'pasiva' ? hab.accion : accion.tipo;
    gastarAccion(s, atk, tipoAccion);
    if (hab) {
      if (hab.cd) ponerCd(s, atk, `hab:${hab.id}`, hab.cd, hab.nombre);
    } else if (accion.cd) ponerCd(s, atk, accion.k, accion.cd);
    if (ww.largaOk) gastarAccion(s, atk, 'menor');
    if (ww.modo === 'sacrificio') aplicarEstado(s, atk, 'sinDefensa');
    if (tieneEstado(atk, 'sigilo')) {
      quitarEstado(atk, 'sigilo');
      ponerCd(s, atk, 'entrar-sigilo', 3, 'Entrar en Sigilo');
    }
    let falloCrit = false;
    calc.res.forEach((x, i) => {
      if (!x?.r) return;
      const r = x.r;
      const obj = porId(s, x.o.id);
      if (r.falloCritico) falloCrit = true;
      if (x.o.reaccion === 'esquivar') {
        gastarAccion(s, obj, 'defensiva');
        ponerCd(s, obj, 'esquive', 1, 'Esquive');
      }
      // Consumir estados de un solo uso
      if (x.o.reaccion === 'defender' && tieneEstado(obj, 'defensaAbsoluta')) quitarEstado(obj, 'defensaAbsoluta');
      if (x.o.reaccion === 'defender' && tieneEstado(obj, 'ruptura')) quitarEstado(obj, 'ruptura');
      if (tieneEstado(obj, 'sinDefensa')) quitarEstado(obj, 'sinDefensa');
      if (tieneEstado(obj, 'expuesto')) quitarEstado(obj, 'expuesto');
      if (r.dano > 0) danar(s, obj, r.danoSobrearmadura || r.danoVida, { aSobrearmadura: r.danoSobrearmadura || null });
      if (r.defensorPierdeTurno) aplicarEstado(s, obj, 'pierdeTurno');
      if (r.critico && r.impacta && tieneEstado(obj, 'raptando')) {
        quitarEstado(obj, 'raptando');
        registrar(s, `${obj.nombre} recibe un crítico y suelta a quien llevaba.`, { tipo: 'estado' });
      }
      r.efectos.forEach((e, k) => {
        const key = `${i}:${k}`;
        if (ww.efectosOff[key] || e.nota) return;
        if (e.noCurable) {
          obj.noCurable = (obj.noCurable || 0) + e.noCurable;
          return;
        }
        if (e.cd && atk.cds[`efecto:${e.tipo}`]?.turnos > 0) return;
        const opts = e.estado === 'debilitado' ? { statPct: { [e.stat]: -25 }, nombre: `Debilitado (${STAT[e.stat].abbr})` } : {};
        const ok = aplicarEstado(s, obj, e.estado, opts);
        if (ok && e.cd) ponerCd(s, atk, `efecto:${e.tipo}`, e.cd, `Efecto ${TIPOS_DANO[e.tipo].nombre}`);
      });
    });
    if (falloCrit) aplicarEstado(s, atk, 'pierdeTurno');
    registrar(s, resumen, { tipo: 'ataque', quien: atk.id, discord: resumen });
    s.objetivo = ww.objetivos[0]?.id ?? null;
  }, `ataque de ${porId(s0, w.atacanteId).nombre}`);
  cerrarModal();
  const total = calc.res.reduce((a, x) => a + (x?.r?.dano || 0), 0);
  toast(total ? `Aplicado: ${total} de daño` : 'Ataque registrado', { tipo: total ? 'ok' : 'info', accion: { texto: 'Deshacer', fn: () => app.store.deshacer() } });
}

export const ataqueAbierto = () => !!w;
