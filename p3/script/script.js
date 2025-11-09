const inputTarea = document.querySelector('#inputTarea');
const btnAgregar = document.querySelector('#btnAgregar');
const lista = document.querySelector('#lista');

let tareas = [];

function agregarTarea() {
  const texto = inputTarea.value.trim();
  if (texto === "") return;
  tareas.push({ texto, hecha: false });
  inputTarea.value = "";
  dibujar();
}

function dibujar() {
  lista.innerHTML = "";
  tareas.forEach((tarea, i) => {
    const li = document.createElement('li');
    li.textContent = tarea.texto;

    if (tarea.hecha) li.classList.add('hecha');
    li.addEventListener('click', () => toggleHecha(i));

    const btnX = document.createElement('button');
    btnX.textContent = "❌";
    btnX.addEventListener('click', e => {
      e.stopPropagation();
      eliminarTarea(i);
    });

    li.appendChild(btnX);
    lista.appendChild(li);
  });
}

function toggleHecha(i) {
  tareas[i].hecha = !tareas[i].hecha;
  dibujar();
}

function eliminarTarea(i) {
  tareas.splice(i, 1);
  dibujar();
}

btnAgregar.addEventListener('click', agregarTarea);
