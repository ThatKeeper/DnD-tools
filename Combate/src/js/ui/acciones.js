import { app, on, update, S } from '../app.js';
import { esc, chipComando, abrirModal, cerrarModal, num, toast } from './util.js';
import { porId, activo, statEfectiva, aplicarEstado, quitarEstado, danar, curar, gastarAccion, ponerCd, registrar, tieneEstado, masCercano, moverRelativo, enemigosDe, bloqueoAccion, siguienteTurno, retirarDelOrden } from '../state.js';
import { ACCION, ESTADOS, STAT, STATS, comandoDesafio, dificultadEscape, metrosArrojar, resolverDesafio, distancia, TIPOS_ACCION, DIFICULTADES } from '../rules.js';
import { unir, dadoStat, roundHalfUp } from '../dice.js';
import { abrirAtaque } from './ataque.js';
import { fmtPos } from './mesa.js';

const sujeto = (id) => porId(S(), id) || activo(S()) || porId(S(), S().seleccion);

/** Entrada única para las acciones del reglamento. */
export function usarAccion(key, id) {
  const a = ACCION[key];
  const c = sujeto(id);
  if (!a || !c) return;
  const motivo = bloqueoAccion(c, a);
  if (motivo && a.k !== 'pasar') toast(`${motivo}. Puedes forzarlo igualmente.`, { tipo: 'aviso' });
  switch (a.flujo) {
    case 'ataque':
      return abrirAtaque({ atacanteId: c.id, accion: a.k });
    case 'movimiento':
      return abrirMovimiento(c, a.k);
    case 'simple':
      return a.k === 'atrapar' ? modalAtrapar(c) : accionSimple(c, a);
    case 'curar':
      return modalConsumir(c);
    case 'sanar':
      return modalSanar(c);
    case 'escapar':
      return modalEscapar(c);
    case 'sigilo':
      return modalSigilo(c);
    case 'detectar':
      return modalDetectar(c);
    case 'arrojar':
      return modalArrojar(c);
    case 'desafio':
      return modalLarga(c);
    case 'pasar':
      update((s) => {
        registrar(s, `⏭ ${porId(s, c.id).nombre} pasa el turno.`, { tipo: 'turno' });
        siguienteTurno(s);
      }, 'pasar turno');
      return;
    case 'reaccion':
      return modalReaccion(c, a);
  }
}

function cabecera(titulo, sub = '') {
  return `<header class="m-cab"><div>${sub ? `<span class="m-eti">${esc(sub)}</span>` : ''}<h2>${esc(titulo)}</h2></div><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>`;
}

function infoAccion(a) {
  const t = TIPOS_ACCION[a.tipo];
  return `<p class="info-accion"><span class="tag" style="--c:${t.color}">${t.nombre}</span>${a.cd ? `<span class="tag">CD ${a.cd} turnos</span>` : '<span class="tag">Sin CD</span>'} ${esc(a.desc)}</p>`;
}

/** Marca la acción como usada: gasta su tipo y pone su CD. */
function consumir(s, c, a, { tipo = a.tipo, cd = a.cd } = {}) {
  gastarAccion(s, c, tipo);
  if (cd) ponerCd(s, c, a.k, cd, a.nombre);
}

function accionSimple(c, a) {
  update((s) => {
    const x = porId(s, c.id);
    consumir(s, x, a);
    if (a.k === 'defensa-absoluta') aplicarEstado(s, x, 'defensaAbsoluta');
    registrar(s, `${a.icono} ${x.nombre} usa ${a.nombre}.`, { tipo: 'accion', quien: x.id });
  }, a.nombre);
  toast(`${a.nombre}: hecho`, { tipo: 'ok' });
}

/* ---------- Movimiento ---------- */

