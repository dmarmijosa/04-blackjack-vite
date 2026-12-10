import assert from 'node:assert/strict';
import test from 'node:test';

function elemento() {
  const handlers = new Map();
  return {
    children: [],
    classList: { add() {} },
    disabled: false,
    addEventListener(evento, handler) { handlers.set(evento, handler); },
    append(hijo) { this.children.push(hijo); },
    replaceChildren() { this.children = []; },
    click() {
      if (!this.disabled) handlers.get('click')?.();
    },
  };
}

test('la partida impide plantarse sin cartas y restaura los controles al reiniciar', async (contextoPrueba) => {
  const pedir = elemento();
  const detener = elemento();
  const nuevo = elemento();
  const jugador = elemento();
  const computadora = elemento();
  const marcador = [elemento(), elemento()];
  const dom = new Map([
    ['#btnPedir', pedir],
    ['#btnDetener', detener],
    ['#btnNuevo', nuevo],
    ['#jugador-cartas', jugador],
    ['#computadora-cartas', computadora],
  ]);

  globalThis.document = {
    querySelector: selector => dom.get(selector),
    querySelectorAll: () => marcador,
    createElement: elemento,
  };
  globalThis.alert = contextoPrueba.mock.fn();
  contextoPrueba.after(() => {
    delete globalThis.document;
    delete globalThis.alert;
  });
  contextoPrueba.mock.method(Math, 'random', () => 0.9999);
  contextoPrueba.mock.method(globalThis, 'setTimeout', callback => callback());

  await import('../src/blackjack/index.js');
  assert.equal(detener.disabled, true);
  detener.click();
  assert.equal(pedir.disabled, false);
  assert.equal(computadora.children.length, 0);

  pedir.click();
  assert.equal(jugador.children.length, 1);
  assert.equal(jugador.children[0].src, 'assets/cartas/KS.png');
  assert.equal(marcador[0].innerText, '10');
  assert.equal(detener.disabled, false);
  detener.click();
  assert.equal(pedir.disabled, true);
  assert.equal(detener.disabled, true);
  assert.equal(computadora.children.length, 1);
  assert.equal(globalThis.alert.mock.callCount(), 1);

  nuevo.click();
  assert.deepEqual(marcador.map(marcadorJugador => marcadorJugador.innerText), ['0', '0']);
  assert.deepEqual([jugador.children.length, computadora.children.length], [0, 0]);
  assert.equal(pedir.disabled, false);
  assert.equal(detener.disabled, true);
});
