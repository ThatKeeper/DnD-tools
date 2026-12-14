/**
 * Motor de dados compatible con la sintaxis de Rollem (ver dado.md).
 * Sirve para dos cosas: tirar aquí mismo con la misma notación que el bot
 * y validar los comandos que la app genera para copiarlos a Discord.
 */

export const LIMITE_DADOS = 100;
export const LIMITE_REPETICIONES = 100;

export class DiceError extends Error {}

/* ---------- Tokenizador ---------- */

function tokenizar(src) {
  const out = [];
  let i = 0;
  const s = src.replace(/\s+/g, '');
  while (i < s.length) {
    const rest = s.slice(i);
    let m;
    if ((m = rest.match(/^(<<|>>|<=|>=|\+\+|--|[-+*/()<>=])/))) {
      out.push({ t: 'op', v: m[1] });
      i += m[1].length;
      continue;
    }
    // Burning Wheel: B5, G3!, W4
    if ((m = rest.match(/^([BGW])(\d+)(!?)/i)) && !/^d/i.test(rest)) {
      out.push({ t: 'bw', letra: m[1].toUpperCase(), n: +m[2], explota: !!m[3] });
      i += m[0].length;
      continue;
    }
    // Dados: XdY / dY / XdF con modificadores
    if ((m = rest.match(/^(\d*)d(\d+|F)((?:!\d*|ns|d[lh]?\d+|k[lh]?\d+|c\d+)*)/i))) {
      out.push({ t: 'dice', raw: m[0], n: m[1] === '' ? 1 : +m[1], caras: m[2].toUpperCase() === 'F' ? 'F' : +m[2], mods: m[3] || '' });
      i += m[0].length;
      continue;
    }
    if ((m = rest.match(/^\d+(\.\d+)?/))) {
      out.push({ t: 'num', v: +m[0] });
      i += m[0].length;
      continue;
    }
    throw new DiceError(`No entiendo "${rest.slice(0, 8)}"`);
  }
  return out;
}

/* ---------- Tiradas ---------- */

const rngDefault = (n) => 1 + Math.floor(Math.random() * n);

function parseMods(mods) {
  const r = { explota: null, ns: false, drop: null, keep: null, crit: null };
  const re = /!(\d*)|ns|d([lh]?)(\d+)|k([lh]?)(\d+)|c(\d+)/gi;
  let m;
  while ((m = re.exec(mods))) {
    const s = m[0].toLowerCase();
    if (s.startsWith('!')) r.explota = m[1] ? +m[1] : 'max';
    else if (s === 'ns') r.ns = true;
    else if (s.startsWith('d')) r.drop = { de: m[2] === 'h' ? 'alto' : 'bajo', n: +m[3] };
    else if (s.startsWith('k')) r.keep = { de: m[4] === 'l' ? 'bajo' : 'alto', n: +m[5] };
    else if (s.startsWith('c')) r.crit = +m[6];
  }
  if (r.crit != null && (r.drop || r.keep)) throw new DiceError('La notación de crítico no se puede combinar con keep/drop');
  return r;
}

function tirarGrupo(tok, ctx) {
  const { n, caras } = tok;
  const mods = parseMods(tok.mods);
  if (caras !== 'F' && caras < 2) throw new DiceError('Rollem no tira dados de una cara');
  const max = caras === 'F' ? 1 : caras;
  let umbral = null;
  if (mods.explota != null) {
    umbral = mods.explota === 'max' ? max : mods.explota;
    if (caras !== 'F' && (max - umbral + 1) / max > 0.9999) throw new DiceError('Rango de explosión demasiado grande');
  }
  const dados = [];
  for (let k = 0; k < n; k++) {
    let v;
    do {
      ctx.cuenta++;
      if (ctx.cuenta > LIMITE_DADOS) throw new DiceError(`Más de ${LIMITE_DADOS} dados`);
      v = caras === 'F' ? ctx.rng(3) - 2 : ctx.rng(caras);
      dados.push({ v, cara: caras, max: v === max, min: caras === 'F' ? v === -1 : v === 1, kept: true });
    } while (umbral != null && v >= umbral);
  }
  if (!mods.ns) dados.sort((a, b) => b.v - a.v);
  const orden = [...dados].sort((a, b) => a.v - b.v); // ascendente
  if (mods.drop) {
    const sel = mods.drop.de === 'bajo' ? orden.slice(0, mods.drop.n) : orden.slice(-mods.drop.n || dados.length);
    sel.forEach((d) => (d.kept = false));
  }
  if (mods.keep) {
    const keep = mods.keep.de === 'alto' ? orden.slice(-mods.keep.n || dados.length) : orden.slice(0, mods.keep.n);
    dados.forEach((d) => (d.kept = keep.includes(d)));
  }
  if (mods.crit != null) dados.forEach((d) => (d.crit = d.v >= mods.crit));
  const total = dados.filter((d) => d.kept).reduce((a, d) => a + d.v, 0);
  return { total, pool: dados, texto: `${tok.raw} [${fmtDados(dados)}]` };
}