/** Moverse: una sola ventana para Caminar, Acercar y Alejar. */
export function abrirMovimiento(c, inicial = null) {
  const s = S();
  const cerca = masCercano(s, c);
  const esCazador = (c.clases || []).some((k) => k.clase === 'cazador' && k.tier >= 2);
  let k = inicial || 'caminar';
  let sentido = 'acercar';
  const pintar = () => {
    const a = ACCION[k];
    const motivo = bloqueoAccion(c, a);
    return `${cabecera(`Mover a ${c.nombre}`)}
  <div class="m-cuerpo">
    <p>${cerca ? `El enemigo más cercano es ${esc(cerca.c.nombre)}, a ${cerca.d} m. Todo movimiento cuenta respecto a él.` : 'No hay enemigos en el tapete.'}</p>
    <div class="elige" role="radiogroup" aria-label="Tipo de movimiento">
      ${['caminar', 'acercar', 'alejar']
        .map((x) => {
          const ac = ACCION[x];
          const mot = bloqueoAccion(c, ac);
          return `<button class="elige-op ${k === x ? 'on' : ''} ${mot ? 'bloq' : ''}" role="radio" aria-checked="${k === x}" data-mk="${x}"><b>${ac.nombre}</b><span>${x === 'caminar' ? '1 m' : '1d2 m'}, ${TIPOS_ACCION[ac.tipo].nombre.toLowerCase()}${ac.cd ? `, CD ${ac.cd}` : ''}</span>${mot ? `<small>${esc(mot)}</small>` : ''}</button>`;
        })
        .join('')}
    </div>
    ${k === 'caminar' ? `<div class="elige dos" role="radiogroup" aria-label="Dirección"><button class="elige-op ${sentido === 'acercar' ? 'on' : ''}" data-sentido="acercar"><b>Acercarse</b></button><button class="elige-op ${sentido === 'alejar' ? 'on' : ''}" data-sentido="alejar"><b>Alejarse</b></button></div>` : `<div class="tirada">${chipComando(a.dado, { destino: '#mv-n|#mv-n', etiqueta: 'Metros' })}<label>Metros que salieron<input id="mv-n" type="number" min="0" inputmode="numeric"></label></div>`}
    <details class="desplegable"><summary>Bonos de movimiento</summary>
      <label>${k === 'caminar' ? 'Metros extra (solo Caminar)' : 'Multiplicador (solo Acercar y Alejar)'}<input id="mv-mod" type="number" value="${k === 'caminar' ? 0 : 1}"></label>
      <p class="nota">Solo se aplica un bono a la vez.</p>
    </details>
    ${k === 'alejar' && esCazador ? '<label class="chk"><input type="checkbox" id="mv-menor" checked> Combate Distante: usa la Acción Menor</label>' : ''}
    ${motivo ? `<p class="alerta">${esc(motivo)}. Puedes hacerlo igualmente.</p>` : ''}
  </div>
  <footer class="m-pie">
    <button class="btn sutil" data-mv="colocar">Elegir la casilla</button>
    <button class="btn primario" data-mv="auto">Moverlo</button>
  </footer>`;
  };
  const m = abrirModal(pintar(), { clase: 'estrecho' });
  m.addEventListener('click', (e) => {
    const op = e.target.closest('[data-mk]');
    if (op) {
      k = op.dataset.mk;
      m.innerHTML = pintar();
      return;
    }
    const sb = e.target.closest('[data-sentido]');
    if (sb) {
      sentido = sb.dataset.sentido;
      m.innerHTML = pintar();
      return;
    }
    const b = e.target.closest('[data-mv]');
    if (!b) return;
    const a = ACCION[k];
    let metros = a.metros ?? num(m.querySelector('#mv-n')?.value, NaN);
    if (!Number.isFinite(metros)) return toast('Escribe los metros que salieron en el 1d2 o pulsa el dado', { tipo: 'aviso' });
    const mod = num(m.querySelector('#mv-mod')?.value, k === 'caminar' ? 0 : 1);
    metros = k === 'caminar' ? metros + mod : metros * mod;
    const tipo = m.querySelector('#mv-menor')?.checked ? 'menor' : a.tipo;
    cerrarModal();
    app.ui.mover = { id: c.id, metros, accion: k, sentido: a.sentido || sentido, tipo };
    if (b.dataset.mv === 'auto') completarMovimiento(null);
    else app.render();
  });
}

/** Termina un movimiento pendiente (pos = casilla elegida, o null para mover hacia/desde el enemigo). */
export function completarMovimiento(pos) {
  const m = app.ui.mover;
  if (!m) return;
  app.ui.mover = null;
  const a = ACCION[m.accion];
  update((s) => {
    const c = porId(s, m.id);
    const antes = { ...c.pos };
    if (pos) {
      const cerca = masCercano(s, c);
      if (cerca && m.sentido) {
        const dNueva = distancia(pos, cerca.c.pos, 'cuadricula');
        if (m.sentido === 'acercar' && dNueva > cerca.d) toast('Ojo: esa casilla le aleja del enemigo más cercano', { tipo: 'aviso' });
        if (m.sentido === 'alejar' && dNueva < cerca.d) toast('Ojo: esa casilla le acerca al enemigo más cercano', { tipo: 'aviso' });
      }
      c.pos.x = pos.x;
      c.pos.y = pos.y ?? c.pos.y;
    } else moverRelativo(s, c, m.metros, m.sentido);
    consumir(s, c, a, { tipo: m.tipo || a.tipo });
    const cerca = masCercano(s, c);
    registrar(s, `${a.icono} ${c.nombre} ${a.nombre.toLowerCase()}: ${fmtPos(s, antes)} → ${fmtPos(s, c.pos)}${cerca ? ` (a ${cerca.d} m de ${cerca.c.nombre})` : ''}.`, { tipo: 'mov', quien: c.id });
  }, a.nombre);
}

