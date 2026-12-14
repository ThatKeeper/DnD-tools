/**
 * Reglas de combate de Arkenadia (sistemas_pj.md) traducidas a datos y funciones puras.
 * Nada de aquí toca el DOM ni el estado: se puede probar con node --test.
 */
import { roundHalfUp, dadoStat, unir } from './dice.js';

/* ---------- Estadísticas ---------- */

export const STATS = [
  { k: 'fue', nombre: 'Fuerza', abbr: 'FUE', color: '#e0795f' },
  { k: 'con', nombre: 'Constitución', abbr: 'CON', color: '#d8bb8c' },
  { k: 'int', nombre: 'Inteligencia', abbr: 'INT', color: '#7fb3d5' },
  { k: 'arc', nombre: 'Arcano', abbr: 'ARC', color: '#b48ce0' },
  { k: 'car', nombre: 'Carisma', abbr: 'CAR', color: '#e3a6c8' },
  { k: 'des', nombre: 'Destreza', abbr: 'DES', color: '#8fcf8f' },
];
export const STAT = Object.fromEntries(STATS.map((s) => [s.k, s]));
export const STATS_ATAQUE = ['fue', 'int', 'arc', 'car', 'des'];
export const VIDA_POR_CON = 5;

export const vidaMaxBase = (con) => Math.max(1, Math.round(con) * VIDA_POR_CON);

/** Modificador de desafío: +1 por cada 10 puntos de la stat. */
export const modDesafio = (valor) => Math.floor(Math.max(0, valor) / 10);

/** Un ataque es crítico si el dado de la stat (sin bonos) supera 3/4 de su máximo. */
export const critDesde = (valorStat) => Math.floor(valorStat * 0.75) + 1;
export const esCritico = (natural, valorStat) => valorStat > 1 && natural >= critDesde(valorStat);

/* ---------- Distancias ---------- */

export const ZONAS = {
  cac: { nombre: 'Cuerpo a cuerpo', corto: 'CaC', color: '#e06666', rango: '0–1 m' },
  magia: { nombre: 'Rango de magia', corto: 'Magia', color: '#b48ce0', rango: '0–2 m' },
  distancia: { nombre: 'Distancia', corto: 'Dist.', color: '#8fcf8f', rango: '1–4 m' },
  larga: { nombre: 'Larga distancia', corto: 'Larga', color: '#6fa8dc', rango: '5+ m' },
};

/** Distancia en metros entre dos posiciones. En la línea solo cuenta la x. */
export function distancia(a, b, modo = 'linea') {
  const dx = Math.abs((a?.x ?? 0) - (b?.x ?? 0));
  if (modo === 'linea') return dx;
  const dy = Math.abs((a?.y ?? 0) - (b?.y ?? 0));
  return Math.max(dx, dy);
}

/** Zona principal de una distancia (para colorear el campo). */
export function zonaDe(d) {
  if (d <= 1) return 'cac';
  if (d === 2) return 'magia';
  if (d <= 4) return 'distancia';
  return 'larga';
}

/**
 * ¿Puede atacar con esa stat a esa distancia?
 * Devuelve { ok, zona, aviso?, desafio? } — desafio describe la tirada de larga distancia.
 */
export function rangoAtaque(stat, d, { alcanceMagia = 2, tipoDano = null } = {}) {
  let r;
  if (stat === 'des') {
    if (d < 1) r = { ok: false, zona: 'cac', aviso: 'Con el enemigo en CaC no se pueden usar armas a distancia.' };
    else if (d <= 4) r = { ok: true, zona: 'distancia' };
    else
      r = {
        ok: true,
        zona: 'larga',
        aviso: `Larga distancia: gasta la Acción Menor y exige Desafío de Destreza ${15 + (d - 5)} con Desventaja.`,
        desafio: { stat: 'des', dificultad: 15 + (d - 5), desventaja: true },
      };
  } else if (stat === 'arc' || stat === 'car') {
    r = d <= alcanceMagia ? { ok: true, zona: 'magia' } : { ok: false, zona: zonaDe(d), aviso: `Fuera del rango de magia (${alcanceMagia} m).` };
  } else {
    r = d <= 1 ? { ok: true, zona: 'cac' } : { ok: false, zona: zonaDe(d), aviso: 'Fuera del rango cuerpo a cuerpo (0–1 m).' };
  }
  if (tipoDano === 'perforante' && d < 2) r = { ...r, avisoTipo: 'El daño Perforante exige estar al menos a 2 m.' };
  return r;
}