export function fmtDados(dados) {
  return dados
    .map((d) => {
      const v = d.cara === 'F' ? (d.v > 0 ? '+' : d.v < 0 ? '-' : '0') : String(d.v);
      if (!d.kept) return `~~${v}~~`;
      if (d.crit || d.max) return `**${v}**`;
      return v;
    })
    .join(', ');
}

/* ---------- Parser descendente ---------- */

function parser(tokens, ctx) {
  let p = 0;
  const peek = () => tokens[p];
  const eat = (v) => {
    const t = tokens[p];
    if (t && t.t === 'op' && t.v === v) {
      p++;
      return true;
    }
    return false;
  };

  function factor() {
    const t = tokens[p];
    if (!t) throw new DiceError('Expresión incompleta');
    if (t.t === 'op' && t.v === '(') {
      p++;
      const v = cuenta();
      if (!eat(')')) throw new DiceError('Falta cerrar un paréntesis');
      return { total: v.total, pool: v.pool, texto: `(${v.texto})` };
    }
    if (t.t === 'op' && t.v === '-') {
      p++;
      const v = factor();
      return { total: -v.total, texto: `-${v.texto}` };
    }
    p++;
    if (t.t === 'num') return { total: t.v, texto: String(t.v), constante: true };
    if (t.t === 'dice') {
      ctx.tieneDados = true;
      return tirarGrupo(t, ctx);
    }
    if (t.t === 'bw') {
      ctx.tieneDados = true;
      const min = { B: 4, G: 3, W: 2 }[t.letra];
      const g = tirarGrupo({ n: t.n, caras: 6, mods: t.explota ? '!' : '', raw: `${t.n}d6${t.explota ? '!' : ''}` }, ctx);
      const exitos = g.pool.filter((d) => d.v >= min).length;
      return { total: exitos, pool: g.pool, texto: `${t.letra}${t.n}${t.explota ? '!' : ''} [${fmtDados(g.pool)}] ≥${min}` };
    }
    throw new DiceError(`Símbolo inesperado "${t.v}"`);
  }

  function producto() {
    let a = factor();
    for (;;) {
      if (eat('*')) {
        const b = factor();
        a = { total: a.total * b.total, texto: `${a.texto} * ${b.texto}` };
      } else if (eat('/')) {
        const b = factor();
        if (b.total === 0) throw new DiceError('División entre cero');
        a = { total: a.total / b.total, texto: `${a.texto} / ${b.texto}` };
      } else return a;
    }
  }

  function suma() {
    let a = producto();
    for (;;) {
      const t = peek();
      if (!t || t.t !== 'op') return a;
      if (t.v === '++' || t.v === '--') {
        p++;
        const b = producto();
        const sgn = t.v === '++' ? 1 : -1;
        if (!a.pool) {
          a = { total: a.total + sgn * b.total, texto: `${a.texto} ${t.v} ${b.texto}` };
          continue;
        }
        const pool = a.pool.map((d) => ({ ...d, v: d.v + sgn * b.total }));
        a = { total: pool.filter((d) => d.kept).reduce((s, d) => s + d.v, 0), pool, texto: `${a.texto} ${t.v} ${b.texto}` };
      } else if (t.v === '+' || t.v === '-') {
        p++;
        const b = producto();
        a = { total: t.v === '+' ? a.total + b.total : a.total - b.total, texto: `${a.texto} ${t.v} ${b.texto}` };
      } else return a;
    }
  }

  function cuenta() {
    const a = suma();
    const t = peek();
    if (t && t.t === 'op' && (t.v === '<<' || t.v === '>>')) {
      p++;
      const b = suma();
      const valores = a.pool ? a.pool.filter((d) => d.kept).map((d) => d.v) : [a.total];
      const n = valores.filter((v) => (t.v === '<<' ? v <= b.total : v >= b.total)).length;
      return { total: n, texto: `${a.texto} ${t.v} ${b.texto}`, conteo: true };
    }
    return a;
  }

  function comparacion() {
    const a = cuenta();
    const t = peek();
    if (t && t.t === 'op' && ['<', '>', '<=', '>=', '='].includes(t.v)) {
      p++;
      const b = cuenta();
      const ok = { '<': a.total < b.total, '>': a.total > b.total, '<=': a.total <= b.total, '>=': a.total >= b.total, '=': a.total === b.total }[t.v];
      if (peek()) throw new DiceError('La comparación debe ser el último operador');
      return { total: ok ? 1 : 0, exito: ok, texto: `${a.texto} ${t.v} ${b.texto}`, valor: a.total };
    }
    return a;
  }

  const r = comparacion();
  if (p < tokens.length) throw new DiceError(`Sobra "${tokens[p].v ?? tokens[p].raw ?? ''}"`);
  return r;
}

