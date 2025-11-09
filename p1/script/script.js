function jugadaComputadora() {
    const opciones = ["piedra", "papel", "tijera"];
    const indice = Math.floor(Math.random() * 3);
    return opciones[indice];
  }
  
  function comparar(jugador, compu) {
    if (jugador === compu) return "Empate 😐";
  
    if (
      (jugador === "piedra" && compu === "tijera") ||
      (jugador === "papel" && compu === "piedra") ||
      (jugador === "tijera" && compu === "papel")
    ) {
      return "¡Ganaste! 🎉";
    } else {
      return "Perdiste 😢";
    }
  }
  
  function jugar(eleccion) {
    const compu = jugadaComputadora();
    const resultado = comparar(eleccion, compu);
  
    document.querySelectorAll("resultado").innerHTML = `
      <p><strong>Tu elección:</strong> ${eleccion}</p>
      <p><strong>Computadora:</strong> ${compu}</p>
      <h2>${resultado}</h2>
    `;
  }
  