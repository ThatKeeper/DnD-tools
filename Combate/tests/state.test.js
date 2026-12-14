import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoInicial, nuevoCombatiente, iniciarCombate, siguienteTurno, activo, ponerCd, aplicarEstado, danar, curar, bloqueoAccion, moverRelativo, statEfectiva, crearStore, empates } from '../src/js/state.js';
import { ACCION } from '../src/js/rules.js';

function encuentro() {
  const s = estadoInicial();
  const a = nuevoCombatiente({ nombre: 'Lyra', bando: 'pj', iniciativa: 18, stats: { con: 10 } });
  const b = nuevoCombatiente({ nombre: 'Goblin', bando: 'enemigo', iniciativa: 9, stats: { con: 4 }, pos: { x: 3, y: 0 } });
  s.combatientes.push(a, b);
  iniciarCombate(s);
  return { s, a: s.combatientes[0], b: s.combatientes[1] };
}

test('orden de iniciativa y rondas', () => {
  const { s } = encuentro();
  assert.equal(activo(s).nombre, 'Lyra');
  siguienteTurno(s);
  assert.equal(activo(s).nombre, 'Goblin');
  siguienteTurno(s);
  assert.equal(s.ronda, 2);
});

test('CD de N turnos bloquea N turnos propios', () => {
  const { s, a } = encuentro();
  ponerCd(s, a, 'consumir', 1);
  siguienteTurno(s); // fin turno Lyra (fresco)
  siguienteTurno(s); // turno Lyra, ronda 2
  assert.ok(bloqueoAccion(a, ACCION.consumir));
  siguienteTurno(s);
  siguienteTurno(s);
  assert.equal(bloqueoAccion(a, ACCION.consumir), null);
});

test('estados con duración y daño por turno', () => {
  const { s, b } = encuentro();
  aplicarEstado(s, b, 'envenenado');
  siguienteTurno(s); // turno goblin: tick 5% de 20 = 1
  assert.equal(b.vida, 19);
  assert.ok(b.estados.length === 1);
});

test('sobrearmadura absorbe y el sobrante se pierde', () => {
  const { s, a } = encuentro();
  a.sobrearmadura = 5;
  danar(s, a, 12);
  assert.equal(a.sobrearmadura, 0);
  assert.equal(a.vida, 50);
  assert.ok(a.cds.sobrearmadura);
});

test('caída a 0: dos turnos para curar 1/3 o muere', () => {
  const { s, a } = encuentro();
  danar(s, a, 999);
  assert.ok(a.caido);
  curar(s, a, 17);
  assert.equal(a.caido, null);
  danar(s, a, 999);
  siguienteTurno(s);
  siguienteTurno(s);
  siguienteTurno(s);
  siguienteTurno(s);
  assert.equal(a.muerto, true);
});

test('enemigos sin regla de caída mueren a 0', () => {
  const { s, b } = encuentro();
  danar(s, b, 999);
  assert.equal(b.muerto, true);
});

test('movimiento relativo al enemigo más cercano', () => {
  const { s, a } = encuentro();
  moverRelativo(s, a, 2, 'acercar');
  assert.equal(a.pos.x, 2);
  moverRelativo(s, a, 5, 'acercar');
  assert.equal(a.pos.x, 3);
  moverRelativo(s, a, 1, 'alejar');
  assert.equal(a.pos.x, 2);
});

test('corrupto y debilitante no se acumulan más allá del 25%', () => {
  const { s, a } = encuentro();
  a.stats.fue = 20;
  aplicarEstado(s, a, 'corrupto');
  aplicarEstado(s, a, 'debilitado', { statPct: { fue: -25 } });
  assert.equal(statEfectiva(a, 'fue'), 15);
});

test('empates de iniciativa', () => {
  const s = estadoInicial();
  s.combatientes.push(nuevoCombatiente({ iniciativa: 10 }), nuevoCombatiente({ iniciativa: 10 }));
  assert.equal(empates(s).length, 1);
});

test('store con deshacer', () => {
  const mem = new Map();
  const st = crearStore({ getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) });
  st.update((s) => (s.nombre = 'Emboscada'), { etiqueta: 'renombrar' });
  assert.equal(st.get().nombre, 'Emboscada');
  assert.equal(st.deshacer(), 'renombrar');
  assert.equal(st.get().nombre, 'Encuentro sin nombre');
  assert.ok(mem.has('arkenadia.combate.v1'));
});

test('retirar del orden durante su turno pasa al siguiente', async () => {
  const { retirarDelOrden } = await import('../src/js/state.js');
  const { s } = encuentro();
  retirarDelOrden(s, s.orden[0]);
  assert.equal(activo(s).nombre, 'Goblin');
  assert.equal(s.ronda, 1);
});