/* ---------- Curación ---------- */

function selectAliados(c, { incluirseA = true } = {}) {
  const s = S();
  const lista = s.combatientes.filter((o) => !o.muerto && (incluirseA || o.id !== c.id));
  return `<select id="obj-sel">${lista.map((o) => `<option value="${o.id}" ${o.id === c.id ? 'selected' : ''}>${esc(o.nombre)} · ${o.vida}/${o.vidaMax} PV${o.caido ? ' · caído' : ''}</option>`).join('')}</select>`;
}

function modalConsumir(c) {
  const a = ACCION.consumir;
  const html = `${cabecera('Consumir', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <label>Objeto<input id="cs-obj" placeholder="Poción de vida, pergamino…" autocomplete="off"></label>
    <div class="dos-inputs">
      <label>Cura (PV o dados)<input id="cs-cura" placeholder="p. ej. 2d6+4"></label>
      <label>Sobrearmadura<input id="cs-sa" type="number" placeholder="0"></label>
    </div>
    <p class="nota">Si escribes dados, se tiran aquí y se muestra el comando en el registro.</p>
  </div>
  <footer class="m-pie"><button class="btn primario" id="cs-ok">Consumir</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#cs-ok').onclick = async () => {
    const objeto = m.querySelector('#cs-obj').value.trim() || 'un objeto';
    const curaTxt = m.querySelector('#cs-cura').value.trim();
    const sa = Math.max(0, Math.round(num(m.querySelector('#cs-sa').value)));
    let cura = 0;
    let detalle = '';
    if (curaTxt) {
      if (/d/i.test(curaTxt)) {
        const { tirarAqui } = await import('./util.js');
        try {
          const r = tirarAqui(curaTxt);
          cura = Math.round(r.total);
          detalle = ` (${r.texto})`;
        } catch (e) {
          return toast(e.message, { tipo: 'error' });
        }
      } else cura = Math.round(num(curaTxt));
    }
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      consumir(s, x, a);
      const cur = cura ? curar(s, x, cura) : 0;
      if (sa) aplicarSobrearmadura(s, x, sa);
      registrar(s, `🧪 ${x.nombre} consume ${objeto}${cur ? ` y recupera ${cur} PV${detalle}` : ''}${sa ? ` (+${sa} sobrearmadura)` : ''}.`, { tipo: 'curacion', quien: x.id });
    }, 'consumir');
  };
}

export function aplicarSobrearmadura(s, x, cantidad) {
  const cd = x.cds.sobrearmadura;
  if (cd && cd.turnos > 0) toast(`Ojo: ${x.nombre} tiene la sobrearmadura en CD (${cd.turnos} turnos)`, { tipo: 'aviso' });
  if (x.sobrearmadura > 0) toast('Solo puede tener 1 sobrearmadura: se sustituye', { tipo: 'aviso' });
  x.sobrearmadura = cantidad;
}

function modalSanar(c) {
  const a = ACCION.sanar;
  const expr = unir(dadoStat(statEfectiva(c, 'car')), dadoStat(statEfectiva(c, 'des')));
  const html = `${cabecera('Sanar con sonido', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <label>Objetivo ${selectAliados(c)}</label>
    <div class="tirada">${chipComando(expr, { destino: '#sn-t|#sn-t', etiqueta: 'Carisma + Destreza' })}<label>Total<input id="sn-t" type="number"></label></div>
    <p class="nota">Cura la mitad del resultado (se redondea .5 hacia arriba).</p>
  </div>
  <footer class="m-pie"><button class="btn primario" id="sn-ok">Sanar</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#sn-ok').onclick = () => {
    const t = num(m.querySelector('#sn-t').value, NaN);
    if (!Number.isFinite(t)) return toast('Falta la tirada', { tipo: 'aviso' });
    const objId = m.querySelector('#obj-sel').value;
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      const o = porId(s, objId);
      consumir(s, x, a);
      const cur = curar(s, o, roundHalfUp(t / 2));
      registrar(s, `♫ ${x.nombre} sana a ${o.nombre}: \`${expr}\` = ${t} → +${cur} PV.`, { tipo: 'curacion', quien: x.id });
    }, 'sanar');
  };
}

/* ---------- Desafíos ---------- */