/* ---------- Desafíos ---------- */

export const DIFICULTADES = [
  { n: 1, nombre: 'Trivial', min: 2 },
  { n: 2, nombre: 'Fácil', min: 5 },
  { n: 3, nombre: 'Normal', min: 10 },
  { n: 4, nombre: 'Difícil', min: 15 },
  { n: 5, nombre: 'Legendaria', min: 20 },
];

/** Comando de desafío: 1d20 + mod (o 2d20k1 / 2d20kl1 con ventaja / desventaja). */
export function comandoDesafio(valorStat, { ventaja = false, desventaja = false, extra = '' } = {}) {
  const base = ventaja && !desventaja ? '2d20k1' : desventaja && !ventaja ? '2d20kl1' : '1d20';
  const mod = modDesafio(valorStat);
  return unir(base, mod ? `+${mod}` : '', extra);
}

/** Resultado de un desafío teniendo en cuenta el 1 y el 20 naturales. */
export function resolverDesafio(natural, total, dificultad) {
  if (natural === 1) return { exito: false, critico: 'fallo', texto: 'Fallo crítico (1 natural)' };
  if (natural === 20) return { exito: true, critico: 'exito', texto: 'Éxito crítico (20 natural)' };
  const exito = total >= dificultad;
  return { exito, texto: exito ? `Éxito (${total} ≥ ${dificultad})` : `Fallo (${total} < ${dificultad})` };
}

/** Escapar: dificultad según los metros al enemigo más cercano. */
export function dificultadEscape(d) {
  if (d <= 1) return null;
  if (d === 2) return 20;
  if (d === 3) return 15;
  return 10;
}

/** Arrojar: metros que recorre el objeto según el desafío. */
export function metrosArrojar(natural) {
  if (natural <= 1) return 0;
  if (natural <= 9) return 2;
  if (natural <= 15) return 3;
  return 4;
}

/** Esquive (dificultad base 15). Devuelve el % del daño (como sacrificio) que se recibe. */
export function tablaEsquive(resultado) {
  if (resultado <= 1) return { pct: 150, texto: 'Esquive desastroso: recibe el golpe como Sacrificio +50%.' };
  if (resultado <= 5) return { pct: 75, texto: 'Esquive fallido: recibe el 75% como Sacrificio.' };
  if (resultado <= 10) return { pct: 50, texto: 'Amortigua: recibe el 50% como Sacrificio.' };
  if (resultado <= 14) return { pct: 25, texto: 'Casi lo esquiva: recibe el 25% como Sacrificio.' };
  return { pct: 0, texto: 'Esquiva el ataque por completo.' };
}

/* ---------- Tipos de daño ---------- */

