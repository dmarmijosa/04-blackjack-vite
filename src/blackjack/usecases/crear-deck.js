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

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
};