function bloqueDesafio(c, stat, { dificultad = null, desventaja = false, ventaja = false, etiqueta = '' } = {}) {
  const cmd = comandoDesafio(statEfectiva(c, stat), { desventaja, ventaja });
  return `<div class="tirada">${chipComando(cmd, { destino: '#df-n|#df-t', etiqueta: etiqueta || `Desafío de ${STAT[stat].nombre}${dificultad ? ` (dif. ${dificultad})` : ''}` })}
    <div class="dos-inputs"><label>Dado d20<input id="df-n" type="number"></label><label>Total<input id="df-t" type="number"></label></div></div>`;
}

function leerDesafio(m) {
  const n = num(m.querySelector('#df-n').value, NaN);
  const t = num(m.querySelector('#df-t').value, NaN);
  if (!Number.isFinite(t)) return null;
  return { n: Number.isFinite(n) ? n : t, t };
}

function modalEscapar(c) {
  const a = ACCION.escapar;
  const s = S();
  const cerca = masCercano(s, c);
  const d = cerca?.d ?? 99;
  const dif = dificultadEscape(d);
  let lugar = 'exterior';
  const pintar = () => `${cabecera('Escapar', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <div class="reacciones"><button class="reac ${lugar === 'interior' ? 'on' : ''}" data-lugar="interior">🏛 Interior (INT)</button><button class="reac ${lugar === 'exterior' ? 'on' : ''}" data-lugar="exterior">🌲 Exterior (DES)</button></div>
    <p>${cerca ? `Enemigo más cercano a <b>${d} m</b>: ` : ''}${dif == null ? '<b class="mal">a 0–1 m no se puede escapar.</b>' : `necesita <b>${dif}</b> o más.`}</p>
    ${bloqueDesafio(c, lugar === 'interior' ? 'int' : 'des', { dificultad: dif })}
  </div>
  <footer class="m-pie"><button class="btn primario" id="es-ok">Resolver</button></footer>`;
  const m = abrirModal(pintar(), { clase: 'estrecho' });
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lugar]');
    if (b) {
      lugar = b.dataset.lugar;
      m.innerHTML = pintar();
      return;
    }
    if (e.target.id !== 'es-ok') return;
    const r = leerDesafio(m);
    if (!r) return toast('Falta la tirada', { tipo: 'aviso' });
    const res = dif == null ? { exito: false, texto: 'Demasiado cerca para escapar' } : resolverDesafio(r.n, r.t, dif);
    cerrarModal();
    update((st) => {
      const x = porId(st, c.id);
      consumir(st, x, a);
      if (res.exito) {
        retirarDelOrden(st, x.id);
        x.escapado = true;
        x.pos.x = x.pos.x >= 0 ? st.campo.max : st.campo.min;
      }
      registrar(st, `🏃 ${x.nombre} intenta escapar (${r.t} vs ${dif ?? '—'}): ${res.exito ? '¡escapa del combate!' : res.texto}.`, { tipo: 'accion', quien: x.id });
    }, 'escapar');
    toast(res.exito ? `${c.nombre} escapa` : res.texto, { tipo: res.exito ? 'ok' : 'aviso' });
  });
}

