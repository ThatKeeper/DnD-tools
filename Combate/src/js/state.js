/**
 * Estado del encuentro + motor de turnos. Sin DOM: la UI se suscribe con onChange.
 */
import { ESTADOS, ACCION, vidaMaxBase, STATS, distancia } from './rules.js';
import { roundHalfUp } from './dice.js';

export const CLAVE = 'arkenadia.combate.v1';
export const CLAVE_PLANTILLAS = 'arkenadia.combate.plantillas.v1';
export const CLAVE_ENCUENTROS = 'arkenadia.combate.encuentros.v1';

export const BANDOS = {
  pj: { nombre: 'Jugador', color: '#6fa8dc' },
  aliado: { nombre: 'Aliado', color: '#7fcf9f' },
  enemigo: { nombre: 'Enemigo', color: '#e06666' },
  neutral: { nombre: 'Neutral', color: '#c9b27c' },
};

let seq = Date.now() % 100000;
export const uid = (p = 'c') => `${p}${(seq++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export function nuevoCombatiente(datos = {}) {
  const stats = { fue: 5, con: 5, int: 5, arc: 5, car: 5, des: 5, ...(datos.stats || {}) };
  const vidaMax = datos.vidaMax ?? vidaMaxBase(stats.con);
  return {
    id: uid(),
    nombre: 'Nuevo combatiente',
    bando: 'enemigo',
    nivel: 0,
    retrato: '',
    stats,
    bonos: { fue: '', con: '', int: '', arc: '', car: '', des: '' }, // dados/fijos extra (Rollem) por stat
    reduccion: 0, // reducción de daño fija (joyería, armadura…)
    alcanceMagia: 2,
    tiposDano: ['normal'],
    statDebilita: 'fue',
    bestiaOMaldito: false,
    reglaCaida: (datos.bando ?? 'enemigo') !== 'enemigo',
    vidaMaxManual: datos.vidaMax != null,
    habilidades: [],
    clases: [],
    notas: '',
    ...datos,
    stats,
    vidaMax,
    vida: datos.vida ?? vidaMax,
    sobrearmadura: datos.sobrearmadura ?? 0,
    pos: datos.pos ?? { x: 0, y: 0 },
    iniciativa: datos.iniciativa ?? null,
    desempate: datos.desempate ?? 0,
    cds: datos.cds ?? {},
    estados: datos.estados ?? [],
    turno: { regular: false, menor: false, defensiva: false },
    caido: null,
    muerto: false,
    noCurable: 0,
    oculto: false,
  };
}

export function estadoInicial() {
  return {
    v: 1,
    nombre: 'Encuentro sin nombre',
    combatientes: [],
    orden: [],
    ronda: 0,
    turno: 0,
    iniciado: false,
    modoDistancia: 'cuadricula', // las distancias se miden en el tapete por casillas
    campo: { min: -5, max: 5, minY: -5, maxY: 5 },
    seleccion: null,
    objetivo: null,
    log: [],
  };
}

/* ---------- Store ---------- */

export function crearStore(storage = globalThis.localStorage) {
  let s = cargar(storage) ?? estadoInicial();
  const subs = new Set();
  const historia = [];
  const rehacer = [];

  const store = {
    get: () => s,
    subscribe(fn) {
      subs.add(fn);
      return () => subs.delete(fn);
    },
    /** Muta una copia del estado y guarda el anterior para deshacer. */
    update(fn, { deshacer = true, etiqueta = '' } = {}) {
      const antes = JSON.stringify(s);
      const copia = JSON.parse(antes);
      const r = fn(copia);
      if (deshacer) {
        historia.push({ snap: antes, etiqueta });
        if (historia.length > 120) historia.shift();
        rehacer.length = 0;
      }
      s = copia;
      persistir();
      subs.forEach((f) => f(s));
      return r;
    },
    deshacer() {
      const h = historia.pop();
      if (!h) return null;
      rehacer.push({ snap: JSON.stringify(s), etiqueta: h.etiqueta });
      s = JSON.parse(h.snap);
      persistir();
      subs.forEach((f) => f(s));
      return h.etiqueta || 'cambio';
    },
    rehacer() {
      const h = rehacer.pop();
      if (!h) return null;
      historia.push({ snap: JSON.stringify(s), etiqueta: h.etiqueta });
      s = JSON.parse(h.snap);
      persistir();
      subs.forEach((f) => f(s));
      return h.etiqueta || 'cambio';
    },
    puedeDeshacer: () => historia.length > 0,
    puedeRehacer: () => rehacer.length > 0,
    reemplazar(nuevo) {
      historia.push({ snap: JSON.stringify(s), etiqueta: 'cargar encuentro' });
      s = migrar(nuevo);
      persistir();
      subs.forEach((f) => f(s));
    },
  };

  function persistir() {
    try {
      storage?.setItem(CLAVE, JSON.stringify(s));
    } catch {
      /* almacenamiento lleno o bloqueado: seguimos en memoria */
    }
  }
  return store;
}

function cargar(storage) {
  try {
    const raw = storage?.getItem(CLAVE);
    return raw ? migrar(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function migrar(d) {
  const base = estadoInicial();
  const s = { ...base, ...d, campo: { ...base.campo, ...(d?.campo || {}) } };
  s.combatientes = (d?.combatientes || []).map((c) => ({ ...nuevoCombatiente({ ...c, id: undefined }), ...c }));
  s.log = Array.isArray(d?.log) ? d.log.slice(-400) : [];
  s.modoDistancia = 'cuadricula';
  delete s.vista;
  return s;
}

/* ---------- Consultas ---------- */

export const porId = (s, id) => s.combatientes.find((c) => c.id === id) || null;
export const activo = (s) => (s.iniciado ? porId(s, s.orden[s.turno]) : null);

export function enemigosDe(s, c) {
  const esPj = c.bando === 'pj' || c.bando === 'aliado';
  return s.combatientes.filter((o) => o.id !== c.id && !o.muerto && (esPj ? o.bando === 'enemigo' : o.bando === 'pj' || o.bando === 'aliado'));
}

export function masCercano(s, c) {
  let mejor = null;
  for (const o of enemigosDe(s, c)) {
    const d = distancia(c.pos, o.pos, s.modoDistancia);
    if (!mejor || d < mejor.d) mejor = { c: o, d };
  }
  return mejor;
}

/** Stat efectiva tras estados (máx −25% por stat, bonos planos). */
export function statEfectiva(c, k) {
  let v = c.stats[k] ?? 0;
  let pct = 0;
  let plano = 0;
  for (const e of c.estados) {
    if (e.statPct) {
      const p = e.statPct.todas ?? e.statPct[k];
      if (p) pct = Math.min(pct, p);
    }
    if (e.statPlano && e.statPlano[k]) plano += e.statPlano[k];
  }
  pct = Math.max(pct, -25);
  if (pct) v = roundHalfUp((v * (100 + pct)) / 100);
  return Math.max(0, v + plano);
}

export function tieneEstado(c, key) {
  return c.estados.some((e) => e.key === key);
}

/** ¿Qué impide usar una acción ahora mismo? Devuelve null si se puede o el motivo. */
export function bloqueoAccion(c, accion) {
  if (c.muerto) return 'Está muerto';
  if (c.caido) return 'Está caído';
  const tipo = accion.tipo;
  const cd = c.cds[accion.k];
  if (cd && (cd.turnos > 0 || cd.turnos === 'combate')) return cd.turnos === 'combate' ? 'Ya usada en este combate' : `En CD: ${cd.turnos} turno${cd.turnos === 1 ? '' : 's'}`;
  for (const e of c.estados) {
    const b = e.bloquea || [];
    if (b.includes('turno')) return `${e.nombre}: pierde el turno`;
    if (b.includes(tipo)) return `${e.nombre}: sin ${tipo === 'menor' ? 'Acción Menor' : 'Acción Regular'}`;
    if (accion.ataque && b.includes('ataque')) return `${e.nombre}: no puede atacar`;
    if (b.includes(accion.k)) return `${e.nombre} lo impide`;
  }
  if ((tipo === 'regular' || tipo === 'menor' || tipo === 'defensiva') && c.turno[tipo]) {
    // Alejar como menor (Cazador) se maneja en la UI con tipoUsado
    return `Ya gastó su ${tipo === 'regular' ? 'Acción Regular' : tipo === 'menor' ? 'Acción Menor' : 'Acción Defensiva'}`;
  }
  return null;
}

/* ---------- Mutaciones (reciben el borrador del estado) ---------- */

export function registrar(s, texto, extra = {}) {
  s.log.push({ id: uid('l'), ronda: s.ronda, t: Date.now(), texto, ...extra });
  if (s.log.length > 400) s.log.splice(0, s.log.length - 400);
}

export function ponerCd(s, c, key, turnos, nombre) {
  if (!turnos) return;
  c.cds[key] = { turnos, fresco: esSuTurno(s, c), nombre: nombre || ACCION[key]?.nombre || key };
}

const esSuTurno = (s, c) => s.iniciado && s.orden[s.turno] === c.id;

export function gastarAccion(s, c, tipo) {
  if (tipo === 'regular' || tipo === 'menor' || tipo === 'defensiva') c.turno[tipo] = true;
}

export function aplicarEstado(s, c, key, opciones = {}) {
  const def = ESTADOS[key] || ESTADOS.personalizado;
  if (c.sobrearmadura > 0 && !def.sobrearmadura && !opciones.forzar) {
    registrar(s, `${c.nombre} ignora ${def.nombre}: la sobrearmadura le protege de ese estado.`, { tipo: 'estado' });
    return null;
  }
  // No acumulable consigo mismo: se renueva la duración
  const previo = c.estados.find((e) => e.key === key && key !== 'personalizado' && key !== 'bonificacion');
  const turnos = opciones.turnos !== undefined ? opciones.turnos : def.turnos;
  if (previo) {
    previo.turnos = turnos;
    previo.fresco = esSuTurno(s, c);
    if (opciones.statPct) previo.statPct = opciones.statPct;
    return previo;
  }
  const e = {
    id: uid('e'),
    key,
    nombre: opciones.nombre || def.nombre,
    icono: opciones.icono || def.icono,
    color: opciones.color || def.color,
    turnos,
    fresco: esSuTurno(s, c),
    bloquea: opciones.bloquea || def.bloquea || [],
    tick: def.tick || 0,
    defensaPct: def.defensaPct || 0,
    statPct: opciones.statPct || def.statPct || null,
    statPlano: opciones.statPlano || null,
    nota: opciones.nota || def.desc || '',
    origen: opciones.origen || null,
    extra: opciones.extra || null,
  };
  c.estados.push(e);
  return e;
}

export function quitarEstado(c, idOKey) {
  c.estados = c.estados.filter((e) => e.id !== idOKey && e.key !== idOKey);
}

/** Aplica daño: primero a la sobrearmadura (el sobrante se pierde), luego a la vida. */
export function danar(s, c, cantidad, { aSobrearmadura = null, motivo = '' } = {}) {
  cantidad = Math.max(0, Math.round(cantidad));
  if (!cantidad) return { vida: 0, sa: 0 };
  if (c.sobrearmadura > 0) {
    const sa = Math.min(c.sobrearmadura, aSobrearmadura ?? cantidad);
    c.sobrearmadura -= sa;
    if (c.sobrearmadura <= 0) {
      c.sobrearmadura = 0;
      ponerCd(s, c, 'sobrearmadura', 5, 'Nueva sobrearmadura');
      registrar(s, `🛡 La sobrearmadura de ${c.nombre} se rompe.`, { tipo: 'estado' });
    }
    return { vida: 0, sa };
  }
  const antes = c.vida;
  c.vida = Math.max(0, c.vida - cantidad);
  if (c.vida === 0 && antes > 0) caer(s, c, motivo);
  return { vida: antes - c.vida, sa: 0 };
}

function caer(s, c) {
  if (c.reglaCaida) {
    c.caido = { turnos: 2, curado: 0 };
    registrar(s, `💀 ${c.nombre} cae a 0. Si no recibe ${Math.ceil(c.vidaMax / 3)} de curación en 2 turnos, muere.`, { tipo: 'muerte' });
  } else {
    c.muerto = true;
    registrar(s, `☠ ${c.nombre} ha sido derrotado.`, { tipo: 'muerte' });
  }
}

export function curar(s, c, cantidad) {
  cantidad = Math.max(0, Math.round(cantidad));
  if (c.muerto) return 0;
  const tope = c.vidaMax - (c.noCurable || 0);
  const antes = c.vida;
  c.vida = Math.min(Math.max(tope, c.vida), c.vida + cantidad);
  const curado = c.vida - antes;
  if (c.caido) {
    c.caido.curado += cantidad;
    if (c.caido.curado >= Math.ceil(c.vidaMax / 3)) {
      c.caido = null;
      registrar(s, `✚ ${c.nombre} se levanta: ha recibido al menos 1/3 de su vida máxima.`, { tipo: 'curacion' });
    }
  }
  return curado;
}

/* ---------- Turnos ---------- */

export function ordenarIniciativa(s) {
  const vivos = s.combatientes.filter((c) => c.iniciativa != null);
  vivos.sort((a, b) => b.iniciativa - a.iniciativa || (b.desempate || 0) - (a.desempate || 0));
  s.orden = vivos.map((c) => c.id);
}

/** Grupos de combatientes empatados que todavía necesitan desempate. */
export function empates(s) {
  const grupos = new Map();
  for (const c of s.combatientes) {
    if (c.iniciativa == null) continue;
    const k = `${c.iniciativa}|${c.desempate || 0}`;
    grupos.set(k, [...(grupos.get(k) || []), c]);
  }
  return [...grupos.values()].filter((g) => g.length > 1);
}

export function iniciarCombate(s) {
  ordenarIniciativa(s);
  if (!s.orden.length) return false;
  s.iniciado = true;
  s.ronda = 1;
  s.turno = 0;
  registrar(s, `⚔ Comienza el combate «${s.nombre}». Orden: ${s.orden.map((id) => porId(s, id).nombre).join(' → ')}`, { tipo: 'ronda' });
  inicioTurno(s, activo(s));
  return true;
}

export function terminarCombate(s) {
  registrar(s, `🏁 Fin del combate tras ${s.ronda} ronda${s.ronda === 1 ? '' : 's'}.`, { tipo: 'ronda' });
  s.iniciado = false;
  s.ronda = 0;
  s.turno = 0;
  for (const c of s.combatientes) {
    c.cds = {};
    c.estados = c.estados.filter((e) => e.turnos == null && e.key === 'personalizado');
    c.turno = { regular: false, menor: false, defensiva: false };
  }
}

export function inicioTurno(s, c) {
  if (!c) return;
  c.turno = { regular: false, menor: false, defensiva: false };
  registrar(s, `▶ Turno de ${c.nombre}`, { tipo: 'turno', quien: c.id });
  // Daño por turno (veneno, sangrado): % de la vida máxima, golpea primero la sobrearmadura
  for (const e of c.estados) {
    if (e.tick && !c.muerto) {
      const n = roundHalfUp((c.vidaMax * e.tick) / 100);
      const r = danar(s, c, n, { motivo: e.nombre });
      registrar(s, `${e.icono} ${c.nombre} sufre ${n} por ${e.nombre}${r.sa ? ' (a la sobrearmadura)' : ''}.`, { tipo: 'dano', quien: c.id });
    }
  }
  if (c.caido) registrar(s, `💀 ${c.nombre} sigue caído: ${c.caido.turnos} turno${c.caido.turnos === 1 ? '' : 's'} para recibir ayuda.`, { tipo: 'muerte' });
  const pierde = c.estados.find((e) => (e.bloquea || []).includes('turno'));
  if (pierde) registrar(s, `⏭ ${c.nombre} pierde este turno (${pierde.nombre}).`, { tipo: 'estado' });
}

function descontar(obj) {
  if (obj.turnos === 'combate' || obj.turnos == null) return true;
  if (obj.fresco) {
    obj.fresco = false;
    return obj.turnos > 0;
  }
  obj.turnos -= 1;
  return obj.turnos > 0;
}

export function finTurno(s, c) {
  if (!c) return;
  for (const [k, v] of Object.entries(c.cds)) if (!descontar(v)) delete c.cds[k];
  const antes = c.estados.map((e) => e.nombre);
  c.estados = c.estados.filter((e) => descontar(e));
  const fuera = antes.filter((n) => !c.estados.some((e) => e.nombre === n));
  if (fuera.length) registrar(s, `✓ ${c.nombre} ya no tiene: ${fuera.join(', ')}.`, { tipo: 'estado' });
  if (c.caido) {
    c.caido.turnos -= 1;
    if (c.caido.turnos <= 0) {
      c.caido = null;
      c.muerto = true;
      registrar(s, `☠ ${c.nombre} muere: nadie le curó a tiempo. Su alma va al Plano de la Muerte.`, { tipo: 'muerte' });
    }
  }
}

export function siguienteTurno(s) {
  if (!s.iniciado || !s.orden.length) return;
  finTurno(s, activo(s));
  let vueltas = 0;
  do {
    s.turno += 1;
    if (s.turno >= s.orden.length) nuevaRonda(s);
    vueltas++;
  } while (porId(s, s.orden[s.turno])?.muerto && vueltas <= s.orden.length + 1);
  inicioTurno(s, activo(s));
}

/** Saca a alguien del orden (escapa, se retira). Si era su turno, pasa al siguiente. */
export function retirarDelOrden(s, id) {
  const idx = s.orden.indexOf(id);
  if (idx === -1) return;
  const eraSuTurno = s.iniciado && idx === s.turno;
  if (eraSuTurno) finTurno(s, porId(s, id));
  s.orden.splice(idx, 1);
  if (!s.orden.length) return;
  if (idx < s.turno) s.turno -= 1;
  if (eraSuTurno) {
    if (s.turno >= s.orden.length) nuevaRonda(s);
    inicioTurno(s, activo(s));
  }
}

function nuevaRonda(s) {
  s.turno = 0;
  s.ronda += 1;
  // Daño temporal: quien lo sufrió actúa al final de esta ronda
  const desfasados = s.orden.filter((id) => porId(s, id)?.estados.some((e) => e.key === 'temporal'));
  if (desfasados.length) s.orden = [...s.orden.filter((id) => !desfasados.includes(id)), ...desfasados];
  for (const c of s.combatientes) c.noCurable = 0; // ácido: se cura desde la siguiente ronda
  registrar(s, `— Ronda ${s.ronda} —`, { tipo: 'ronda' });
}

/** Mueve a un combatiente N metros hacia/desde su enemigo más cercano dentro del campo. */
export function moverRelativo(s, c, metros, sentido) {
  const obj = masCercano(s, c);
  const { min, max, minY, maxY } = s.campo;
  if (!obj) {
    c.pos.x = Math.max(min, Math.min(max, c.pos.x + (sentido === 'alejar' ? -metros : metros)));
    return { de: null };
  }
  const t = obj.c.pos;
  for (let i = 0; i < metros; i++) {
    let dx = Math.sign(t.x - c.pos.x);
    let dy = s.modoDistancia === 'cuadricula' ? Math.sign((t.y ?? 0) - (c.pos.y ?? 0)) : 0;
    if (sentido === 'acercar') {
      if (distancia(c.pos, t, s.modoDistancia) === 0) break;
    } else {
      if (dx === 0 && dy === 0) dx = c.pos.x <= 0 ? -1 : 1;
      dx = -dx;
      dy = -dy;
    }
    c.pos.x = Math.max(min, Math.min(max, c.pos.x + dx));
    if (s.modoDistancia === 'cuadricula') c.pos.y = Math.max(minY, Math.min(maxY, (c.pos.y ?? 0) + dy));
  }
  return { de: obj.c, d: distancia(c.pos, t, s.modoDistancia) };
}

/** Recalcula la vida máxima cuando cambia la Constitución (salvo si se fijó a mano). */
export function recalcularVida(c) {
  if (c.vidaMaxManual) return;
  const nueva = vidaMaxBase(c.stats.con);
  const dif = nueva - c.vidaMax;
  c.vidaMax = nueva;
  c.vida = Math.max(0, Math.min(nueva, c.vida + Math.max(0, dif)));
}

export const plantillaDe = (c) => {
  const { id, pos, iniciativa, desempate, cds, estados, turno, caido, muerto, noCurable, ...resto } = c;
  return { ...resto, vida: c.vidaMax, sobrearmadura: 0 };
};

export const STAT_KEYS = STATS.map((x) => x.k);