export const TIPOS_DANO = {
  normal: { nombre: 'Normal', color: '#cdbfa6', icono: '⚔', desc: 'Ataque − Defensa = Daño.' },
  cortante: { nombre: 'Cortante', color: '#e6e6e6', icono: '🗡', desc: 'Crítico: +50% en lugar de +25%.' },
  carnifice: { nombre: 'Carnífice', color: '#ff7b3a', icono: '🔥', desc: 'Puede atacar a 2 objetivos con el mismo dado.' },
  toxico: { nombre: 'Tóxico', color: '#8bd34a', icono: '☠', desc: 'Al impactar: −5% de la vida máxima durante 3 turnos. 1 vez cada 5 turnos.' },
  electrico: { nombre: 'Eléctrico', color: '#f5d63d', icono: '⚡', desc: 'Crítico: paraliza (no ataca su siguiente turno). 1 vez cada 4 turnos.' },
  gelido: { nombre: 'Gélido', color: '#8fd8f5', icono: '❄', desc: 'Crítico: inmoviliza (sin Acción Menor su siguiente turno). 1 vez cada 3 turnos.' },
  anomalo: { nombre: 'Anómalo', color: '#d58cff', icono: '✶', desc: 'Daño ×2 contra Bestiario o Maldición.' },
  debilitante: { nombre: 'Debilitante', color: '#c9a36b', icono: '↘', desc: 'Al impactar: −25% a la stat del arma durante 2 turnos.' },
  contundente: { nombre: 'Contundente', color: '#b0896b', icono: '🔨', desc: 'Ignora 25% de la defensa. +25% a sobrearmadura. Crítico: pierde Acción Menor (1 vez / 3 turnos).' },
  perforante: { nombre: 'Perforante', color: '#9fb4c8', icono: '➶', desc: 'Ignora 25% de la defensa. Exige ≥2 m. Crítico: pierde Acción Regular (1 vez / 5 turnos).' },
  sismico: { nombre: 'Sísmico', color: '#a0805a', icono: '⛰', desc: 'Afecta a todos los enemigos a <3 m. Sin Alejar ni Sigilo 3 turnos. 1 vez cada 5 turnos.' },
  psiquico: { nombre: 'Psíquico', color: '#ff8fc8', icono: '🧠', desc: 'Ignora bonos fijos de defensa. Crítico: Desorientación 2 turnos (1 vez / 5 turnos tras el efecto).' },
  sagrado: { nombre: 'Sagrado', color: '#ffe9a8', icono: '☀', desc: 'Contra Bestiario/Maldición: solo defiende el dado de Constitución.' },
  corrupto: { nombre: 'Corrupto', color: '#7a4a8c', icono: '⛧', desc: 'Al impactar: −25% a todas las stats 2 turnos. 1 vez cada 6 turnos.' },
  verdadero: { nombre: 'Verdadero', color: '#ffffff', icono: '◆', desc: 'Ignora la defensa y reducciones. Sin crítico ni multiplicadores.' },
  temporal: { nombre: 'Temporal', color: '#7fe0d0', icono: '⌛', desc: 'Al impactar: actúa último la siguiente ronda. Crítico: sin habilidades defensivas.' },
  sangrado: { nombre: 'Sangrado', color: '#d23c3c', icono: '🩸', desc: 'Al impactar: −5% vida máx. 2 turnos y −25% a su defensa. 1 vez cada 5 turnos.' },
  radiante: { nombre: 'Radiante', color: '#fff3a0', icono: '✺', desc: 'Al impactar: Ceguera 2 turnos (1d10 tras atacar; con 1 falla). 1 vez cada 6 turnos.' },
  acido: { nombre: 'Ácido', color: '#b6e35a', icono: '⚗', desc: 'La mitad del daño no se puede curar hasta la siguiente ronda.' },
};
export const TIPOS_DANO_LISTA = Object.entries(TIPOS_DANO).map(([k, v]) => ({ k, ...v }));
export const MAX_TIPOS_DANO = 2;

/* ---------- Estados ---------- */

/**
 * Catálogo de estados. bloquea: acciones o tipos de acción que impide.
 * sobrearmadura: true si afecta aunque el objetivo tenga sobrearmadura.
 */