function modalSigilo(c) {
  const a = ACCION['entrar-sigilo'];
  const html = `${cabecera('Entrar en Sigilo', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <label>Escondite<select id="sg-dif">
      <option value="5">Sencillo · 5</option><option value="10" selected>Regular · 10</option><option value="15">Difícil · 15</option><option value="20">Legendario · 20</option>
    </select></label>
    ${bloqueDesafio(c, 'int')}
    <p class="nota">Solo si hay dónde esconderse. Al fallar, CD 2. El CD de 3 empieza al salir del sigilo.</p>
  </div>
  <footer class="m-pie"><button class="btn primario" id="sg-ok">Resolver</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#sg-ok').onclick = () => {
    const r = leerDesafio(m);
    if (!r) return toast('Falta la tirada', { tipo: 'aviso' });
    const dif = num(m.querySelector('#sg-dif').value, 10);
    const res = resolverDesafio(r.n, r.t, dif);
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      gastarAccion(s, x, 'regular');
      if (res.exito) aplicarEstado(s, x, 'sigilo', { extra: { tirada: r.t, turnos: 0 }, nota: `Tirada de sigilo: ${r.t}` });
      else ponerCd(s, x, a.k, a.cdFallo, a.nombre);
      registrar(s, `👁 ${x.nombre} intenta ocultarse (${r.t} vs ${dif}): ${res.exito ? 'entra en sigilo' : res.texto}.`, { tipo: 'accion', quien: x.id });
    }, 'sigilo');
  };
}

function modalDetectar(c) {
  const a = ACCION['detectar-sigilo'];
  const s = S();
  const ocultos = s.combatientes.filter((o) => o.id !== c.id && tieneEstado(o, 'sigilo'));
  if (!ocultos.length) return toast('Nadie está en sigilo ahora mismo', { tipo: 'aviso' });
  const html = `${cabecera('Detectar Sigilo', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <label>¿A quién busca?<select id="dt-obj">${ocultos.map((o) => {
      const e = o.estados.find((x) => x.key === 'sigilo');
      return `<option value="${o.id}">${esc(o.nombre)} · tirada ${e?.extra?.tirada ?? '?'} · +${e?.extra?.turnos ?? 0} por turnos</option>`;
    }).join('')}</select></label>
    ${bloqueDesafio(c, 'int')}
  </div>
  <footer class="m-pie"><button class="btn primario" id="dt-ok">Resolver</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#dt-ok').onclick = () => {
    const r = leerDesafio(m);
    if (!r) return toast('Falta la tirada', { tipo: 'aviso' });
    const oid = m.querySelector('#dt-obj').value;
    cerrarModal();
    update((st) => {
      const x = porId(st, c.id);
      const o = porId(st, oid);
      const e = o.estados.find((y) => y.key === 'sigilo');
      const meta = (e?.extra?.tirada ?? 0) + 0;
      const total = r.t + (e?.extra?.turnos ?? 0);
      consumir(st, x, a);
      const ok = total > meta;
      if (ok) {
        quitarEstado(o, 'sigilo');
        ponerCd(st, o, 'entrar-sigilo', 3, 'Entrar en Sigilo');
      }
      registrar(st, `🔍 ${x.nombre} busca a ${o.nombre} (${total} vs ${meta}): ${ok ? '¡lo descubre!' : 'no lo encuentra'}.`, { tipo: 'accion', quien: x.id });
    }, 'detectar sigilo');
  };
}

function modalArrojar(c) {
  const a = ACCION.arrojar;
  const html = `${cabecera('Arrojar', c.nombre)}
  <div class="m-cuerpo">${infoAccion(a)}
    <label>Stat del objeto<select id="ar-stat">${STATS.map((x) => `<option value="${x.k}" ${x.k === 'des' ? 'selected' : ''}>${x.nombre}</option>`).join('')}</select></label>
    ${bloqueDesafio(c, 'des', { etiqueta: 'Desafío (distancia recorrida)' })}
    <p class="nota">1 → no viaja · 2–9 → 2 m · 10–15 → 3 m · 16–20 → 4 m. Recogerlo cuesta una Acción Regular en CaC.</p>
  </div>
  <footer class="m-pie"><button class="btn sutil" id="ar-atk">Resolver y atacar</button><button class="btn primario" id="ar-ok">Resolver</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  const resolver = (atacar) => {
    const r = leerDesafio(m);
    if (!r) return toast('Falta la tirada', { tipo: 'aviso' });
    const metros = metrosArrojar(r.n === 1 ? 1 : r.t);
    const stat = m.querySelector('#ar-stat').value;
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      if (!atacar) consumir(s, x, a);
      registrar(s, `🪃 ${x.nombre} arroja un objeto: ${r.t} → ${metros ? `alcanza ${metros} m` : 'no viaja'}.`, { tipo: 'accion', quien: x.id });
    }, 'arrojar');
    if (atacar && metros) abrirAtaque({ atacanteId: c.id, accion: 'atacar', statFijo: stat });
  };
  m.querySelector('#ar-ok').onclick = () => resolver(false);
  m.querySelector('#ar-atk').onclick = () => resolver(true);
}

function modalLarga(c) {
  const s = S();
  const lejos = enemigosDe(s, c).filter((o) => distancia(c.pos, o.pos, s.modoDistancia) >= 5);
  if (!lejos.length) return toast('No hay enemigos a 5 m o más', { tipo: 'aviso' });
  const html = `${cabecera('Apuntar a larga distancia', c.nombre)}
  <div class="m-cuerpo">${infoAccion(ACCION['larga-distancia'])}
    <label>Objetivo<select id="lg-obj">${lejos.map((o) => `<option value="${o.id}">${esc(o.nombre)} · ${distancia(c.pos, o.pos, s.modoDistancia)} m → dif. ${15 + distancia(c.pos, o.pos, s.modoDistancia) - 5}</option>`).join('')}</select></label>
    ${bloqueDesafio(c, 'des', { desventaja: true, etiqueta: 'Desafío de Destreza con Desventaja' })}
  </div>
  <footer class="m-pie"><button class="btn primario" id="lg-ok">Resolver</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#lg-ok').onclick = () => {
    const r = leerDesafio(m);
    if (!r) return toast('Falta la tirada', { tipo: 'aviso' });
    const oid = m.querySelector('#lg-obj').value;
    const o = porId(S(), oid);
    const dif = 15 + distancia(c.pos, o.pos, S().modoDistancia) - 5;
    const res = resolverDesafio(r.n, r.t, dif);
    cerrarModal();
    update((st) => {
      const x = porId(st, c.id);
      gastarAccion(st, x, 'menor');
      registrar(st, `🎯 ${x.nombre} apunta a ${o.nombre} (${r.t} vs ${dif}): ${res.exito ? 'tiene tiro' : 'no puede atacar'}.`, { tipo: 'accion', quien: x.id });
    }, 'larga distancia');
    if (res.exito) abrirAtaque({ atacanteId: c.id, accion: 'atacar', objetivoId: oid, statFijo: 'des' });
    else toast(res.texto, { tipo: 'aviso' });
  };
}

