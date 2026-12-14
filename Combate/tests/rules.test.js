import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolverAtaque, rangoAtaque, critDesde, esCritico, tablaEsquive, dificultadEscape, comandoAtaque, comandoDesafio, separarBonos, distancia } from '../src/js/rules.js';
import { validar } from '../src/js/dice.js';

const def = (o = {}) => ({ valorCon: 20, natural: 5, bonosDados: 0, bonosFijos: 0, reaccion: 'defender', ...o });

test('ejemplo del reglamento: 35 contra 5 = 30', () => {
  const r = resolverAtaque({ stat: 'int', valorStat: 50, natural: 35, bonos: 0, tipo: 'normal' }, def({ valorCon: 50 }));
  assert.equal(r.dano, 30);
  assert.equal(r.critico, false);
});

test('crítico: 3/4 del dado sin bonos, +25% redondeado', () => {
  assert.equal(critDesde(50), 38);
  assert.ok(esCritico(45, 50));
  assert.ok(!esCritico(37, 50));
  // 45 de ataque contra 0 de defensa: 45 + 11 (11.25)
  const r = resolverAtaque({ stat: 'fue', valorStat: 50, natural: 45, bonos: 0, tipo: 'normal' }, def({ natural: 0, valorCon: 20 }));
  assert.equal(r.dano, 56);
});

test('cortante crítico +50%', () => {
  const r = resolverAtaque({ stat: 'fue', valorStat: 20, natural: 20, bonos: 0, tipo: 'cortante' }, def({ natural: 10 }));
  assert.equal(r.dano, 15);
});

test('fallo crítico con 1 natural', () => {
  const r = resolverAtaque({ stat: 'arc', valorStat: 20, natural: 1, bonos: 10, tipo: 'normal' }, def());
  assert.equal(r.falloCritico, true);
  assert.equal(r.dano, 0);
});

test('sacrificio: ataque completo si supera la defensa', () => {
  const r = resolverAtaque({ stat: 'fue', valorStat: 20, natural: 12, bonos: 0, tipo: 'normal', modo: 'sacrificio' }, def({ natural: 10 }));
  assert.equal(r.dano, 12);
  const r2 = resolverAtaque({ stat: 'fue', valorStat: 20, natural: 9, bonos: 0, tipo: 'normal', modo: 'sacrificio' }, def({ natural: 10 }));
  assert.equal(r2.dano, 0);
});

test('perforante y contundente ignoran 25% de la defensa', () => {
  const r = resolverAtaque({ stat: 'des', valorStat: 30, natural: 20, bonos: 0, tipo: 'perforante' }, def({ natural: 12 }));
  assert.equal(r.defensa, 9);
  assert.equal(r.dano, 11);
});

test('psíquico ignora bonos fijos', () => {
  const r = resolverAtaque({ stat: 'car', valorStat: 30, natural: 20, bonos: 0, tipo: 'psiquico' }, def({ natural: 5, bonosFijos: 10 }));
  assert.equal(r.dano, 15);
});

test('sobrearmadura: no se defiende, el sobrante se pierde, contundente +25%', () => {
  const r = resolverAtaque({ stat: 'fue', valorStat: 30, natural: 20, bonos: 0, tipo: 'contundente' }, def({ sobrearmadura: 10 }));
  assert.equal(r.danoSobrearmadura, 10);
  assert.equal(r.danoVida, 0);
});

test('esquive: tabla de resultados', () => {
  assert.equal(tablaEsquive(1).pct, 150);
  assert.equal(tablaEsquive(15).pct, 0);
  const r = resolverAtaque({ stat: 'fue', valorStat: 30, natural: 20, bonos: 0, tipo: 'normal' }, def({ reaccion: 'esquivar', esquive: 8 }));
  assert.equal(r.dano, 10);
  const r2 = resolverAtaque({ stat: 'fue', valorStat: 30, natural: 20, bonos: 0, tipo: 'normal' }, def({ reaccion: 'esquivar', esquive: 17 }));
  assert.equal(r2.esquivado, true);
});

test('defensa con 1 natural: sacrificio y pierde turno', () => {
  const r = resolverAtaque({ stat: 'fue', valorStat: 30, natural: 10, bonos: 0, tipo: 'normal' }, def({ natural: 1 }));
  assert.equal(r.defensorPierdeTurno, true);
  assert.equal(r.dano, 10);
});

test('anómalo x2 contra bestiario y efectos de tipo', () => {
  const r = resolverAtaque({ stat: 'arc', valorStat: 20, natural: 12, bonos: 0, tipo: 'anomalo' }, def({ natural: 2, bestiaOMaldito: true }));
  assert.equal(r.dano, 20);
  const t = resolverAtaque({ stat: 'arc', valorStat: 20, natural: 12, bonos: 0, tipo: 'toxico' }, def({ natural: 2 }));
  assert.equal(t.efectos[0].estado, 'envenenado');
});

test('rangos de ataque', () => {
  assert.equal(rangoAtaque('fue', 1).ok, true);
  assert.equal(rangoAtaque('fue', 2).ok, false);
  assert.equal(rangoAtaque('arc', 2).ok, true);
  assert.equal(rangoAtaque('des', 0).ok, false);
  assert.equal(rangoAtaque('des', 6).desafio.dificultad, 16);
  assert.equal(distancia({ x: 0, y: 0 }, { x: 2, y: 3 }, 'cuadricula'), 3);
  assert.equal(distancia({ x: 0, y: 0 }, { x: 2, y: 3 }, 'linea'), 2);
});

test('escape y comandos válidos para Rollem', () => {
  assert.equal(dificultadEscape(1), null);
  assert.equal(dificultadEscape(3), 15);
  assert.equal(comandoAtaque(25, ['+1d5', '+3']), '1d25c19+1d5+3');
  assert.equal(comandoDesafio(30, { desventaja: true }), '2d20kl1+3');
  for (const c of [comandoAtaque(25, ['+1d5']), comandoAtaque(1, ['+2']), comandoDesafio(5)]) assert.equal(validar(c.startsWith('1') && !c.includes('d') ? '&' + c : c), null);
  assert.deepEqual(separarBonos('1d5 + 3 - 1'), { dados: ['+1d5'], fijo: 2 });
});
