let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

const entrada = document.querySelector('#entrada');
const btnProbar = document.querySelector('#btnProbar');
const btnReiniciar = document.querySelector('#btnReiniciar');
const mensaje = document.querySelector('#mensaje');

function verificarNumero() {
  const numero = Number(entrada.value);
  intentos++;

  if (numero === numeroSecreto) {
    mensaje.textContent = `🎉 ¡Correcto! El número era ${numeroSecreto}. Lo lograste en ${intentos} intentos.`;
    mensaje.style.color = "green";
  } else if (numero < numeroSecreto) {
    mensaje.textContent = "🔼 El número secreto es mayor.";
    mensaje.style.color = "blue";
  } else if (numero > numeroSecreto) {
    mensaje.textContent = "🔽 El número secreto es menor.";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "⚠️ Ingresá un número válido.";
    mensaje.style.color = "orange";
  }

  entrada.value = "";
  entrada.focus();
}

function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  mensaje.textContent = "";
  entrada.value = "";
}

btnProbar.addEventListener('click', verificarNumero);
btnReiniciar.addEventListener('click', reiniciarJuego);