function modalAtrapar(c) {
  const s = S();
  const caidos = s.combatientes.filter((o) => o.id !== c.id && o.caido && distancia(c.pos, o.pos, s.modoDistancia) <= 1);
  if (!caidos.length) return toast('Solo se puede atrapar a un rival caído en CaC', { tipo: 'aviso' });
  const a = ACCION.atrapar;
  const html = `${cabecera('Atrapar', c.nombre)}<div class="m-cuerpo">${infoAccion(a)}<label>¿A quién?<select id="at-obj">${caidos.map((o) => `<option value="${o.id}">${esc(o.nombre)}</option>`).join('')}</select></label></div>
  <footer class="m-pie"><button class="btn primario" id="at-ok">Atrapar</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#at-ok').onclick = () => {
    const oid = m.querySelector('#at-obj').value;
    cerrarModal();
    update((st) => {
      const x = porId(st, c.id);
      const o = porId(st, oid);
      consumir(st, x, a);
      aplicarEstado(st, x, 'raptando', { nota: `Lleva a ${o.nombre}` });
      registrar(st, `⛓ ${x.nombre} atrapa a ${o.nombre}.`, { tipo: 'accion', quien: x.id });
    }, 'atrapar');
  };
}

function modalReaccion(c, a) {
  const html = `${cabecera(a.nombre, c.nombre)}<div class="m-cuerpo">${infoAccion(a)}
    <p>Las acciones defensivas se resuelven dentro del ataque que las provoca: elige «Esquivar» o «Sin defensa» en el objetivo. Aquí puedes marcarla como usada a mano.</p>
    ${a.k === 'proteger' ? bloqueDesafio(c, 'con', { dificultad: 11, etiqueta: 'Desafío de Constitución (> 10)' }) : ''}
  </div><footer class="m-pie"><button class="btn primario" id="rc-ok">Marcar como usada</button></footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#rc-ok').onclick = () => {
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      consumir(s, x, a);
      registrar(s, `${a.icono} ${x.nombre} usa ${a.nombre}.`, { tipo: 'accion', quien: x.id });
    }, a.nombre);
  };
}

/* ---------- Habilidades ---------- */

