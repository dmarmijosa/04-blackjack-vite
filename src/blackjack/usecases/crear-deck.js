/**
 * Crea y baraja un mazo nuevo sin modificar los palos ni las figuras.
 * @param {string[]} tiposDeCarta
 * @param {string[]} tiposEspeciales
 * @returns {string[]}
 */
export const crearDeck = (tiposDeCarta, tiposEspeciales) => {
  if (!Array.isArray(tiposDeCarta) || tiposDeCarta.length === 0) {
    throw new Error('tiposDeCarta es obligatorio como un arreglo de string');
  }

  if (!Array.isArray(tiposEspeciales) || tiposEspeciales.length === 0) {
    throw new Error('tiposEspeciales es obligatorio como un arreglo de string');
  }

  const deck = [];
  for (const tipo of tiposDeCarta) {
    for (let valor = 2; valor <= 10; valor++) {
      deck.push(`${valor}${tipo}`);
    }
    for (const valor of tiposEspeciales) {
      deck.push(`${valor}${tipo}`);
    }
  }

  for (let indiceActual = deck.length - 1; indiceActual > 0; indiceActual--) {
    const indiceAleatorio = Math.floor(Math.random() * (indiceActual + 1));
    [deck[indiceActual], deck[indiceAleatorio]] = [deck[indiceAleatorio], deck[indiceActual]];
  }

  return deck;
};
