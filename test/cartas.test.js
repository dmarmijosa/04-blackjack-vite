import assert from 'node:assert/strict';
import test from 'node:test';
import { crearDeck, pedirCarta, valorCarta } from '../src/blackjack/usecases/index.js';

test('el mazo barajado contiene todas las cartas una sola vez', () => {
  const palos = ['C', 'D', 'H', 'S'];
  const figuras = ['A', 'J', 'Q', 'K'];
  const valores = [...Array.from({ length: 9 }, (_valorSinUsar, indiceValor) => indiceValor + 2), ...figuras];
  const esperado = new Set(palos.flatMap(palo => valores.map(valor => `${valor}${palo}`)));
  const mazo = crearDeck(palos, figuras);

  assert.equal(mazo.length, 52);
  assert.deepEqual(new Set(mazo), esperado);
  assert.notStrictEqual(crearDeck(palos, figuras), mazo);
});

test('pedir carta la retira del mazo y falla si está vacío', () => {
  const mazo = ['2C', 'AS'];
  assert.equal(pedirCarta(mazo), 'AS');
  assert.deepEqual(mazo, ['2C']);
  assert.throws(() => pedirCarta([]), /No hay cartas/);
});

test('conserva los valores del juego para números y figuras', () => {
  assert.equal(valorCarta('2C'), 2);
  assert.equal(valorCarta('10D'), 10);
  assert.equal(valorCarta('JH'), 10);
  assert.equal(valorCarta('QS'), 10);
  assert.equal(valorCarta('KC'), 10);
  assert.equal(valorCarta('AS'), 11);
});