export function usarHabilidad(c, h) {
  const t = TIPOS_ACCION[h.accion] || TIPOS_ACCION.regular;
  const cd = c.cds[`hab:${h.id}`];
  const html = `${cabecera(h.nombre, `${c.nombre}${h.origen ? ` · ${h.origen}` : ''}`)}
  <div class="m-cuerpo">
    <p class="info-accion"><span class="tag" style="--c:${t.color}">${t.nombre}</span>${h.cd ? `<span class="tag">CD ${h.cd === 'combate' ? '1 vez por combate' : `${h.cd} turnos`}</span>` : ''}${h.dado ? `<span class="tag">+${esc(h.dado)}</span>` : ''}${cd ? `<span class="tag mal">En CD: ${cd.turnos === 'combate' ? 'usada' : cd.turnos}</span>` : ''}</p>
    <div class="texto-hab">${esc(h.texto || 'Sin descripción.').replace(/\n/g, '<br>')}</div>
    ${h.dado ? `<div class="tirada">${chipComando(h.dado, { etiqueta: 'Dado de la habilidad' })}</div>` : ''}
    <label>Aplicar un estado (opcional)<select id="hb-est"><option value="">—</option>${Object.entries(ESTADOS).map(([k, e]) => `<option value="${k}">${e.icono} ${e.nombre}</option>`).join('')}</select></label>
    <div class="dos-inputs"><label>A<select id="hb-obj">${S().combatientes.map((o) => `<option value="${o.id}" ${o.id === c.id ? 'selected' : ''}>${esc(o.nombre)}</option>`).join('')}</select></label><label>Turnos<input id="hb-t" type="number" placeholder="por defecto"></label></div>
  </div>
  <footer class="m-pie">
    ${h.ataque || h.dado ? '<button class="btn sutil" id="hb-atk">⚔ Atacar con ella</button>' : ''}
    <button class="btn primario" id="hb-ok">Usar (gasta acción y CD)</button>
  </footer>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#hb-atk')?.addEventListener('click', () => {
    cerrarModal();
    abrirAtaque({ atacanteId: c.id, habilidad: h });
  });
  m.querySelector('#hb-ok').onclick = () => {
    const est = m.querySelector('#hb-est').value;
    const oid = m.querySelector('#hb-obj').value;
    const tt = m.querySelector('#hb-t').value;
    cerrarModal();
    update((s) => {
      const x = porId(s, c.id);
      if (h.accion && h.accion !== 'pasiva') gastarAccion(s, x, h.accion);
      if (h.cd) ponerCd(s, x, `hab:${h.id}`, h.cd, h.nombre);
      if (est) aplicarEstado(s, porId(s, oid), est, { turnos: tt === '' ? undefined : num(tt), nombre: est === 'personalizado' || est === 'bonificacion' ? h.nombre : undefined, origen: x.id });
      registrar(s, `✦ ${x.nombre} usa ${h.nombre}${est ? ` → ${ESTADOS[est].nombre} a ${porId(s, oid).nombre}` : ''}.`, { tipo: 'accion', quien: x.id });
    }, h.nombre);
  };
}

/* ---------- Estados manuales ---------- */

export function modalEstado(c) {
  const html = `${cabecera('Añadir estado', c.nombre)}
  <div class="m-cuerpo">
    <div class="rejilla-estados">${Object.entries(ESTADOS)
      .map(([k, e]) => `<button class="estado-b" data-est="${k}" style="--c:${e.color}" title="${esc(e.desc)}"><span>${e.icono}</span>${esc(e.nombre)}${e.turnos ? `<small>${e.turnos} t</small>` : ''}</button>`)
      .join('')}</div>
    <div id="est-opts" class="est-opts" hidden>
      <div class="dos-inputs"><label>Nombre<input id="es-nom"></label><label>Turnos (vacío = hasta quitarlo)<input id="es-t" type="number"></label></div>
      <div class="dos-inputs"><label>Stat<select id="es-stat"><option value="">—</option><option value="todas">Todas</option>${STATS.map((x) => `<option value="${x.k}">${x.nombre}</option>`).join('')}</select></label><label>Modificador (+5 o −25%)<input id="es-mod" placeholder="+5 / -25%"></label></div>
      <label>Nota<input id="es-nota"></label>
      <button class="btn primario" id="es-ok">Aplicar</button>
    </div>
  </div>`;
  const m = abrirModal(html);
  let key = null;
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-est]');
    if (b) {
      key = b.dataset.est;
      const def = ESTADOS[key];
      m.querySelectorAll('[data-est]').forEach((x) => x.classList.toggle('on', x === b));
      m.querySelector('#est-opts').hidden = false;
      m.querySelector('#es-nom').value = def.nombre;
      m.querySelector('#es-t').value = def.turnos ?? '';
      m.querySelector('#es-nota').value = def.desc;
      m.querySelector('#es-stat').value = key === 'corrupto' ? 'todas' : '';
      m.querySelector('#es-mod').value = key === 'corrupto' || key === 'debilitado' ? '-25%' : '';
      return;
    }
    if (e.target.id === 'es-ok' && key) {
      const nombre = m.querySelector('#es-nom').value.trim();
      const tt = m.querySelector('#es-t').value;
      const stat = m.querySelector('#es-stat').value;
      const mod = m.querySelector('#es-mod').value.trim();
      const nota = m.querySelector('#es-nota').value.trim();
      const opts = { nombre, turnos: tt === '' ? null : num(tt), nota, forzar: true };
      if (stat && mod) {
        if (mod.endsWith('%')) opts.statPct = { [stat]: num(mod.replace('%', '')) };
        else if (stat !== 'todas') opts.statPlano = { [stat]: num(mod) };
        else opts.statPlano = Object.fromEntries(STATS.map((x) => [x.k, num(mod)]));
      }
      cerrarModal();
      update((s) => {
        const x = porId(s, c.id);
        aplicarEstado(s, x, key, opts);
        registrar(s, `${ESTADOS[key].icono} ${x.nombre}: ${nombre}${opts.turnos ? ` (${opts.turnos} turnos)` : ''}.`, { tipo: 'estado', quien: x.id });
      }, 'añadir estado');
    }
  });
}

/* ---------- Daño y curación rápidos ---------- */

on('rapido', (el) => {
  const id = el.dataset.id;
  const v = Math.round(el.cantidad ?? num(document.getElementById(`rp-${id}`)?.value, 0));
  if (!v) return toast('Escribe una cantidad', { tipo: 'aviso' });
  const modo = el.dataset.modo;
  update((s) => {
    const c = porId(s, id);
    if (modo === 'dano') {
      const r = danar(s, c, v);
      registrar(s, `🩸 ${c.nombre} recibe ${v} de daño directo${r.sa ? ' (a la sobrearmadura)' : ''}.`, { tipo: 'dano', quien: c.id });
    } else if (modo === 'curar') {
      const r = curar(s, c, v);
      registrar(s, `✚ ${c.nombre} recupera ${r} PV.`, { tipo: 'curacion', quien: c.id });
    } else if (modo === 'sa') {
      aplicarSobrearmadura(s, c, v);
      registrar(s, `🛡 ${c.nombre} obtiene ${v} de sobrearmadura.`, { tipo: 'estado', quien: c.id });
    }
  }, modo === 'dano' ? 'daño' : modo === 'curar' ? 'curación' : 'sobrearmadura');
});

on('quitar-sa', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    c.sobrearmadura = 0;
    gastarAccion(s, c, 'menor');
    ponerCd(s, c, 'sobrearmadura', 3, 'Nueva sobrearmadura');
    registrar(s, `🛡 ${c.nombre} se quita la sobrearmadura (Acción Menor, CD 3).`, { tipo: 'estado', quien: c.id });
  }, 'quitar sobrearmadura'),
);

on('accion', (el) => usarAccion(el.dataset.k, el.dataset.id));
on('habilidad', (el) => {
  const c = porId(S(), el.dataset.id);
  const h = c?.habilidades.find((x) => x.id === el.dataset.h);
  if (h) usarHabilidad(c, h);
});
on('add-estado', (el) => modalEstado(porId(S(), el.dataset.id)));
on('quitar-estado', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    const e = c.estados.find((x) => x.id === el.dataset.e);
    quitarEstado(c, el.dataset.e);
    if (e?.key === 'sigilo') ponerCd(s, c, 'entrar-sigilo', 3, 'Entrar en Sigilo');
    registrar(s, `✕ ${c.nombre} ya no tiene ${e?.nombre}.`, { tipo: 'estado', quien: c.id });
  }, 'quitar estado'),
);
on('ajustar-estado', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    const e = c.estados.find((x) => x.id === el.dataset.e);
    if (e && e.turnos != null) e.turnos = Math.max(1, e.turnos + Number(el.dataset.d));
  }, 'ajustar estado'),
);
on('ajustar-cd', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    const v = c.cds[el.dataset.k];
    if (!v) return;
    if (v.turnos === 'combate' || v.turnos + Number(el.dataset.d) <= 0) delete c.cds[el.dataset.k];
    else v.turnos += Number(el.dataset.d);
  }, 'ajustar CD'),
);
on('toggle-eco', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    c.turno[el.dataset.k] = !c.turno[el.dataset.k];
  }, 'economía de acciones'),
);
on('caido-estabilizar', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    c.caido = null;
    c.vida = Math.max(1, c.vida);
    registrar(s, `✚ ${c.nombre} se estabiliza (decisión del DM).`, { tipo: 'curacion', quien: c.id });
  }, 'estabilizar'),
);
on('revivir', (el) =>
  update((s) => {
    const c = porId(s, el.dataset.id);
    c.muerto = false;
    c.caido = null;
    c.vida = Math.max(1, c.vida);
    if (s.iniciado && !s.orden.includes(c.id)) s.orden.push(c.id);
    registrar(s, `✚ ${c.nombre} vuelve al combate (decisión del DM).`, { tipo: 'curacion', quien: c.id });
  }, 'revivir'),
);
on('dificultades', () => {
  abrirModal(`${cabecera('Dificultades de desafío')}<div class="m-cuerpo"><ul class="lista-ref">${DIFICULTADES.map((d) => `<li><b>${d.nombre}</b><span>${d.n === 1 ? 'cualquier cosa menos 1' : `${d.min}+`}</span></li>`).join('')}</ul><p class="nota">1 natural: fallo crítico. 20 natural: éxito crítico. Ventaja (2d20k1) y Desventaja (2d20kl1) no se acumulan.</p></div>`, { clase: 'estrecho' });
});
