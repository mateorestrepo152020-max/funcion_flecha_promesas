const formCallback2 = document.getElementById("formCallback2");
const inputTarea = document.getElementById("tarea");
const selectPrioridad = document.getElementById("prioridad");
const resultadoCallback2 = document.getElementById("resultadoCallback2");

function procesarTarea(tarea, prioridad, callback) {
  setTimeout(() => {
    const tareaLimpia = tarea.trim();
    if (tareaLimpia === "") {
      callback("Escribe una tarea antes de continuar.", "red");
    } else if (prioridad === "alta") {
      callback("URGENTE: " + tareaLimpia, "orange");
    } else {
      callback("NORMAL: " + tareaLimpia, "green");
    }
  }, 1000);
}

formCallback2.addEventListener("submit", (event) => {
  event.preventDefault();
  resultadoCallback2.textContent = "Procesando tarea...";
  resultadoCallback2.style.color = "gray";

  procesarTarea(
    inputTarea.value,
    selectPrioridad.value,
    (mensaje, color) => {
      resultadoCallback2.textContent = mensaje;
      resultadoCallback2.style.color = color;
    }
  );
});
