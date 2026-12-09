import {
  crearDeck,
  pedirCarta,
  valorCarta,
  turnoComputadora,
  crearCartaHTML,
} from './usecases/index.js';

const tipos = ['C', 'D', 'H', 'S'];
const especiales = ['A', 'J', 'Q', 'K'];

const btnPedir = document.querySelector('#btnPedir');
const btnDetener = document.querySelector('#btnDetener');
const btnNuevo = document.querySelector('#btnNuevo');
const divCartasJugador = document.querySelector('#jugador-cartas');
const divCartasComputadora = document.querySelector('#computadora-cartas');
const [puntosHTMLJugador, puntosHTMLComputadora] = document.querySelectorAll('h1 small');

let deck;
let puntosJugador;

function iniciarPartida() {
  deck = crearDeck(tipos, especiales);
  puntosJugador = 0;
  puntosHTMLJugador.innerText = '0';
  puntosHTMLComputadora.innerText = '0';
  divCartasJugador.replaceChildren();
  divCartasComputadora.replaceChildren();
  btnPedir.disabled = false;
  btnDetener.disabled = true;
}

function terminarTurno() {
  if (puntosJugador === 0 || btnPedir.disabled) return;

  btnPedir.disabled = true;
  btnDetener.disabled = true;
  turnoComputadora(puntosJugador, puntosHTMLComputadora, divCartasComputadora, deck);
}

btnPedir.addEventListener('click', () => {
  if (btnPedir.disabled) return;

  const carta = pedirCarta(deck);
  puntosJugador += valorCarta(carta);
  puntosHTMLJugador.innerText = String(puntosJugador);
  divCartasJugador.append(crearCartaHTML(carta));

  if (puntosJugador >= 21) {
    terminarTurno();
  } else {
    btnDetener.disabled = false;
  }
});

btnDetener.addEventListener('click', terminarTurno);
btnNuevo.addEventListener('click', iniciarPartida);
iniciarPartida();