export const ESTADOS = {
  envenenado: { nombre: 'Envenenado', icono: '☠', color: '#8bd34a', turnos: 3, tick: 5, sobrearmadura: true, desc: 'Pierde 5% de su vida máxima al inicio de cada turno.' },
  sangrado: { nombre: 'Sangrando', icono: '🩸', color: '#d23c3c', turnos: 2, tick: 5, defensaPct: -25, sobrearmadura: true, desc: 'Pierde 5% de su vida máxima por turno y defiende con −25%.' },
  paralizado: { nombre: 'Paralizado', icono: '⚡', color: '#f5d63d', turnos: 1, bloquea: ['ataque'], sobrearmadura: true, desc: 'No puede atacar.' },
  inmovilizado: { nombre: 'Inmovilizado', icono: '❄', color: '#8fd8f5', turnos: 1, bloquea: ['menor'], sobrearmadura: true, desc: 'No puede usar la Acción Menor.' },
  aturdido: { nombre: 'Aturdido', icono: '💫', color: '#e0b060', turnos: 1, bloquea: ['ataque'], sobrearmadura: true, desc: 'No puede atacar.' },
  sinMenor: { nombre: 'Sin acción menor', icono: '⊘', color: '#b0896b', turnos: 1, bloquea: ['menor'], sobrearmadura: true, desc: 'Pierde su Acción Menor.' },
  sinRegular: { nombre: 'Sin acción regular', icono: '⊗', color: '#9fb4c8', turnos: 1, bloquea: ['regular'], sobrearmadura: true, desc: 'Pierde su Acción Regular.' },
  sismo: { nombre: 'Terreno roto', icono: '⛰', color: '#a0805a', turnos: 3, bloquea: ['alejar', 'entrar-sigilo'], sobrearmadura: true, desc: 'No puede Alejar ni Entrar en Sigilo.' },
  desorientado: { nombre: 'Desorientado', icono: '🌀', color: '#ff8fc8', turnos: 2, bloquea: ['alejar', 'consumir', 'escapar', 'atrapar', 'entrar-sigilo', 'detectar-sigilo'], sobrearmadura: true, desc: 'No puede Alejarse, Consumir, Escapar, Atrapar ni usar Sigilo.' },
  corrupto: { nombre: 'Corrompido', icono: '⛧', color: '#9a5ab0', turnos: 2, statPct: { todas: -25 }, desc: '−25% a todas sus stats.' },
  debilitado: { nombre: 'Debilitado', icono: '↘', color: '#c9a36b', turnos: 2, statPct: {}, desc: '−25% a una stat.' },
  temporal: { nombre: 'Desfasado', icono: '⌛', color: '#7fe0d0', turnos: 1, desc: 'Actúa al final del orden en la siguiente ronda.' },
  ceguera: { nombre: 'Cegado', icono: '✺', color: '#fff3a0', turnos: 2, desc: 'Tras atacar tira 1d10: con 1 el ataque falla (salvo en área).' },
  expuesto: { nombre: 'Expuesto', icono: '◎', color: '#ffd27a', turnos: 2, desc: 'El próximo ataque que reciba cuenta como Sacrificio.' },
  sinDefensa: { nombre: 'Sin defensa', icono: '💢', color: '#e06666', turnos: null, sobrearmadura: true, desc: 'No defiende el próximo ataque (usó Ataque de Sacrificio).' },
  defensaAbsoluta: { nombre: 'Defensa absoluta', icono: '🛡', color: '#d8bb8c', turnos: null, sobrearmadura: true, desc: 'Suma su dado de Fuerza a la próxima defensa.' },
  sigilo: { nombre: 'En sigilo', icono: '👁', color: '#6c7a89', turnos: null, sobrearmadura: true, desc: 'Su próximo ataque cuenta como Sacrificio. Se descubre con Detectar Sigilo.' },
  ruptura: { nombre: 'Ruptura', icono: '⛓', color: '#cdbfa6', turnos: null, defensaPct: -50, sobrearmadura: true, desc: 'Su próxima defensa cuenta con la mitad.' },
  pierdeTurno: { nombre: 'Pierde el turno', icono: '⏭', color: '#e06666', turnos: 1, bloquea: ['turno'], sobrearmadura: true, desc: 'Pierde su próximo turno (fallo crítico).' },
  raptando: { nombre: 'Lleva a alguien', icono: '⛓', color: '#c9b27c', turnos: null, bloquea: ['ataque'], sobrearmadura: true, desc: 'No puede atacar, solo defender. Un crítico le hace soltarlo.' },
  bonificacion: { nombre: 'Bonificación', icono: '⬆', color: '#8fcf8f', turnos: 3, sobrearmadura: true, desc: 'Bono temporal a una stat.' },
  personalizado: { nombre: 'Estado', icono: '✎', color: '#c9b27c', turnos: 2, sobrearmadura: true, desc: '' },
};

