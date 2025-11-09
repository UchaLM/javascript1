const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');
const resultado = document.querySelector('#resultado');
const botones = document.querySelectorAll('button');

function calcular(operacion) {
  const a = Number(num1.value);
  const b = Number(num2.value);

  if (isNaN(a) || isNaN(b)) {
    resultado.textContent = "Por favor, ingresa números válidos.";
    return;
  }

  let res;
  switch (operacion) {
    case 'sumar': res = a + b; break;
    case 'restar': res = a - b; break;
    case 'multiplicar': res = a * b; break;
    case 'dividir':
      res = b !== 0 ? a / b : "Error: división por cero";
      break;
  }

  resultado.textContent = `Resultado: ${res}`;
}

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const operacion = boton.dataset.op;
    calcular(operacion);
  });
});