const AGRUPADORES = /^(ore|fortune|group|groupvalue|groupheight|groupcount|groupsize|groupwidth)#/i;

/**
 * Tira una expresión en sintaxis Rollem.
 * Devuelve { tiradas: [{ total, texto, exito? }], total, prefijo } o lanza DiceError.
 */
export function tirar(expr, rng = rngDefault) {
  let src = String(expr ?? '').trim();
  if (!src) throw new DiceError('Escribe una tirada');
  let prefijo = null;
  let repetir = 1;
  let puraMatematica = false;
  if (/^s#/i.test(src)) {
    prefijo = 'spoiler';
    src = src.slice(2);
  }
  const ag = src.match(AGRUPADORES);
  if (ag) {
    prefijo = ag[1].toLowerCase();
    src = src.slice(ag[0].length);
  }
  const rep = src.match(/^(\d+)#/);
  if (rep) {
    repetir = +rep[1];
    if (repetir > LIMITE_REPETICIONES) throw new DiceError(`Rollem ignora más de ${LIMITE_REPETICIONES} repeticiones`);
    src = src.slice(rep[0].length);
  }
  if (/^[&r]/i.test(src) && !/^d/i.test(src)) {
    puraMatematica = true;
    src = src.slice(1);
  }
  const tokens = tokenizar(src);
  const tiradas = [];
  for (let k = 0; k < repetir; k++) {
    const ctx = { rng, cuenta: 0, tieneDados: false };
    const r = parser(tokens, ctx);
    if (!ctx.tieneDados && !puraMatematica) throw new DiceError('Rollem no tira números sueltos: usa & o r delante para hacer cuentas');
    tiradas.push(r);
  }
  return { tiradas, total: tiradas[0].total, prefijo, expr: String(expr).trim() };
}

/** Valida sin lanzar: devuelve null si es correcta o el mensaje de error. */
export function validar(expr) {
  try {
    tirar(expr, () => 1);
    return null;
  } catch (e) {
    return e.message;
  }
}

/* ---------- Construcción de comandos ---------- */

/** d(stat) seguro para Rollem: un dado de 1 cara no existe, así que vale 1 fijo. */
export function dadoStat(valor, critDesde = null) {
  const n = Math.max(0, Math.floor(valor));
  if (n <= 0) return '0';
  if (n === 1) return '1';
  return `1d${n}${critDesde ? `c${critDesde}` : ''}`;
}

/** Une piezas ("1d25", "1d5", "+3", "-2") en una expresión limpia. */
export function unir(...piezas) {
  const p = piezas
    .flat()
    .map((x) => String(x ?? '').trim())
    .filter((x) => x && x !== '0' && x !== '+0' && x !== '-0');
  if (!p.length) return '0';
  let out = '';
  p.forEach((x, i) => {
    if (i === 0) out = x.replace(/^\+/, '');
    else out += /^[+-]/.test(x) ? x : `+${x}`;
  });
  return out;
}

/** Convierte una expresión en comando listo para Discord (añade & si no hay dados). */
export function comando(expr, { veces = 1, spoiler = false } = {}) {
  let e = expr;
  if (!/d\d|dF|^[BGW]\d/i.test(e)) e = `&${e}`;
  if (veces > 1) e = `${veces}#${e}`;
  if (spoiler) e = `s#${e}`;
  return e;
}

export function roundHalfUp(x) {
  return Math.sign(x) * Math.floor(Math.abs(x) + 0.5);
}