/** Efectos que deja cada tipo de daño al impactar. cd = turnos del atacante antes de poder repetirlo. */
export function efectosDeTipo(tipo, { critico = false, impacta = true, dano = 0, stat = null } = {}) {
  if (!impacta) return [];
  const e = [];
  switch (tipo) {
    case 'toxico':
      e.push({ estado: 'envenenado', cd: 5 });
      break;
    case 'sangrado':
      e.push({ estado: 'sangrado', cd: 5 });
      break;
    case 'electrico':
      if (critico) e.push({ estado: 'paralizado', cd: 4 });
      break;
    case 'gelido':
      if (critico) e.push({ estado: 'inmovilizado', cd: 3 });
      break;
    case 'contundente':
      if (critico) e.push({ estado: 'sinMenor', cd: 3 });
      break;
    case 'perforante':
      if (critico) e.push({ estado: 'sinRegular', cd: 5 });
      break;
    case 'sismico':
      e.push({ estado: 'sismo', cd: 5 });
      break;
    case 'psiquico':
      if (critico) e.push({ estado: 'desorientado', cd: 7 });
      break;
    case 'corrupto':
      e.push({ estado: 'corrupto', cd: 6 });
      break;
    case 'debilitante':
      e.push({ estado: 'debilitado', stat: stat || 'fue' });
      break;
    case 'temporal':
      e.push({ estado: 'temporal' });
      if (critico) e.push({ nota: 'Crítico temporal: no puede usar habilidades ni magias defensivas al recibir el ataque.' });
      break;
    case 'radiante':
      e.push({ estado: 'ceguera', cd: 6 });
      if (critico) e.push({ estado: 'expuesto' });
      break;
    case 'acido':
      if (dano > 0) e.push({ noCurable: roundHalfUp(dano / 2) });
      break;
  }
  return e.map((x) => ({ ...x, tipo }));
}

/* ---------- Resolución de un ataque ---------- */

/**
 * Calcula el daño de un ataque según las reglas.
 * atk: { stat, valorStat, natural, bonos, tipo, modo: 'normal'|'sacrificio'|'sigilo', area }
 * def: { valorCon, natural, bonosDados, bonosFijos, extraAbsoluta, reaccion: 'defender'|'esquivar'|'nada',
 *        esquive, sobrearmadura, bestiaOMaldito, defensaPct, reduccion, expuesto }
 */
