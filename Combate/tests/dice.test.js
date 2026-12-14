import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tirar, validar, unir, comando, dadoStat, roundHalfUp } from '../src/js/dice.js';

const fijo = (...vals) => {
  let i = 0;
  return () => vals[i++ % vals.length];
};

test('tira XdY y suma', () => {
  const r = tirar('2d6+3', fijo(4, 5));
  assert.equal(r.total, 12);
});

test('dY equivale a 1dY', () => {
  assert.equal(tirar('d20', fijo(17)).total, 17);
});

test('keep / drop', () => {
  assert.equal(tirar('4d6d1', fijo(1, 3, 5, 6)).total, 14);
  assert.equal(tirar('4d6dh1', fijo(1, 3, 5, 6)).total, 9);
  assert.equal(tirar('2d20k1', fijo(4, 15)).total, 15);
  assert.equal(tirar('2d20kl1', fijo(4, 15)).total, 4);
});

test('explosión', () => {
  assert.equal(tirar('1d6!', fijo(6, 6, 2)).total, 14);
  assert.equal(tirar('1d10!9', fijo(9, 3)).total, 12);
});

test('suma por dado y conteos', () => {
  assert.equal(tirar('4d6--2', fijo(1, 3, 5, 6)).total, 7);
  assert.equal(tirar('4d6>>4', fijo(1, 3, 5, 6)).total, 2);
  assert.equal(tirar('4d6<<3', fijo(1, 3, 5, 6)).total, 2);
});

test('comparación final', () => {
  const r = tirar('1d20+2>=15', fijo(13));
  assert.equal(r.tiradas[0].exito, true);
  assert.ok(validar('(1<2)*5'));
});

test('repeticiones y prefijos', () => {
  const r = tirar('6#4d6d1', fijo(3));
  assert.equal(r.tiradas.length, 6);
  assert.equal(tirar('s#1d4', fijo(2)).prefijo, 'spoiler');
});

test('límites de Rollem', () => {
  assert.match(validar('101d6'), /100/);
  assert.match(validar('1d1'), /una cara/);
  assert.match(validar('5+3'), /números sueltos/);
  assert.equal(validar('&5+3'), null);
  assert.match(validar('101#1d6'), /100/);
  assert.match(validar('1d20c15k1'), /crítico/);
});

test('fate y burning wheel', () => {
  assert.equal(tirar('4dF', fijo(1, 2, 3, 3)).total, 1);
  assert.equal(tirar('B3', fijo(4, 2, 6)).total, 2);
});

test('construcción de comandos', () => {
  assert.equal(unir('1d25', '1d5', '+3', '-2', ''), '1d25+1d5+3-2');
  assert.equal(unir('', '0'), '0');
  assert.equal(comando('5+3'), '&5+3');
  assert.equal(comando('1d20', { veces: 3 }), '3#1d20');
  assert.equal(dadoStat(1), '1');
  assert.equal(dadoStat(50, 38), '1d50c38');
  assert.equal(validar(comando(unir(dadoStat(1), '+2'))), null);
});

test('redondeo de las reglas (.5 hacia arriba)', () => {
  assert.equal(roundHalfUp(11.5), 12);
  assert.equal(roundHalfUp(11.4), 11);
});