export function resolverAtaque(atk, def) {
  const pasos = [];
  const out = { pasos, impacta: false, dano: 0, danoVida: 0, danoSobrearmadura: 0, critico: false, efectos: [], avisos: [] };
  const tipo = atk.tipo || 'normal';
  const verdadero = tipo === 'verdadero';
  const ataque = (atk.natural || 0) + (atk.bonos || 0);
  out.ataque = ataque;
  pasos.push({ label: `Ataque (${STAT[atk.stat]?.abbr ?? '?'})`, valor: `${atk.natural} + ${atk.bonos || 0} = ${ataque}` });

  if (atk.natural === 1 && atk.valorStat > 1) {
    out.falloCritico = true;
    pasos.push({ label: 'Fallo crítico', valor: 'El dado natural es 1: no impacta y pierde su próximo turno' });
    if (atk.stat === 'arc') out.avisos.push('La magia no se lanza y gasta la carga.');
    return out;
  }
  out.critico = !verdadero && esCritico(atk.natural, atk.valorStat);
  if (out.critico) pasos.push({ label: 'Crítico', valor: `${atk.natural} ≥ ${critDesde(atk.valorStat)} (3/4 de ${atk.valorStat})` });

  const sacrificioAtk = atk.modo === 'sacrificio' || atk.modo === 'sigilo';
  let base = 0;
  let comoSacrificio = false;
  const sa = def.sobrearmadura || 0;

  if (verdadero) {
    base = ataque;
    pasos.push({ label: 'Daño verdadero', valor: 'Ignora la defensa' });
  } else if (sa > 0) {
    base = ataque;
    comoSacrificio = true;
    pasos.push({ label: 'Sobrearmadura', valor: 'No se puede defender: el ataque va entero a la sobrearmadura' });
  } else if (def.reaccion === 'nada' || def.sinDefensa || def.expuesto) {
    base = ataque;
    comoSacrificio = true;
    pasos.push({ label: 'Sin defensa', valor: def.expuesto ? 'Expuesto: cuenta como Sacrificio' : 'Recibe el golpe como Sacrificio' });
  } else if (def.reaccion === 'esquivar') {
    if (atk.area || atk.modo === 'sigilo') {
      out.avisos.push('El esquive no funciona contra ataques en área ni de sigilo: se defiende sin reducción.');
      base = ataque;
      comoSacrificio = true;
    } else {
      const t = tablaEsquive(def.esquive ?? 0);
      pasos.push({ label: `Esquive (${def.esquive})`, valor: t.texto });
      if (t.pct === 0) {
        pasos.push({ label: 'Resultado', valor: 'Esquivado' });
        out.esquivado = true;
        return out;
      }
      base = ataque;
      comoSacrificio = true;
      out.pctEsquive = sacrificioAtk ? 100 : t.pct;
      if (sacrificioAtk) out.avisos.push('Contra un ataque de Sacrificio el esquive solo sirve con 15–20: el daño no se reduce.');
    }
  } else {
    // Defensa normal
    const sagradoEfectivo = tipo === 'sagrado' && def.bestiaOMaldito;
    let dados = def.natural || 0;
    let extraDados = sagradoEfectivo ? 0 : def.bonosDados || 0;
    let fijos = tipo === 'psiquico' || sagradoEfectivo ? 0 : def.bonosFijos || 0;
    if (tipo === 'psiquico' && def.bonosFijos) pasos.push({ label: 'Psíquico', valor: `Ignora +${def.bonosFijos} fijo` });
    if (sagradoEfectivo) pasos.push({ label: 'Sagrado', valor: 'Solo cuenta el dado de Constitución' });
    let absoluta = 0;
    const maxCon = def.valorCon > 1 && def.natural === def.valorCon;
    if (def.extraAbsoluta) absoluta = def.extraAbsoluta;
    let defensa = dados + extraDados + fijos + absoluta;
    let detalle = `${dados}${extraDados ? ` + ${extraDados}` : ''}${fijos ? ` + ${fijos}` : ''}${absoluta ? ` + ${absoluta} (absoluta)` : ''}`;
    let pct = 100 + (def.defensaPct || 0);
    if (tipo === 'contundente' || tipo === 'perforante') pct -= 25;
    if (pct !== 100) {
      defensa = roundHalfUp((defensa * Math.max(0, pct)) / 100);
      detalle += ` → ${pct}%`;
    }
    pasos.push({ label: 'Defensa (CON)', valor: `${detalle} = ${defensa}` });
    if (maxCon && !def.extraAbsoluta) out.avisos.push('Dado de Constitución al máximo: cuenta como Defensa Absoluta (suma su dado de Fuerza).');
    out.defensa = defensa;
    if (def.natural === 1 && def.valorCon > 1) {
      out.defensorPierdeTurno = true;
      comoSacrificio = true;
      pasos.push({ label: 'Defensa con 1 natural', valor: 'Cuenta como Sacrificio y pierde su siguiente turno' });
    }
    if (sacrificioAtk || comoSacrificio) {
      base = ataque > defensa ? ataque : 0;
      pasos.push({ label: 'Sacrificio', valor: ataque > defensa ? `${ataque} > ${defensa}: daño completo` : `${ataque} ≤ ${defensa}: no supera` });
    } else {
      base = Math.max(0, ataque - defensa);
      pasos.push({ label: 'Ataque − Defensa', valor: `${ataque} − ${defensa} = ${base}` });
    }
  }

  if (base <= 0) {
    pasos.push({ label: 'Resultado', valor: 'No hace daño' });
    return out;
  }
  out.impacta = true;
  let dano = base;
  if (out.critico) {
    const extraPct = tipo === 'cortante' ? 50 : 25;
    const extra = roundHalfUp((dano * extraPct) / 100);
    pasos.push({ label: `Crítico +${extraPct}%`, valor: `${dano} + ${extra}` });
    dano += extra;
  }
  if (!verdadero && tipo === 'anomalo' && def.bestiaOMaldito) {
    pasos.push({ label: 'Anómalo ×2', valor: `${dano} × 2` });
    dano *= 2;
  }
  if (out.pctEsquive != null && out.pctEsquive !== 100) {
    const nuevo = roundHalfUp((dano * out.pctEsquive) / 100);
    pasos.push({ label: `Esquive ${out.pctEsquive}%`, valor: `${dano} → ${nuevo}` });
    dano = nuevo;
  }
  if (!verdadero && def.reduccion) {
    pasos.push({ label: 'Reducción de equipo', valor: `−${def.reduccion}` });
    dano = Math.max(0, dano - def.reduccion);
  }
  dano = roundHalfUp(dano);

  if (sa > 0) {
    let contra = dano;
    if (tipo === 'contundente') {
      contra = roundHalfUp(dano * 1.25);
      pasos.push({ label: 'Contundente vs sobrearmadura', valor: `${dano} × 1.25 = ${contra}` });
    }
    out.danoSobrearmadura = Math.min(sa, contra);
    out.danoVida = 0;
    if (contra >= sa) pasos.push({ label: 'Sobrearmadura destruida', valor: 'El daño sobrante se pierde' });
    out.dano = contra;
  } else {
    out.danoVida = dano;
    out.dano = dano;
  }
  out.comoSacrificio = comoSacrificio;
  pasos.push({ label: 'Daño final', valor: String(out.dano) });
  out.efectos = efectosDeTipo(tipo, { critico: out.critico, impacta: true, dano: out.danoVida, stat: atk.statDebilita });
  return out;
}

/* ---------- Acciones de combate ---------- */

export const TIPOS_ACCION = {
  regular: { nombre: 'Acción Regular', corto: 'Regular', color: '#e0795f' },
  menor: { nombre: 'Acción Menor', corto: 'Menor', color: '#7fb3d5' },
  defensiva: { nombre: 'Acción Defensiva', corto: 'Defensiva', color: '#d8bb8c' },
  libre: { nombre: 'Libre', corto: 'Libre', color: '#a8977c' },
  pasiva: { nombre: 'Pasiva', corto: 'Pasiva', color: '#8fcf8f' },
};

export const ACCIONES = [
  { k: 'atacar', nombre: 'Atacar', tipo: 'regular', cd: 0, flujo: 'ataque', icono: '⚔', ataque: true, desc: 'Ataque con una stat (no Constitución). Ataque − Defensa = Daño.' },
  { k: 'ataque-arcano', nombre: 'Ataque Arcano', tipo: 'regular', cd: 0, flujo: 'ataque', icono: '✦', ataque: true, stat: 'arc', desc: 'Suma el dado de Arcano al dado de la magia. Necesita catalizador.' },
  { k: 'ataque-sacrificio', nombre: 'Ataque de Sacrificio', tipo: 'regular', cd: 3, flujo: 'ataque', icono: '☄', ataque: true, modo: 'sacrificio', desc: 'Si Ataque > Defensa, hace el ataque completo. No defenderá el próximo golpe.' },
  { k: 'defensa-absoluta', nombre: 'Defensa Absoluta', tipo: 'regular', cd: 3, flujo: 'simple', icono: '🛡', desc: 'No ataca: suma su dado de Fuerza a la próxima defensa.' },
  { k: 'caminar', nombre: 'Caminar', tipo: 'menor', cd: 0, flujo: 'movimiento', metros: 1, icono: '👣', desc: 'Se acerca o aleja 1 m del enemigo más cercano.' },
  { k: 'acercar', nombre: 'Acercar', tipo: 'regular', cd: 2, flujo: 'movimiento', dado: '1d2', sentido: 'acercar', icono: '⇥', desc: 'Se acerca 1d2 m. Acumulable con Caminar.' },
  { k: 'alejar', nombre: 'Alejar', tipo: 'regular', cd: 3, flujo: 'movimiento', dado: '1d2', sentido: 'alejar', icono: '⇤', desc: 'Se aleja 1d2 m. Acumulable con Caminar.' },
  { k: 'larga-distancia', nombre: 'Apuntar a larga distancia', tipo: 'menor', cd: 0, flujo: 'desafio', icono: '🎯', desc: 'A 5 m o más: Desafío de Destreza 15 (+1 por metro extra) con Desventaja.' },
  { k: 'consumir', nombre: 'Consumir', tipo: 'menor', cd: 1, flujo: 'curar', icono: '🧪', desc: 'Usa una poción, pergamino, comida…' },
  { k: 'sanar', nombre: 'Sanar (Intérprete)', tipo: 'regular', cd: 5, flujo: 'sanar', icono: '♫', clase: 'interprete', desc: 'Tira Carisma + Destreza: cura la mitad del resultado.' },
  { k: 'escapar', nombre: 'Escapar', tipo: 'regular', cd: 3, flujo: 'escapar', icono: '🏃', desc: 'Desafío de INT (interior) o DES (exterior). 2 m: 20 · 3 m: 15 · 4 m: 10.' },
  { k: 'atrapar', nombre: 'Atrapar', tipo: 'regular', cd: 2, flujo: 'simple', icono: '⛓', desc: 'Rapta a un rival caído. Mientras lo lleva no puede atacar.' },
  { k: 'entrar-sigilo', nombre: 'Entrar en Sigilo', tipo: 'regular', cd: 3, cdFallo: 2, flujo: 'sigilo', icono: '👁', desc: 'Desafío de INT (5/10/15/20). Su próximo ataque cuenta como Sacrificio.' },
  { k: 'detectar-sigilo', nombre: 'Detectar Sigilo', tipo: 'regular', cd: 1, flujo: 'detectar', icono: '🔍', desc: 'INT contra la tirada de sigilo del rival (+1 por turno oculto).' },
  { k: 'arrojar', nombre: 'Arrojar', tipo: 'regular', cd: 0, flujo: 'arrojar', icono: '🪃', desc: 'Desafío: 1 → 0 m · 2–9 → 2 m · 10–15 → 3 m · 16–20 → 4 m.' },
  { k: 'esquive', nombre: 'Esquive', tipo: 'defensiva', cd: 1, flujo: 'reaccion', icono: '💨', desc: 'Desafío de DES (dificultad 15) al recibir un ataque.' },
  { k: 'proteger', nombre: 'Proteger (Centinela)', tipo: 'defensiva', cd: 3, flujo: 'reaccion', icono: '🛡', clase: 'centinela', desc: 'Recibe el ataque de un aliado a 0 m. Desafío de CON > 10.' },
  { k: 'sacrificio-supremo', nombre: 'Sacrificio Supremo', tipo: 'defensiva', cd: 3, flujo: 'reaccion', icono: '✝', desc: 'Recibe el ataque de un aliado sin defender (daño de Sacrificio).' },
  { k: 'pasar', nombre: 'Pasar turno', tipo: 'libre', cd: 0, flujo: 'pasar', icono: '⏭', desc: 'No actúa este turno.' },
];
export const ACCION = Object.fromEntries(ACCIONES.map((a) => [a.k, a]));

export const REGLA_CD_MAXIMO = 'Lo máximo que se puede reducir cualquier CD son 2 turnos (1 turno si la habilidad tiene 1 o 2 de CD).';

/* ---------- Comandos para Rollem ---------- */

/** Arma el comando de un ataque: dado de stat (con marca de crítico) + bonos. */
export function comandoAtaque(valorStat, bonos = []) {
  return unir(dadoStat(valorStat, valorStat > 1 ? critDesde(valorStat) : null), bonos);
}

export function comandoDefensa(valorCon, bonos = []) {
  return unir(dadoStat(valorCon, valorCon > 1 ? valorCon : null), bonos);
}

/** Separa una lista de bonos en texto ("1d5+3-1") en dados y fijos. */
export function separarBonos(txt) {
  const s = String(txt || '').replace(/\s+/g, '');
  const dados = [];
  let fijo = 0;
  const re = /([+-]?)(\d*d\d+[a-z!0-9]*|\d+)/gi;
  let m;
  while ((m = re.exec(s))) {
    const sg = m[1] === '-' ? -1 : 1;
    if (/d/i.test(m[2])) dados.push((sg < 0 ? '-' : '+') + m[2]);
    else fijo += sg * +m[2];
  }
  return { dados, fijo };
}
