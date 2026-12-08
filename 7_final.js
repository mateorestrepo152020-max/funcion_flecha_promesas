// ===================================================================
// 1. CONFIGURACIÓN INICIAL Y LOCALSTORAGE
// ===================================================================

const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputDocumento = document.getElementById("documento");
const inputCorreo = document.getElementById("correo");
const selectPrograma = document.getElementById("programa");
const inputObservaciones = document.getElementById("observaciones");
const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");

const errorNombre = document.getElementById("errorNombre");
const errorDocumento = document.getElementById("errorDocumento");
const errorCorreo = document.getElementById("errorCorreo");
const errorPrograma = document.getElementById("errorPrograma");

const estadoSistema = document.getElementById("estadoSistema");
const tablaAprendices = document.getElementById("tablaAprendices");
const contador = document.getElementById("contador");

// Cargar datos de LocalStorage o iniciar array vacío
let aprendices = JSON.parse(localStorage.getItem("aprendices")) || [];

const guardarEnLocalStorage = () => {
  localStorage.setItem("aprendices", JSON.stringify(aprendices));
};

// ===================================================================
// 2. RENDERIZAR TABLA Y ELIMINAR
// ===================================================================

const renderizarTabla = () => {
  tablaAprendices.innerHTML = aprendices
    .map(
      (aprendiz, indice) => `
    <tr>
      <td>${aprendiz.documento}</td>
      <td>${aprendiz.nombre}</td>
      <td>${aprendiz.correo}</td>
      <td>${aprendiz.programa}</td>
      <td>${aprendiz.modalidad}</td>
      <td><button onclick="eliminarAprendiz(${indice})">Eliminar</button></td>
    </tr>
  `
    )
    .join("");

  contador.textContent = aprendices.length;
};

const eliminarAprendiz = (indice) => {
  aprendices.splice(indice, 1);
  guardarEnLocalStorage();
  renderizarTabla();
};

renderizarTabla();

// ===================================================================
// 3. VALIDACIONES EN TIEMPO REAL
// ===================================================================

const validarNombre = () => {
  const valor = inputNombre.value.trim();
  if (valor.length < 3) {
    errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
    return false;
  }
  errorNombre.textContent = "";
  return true;
};

const validarDocumento = () => {
  const valor = inputDocumento.value.trim();
  if (!/^\d{6,12}$/.test(valor)) {
    errorDocumento.textContent = "El documento debe tener entre 6 y 12 números.";
    return false;
  }
  errorDocumento.textContent = "";
  return true;
};

const validarCorreo = () => {
  const valor = inputCorreo.value.trim();
  if (!valor.includes("@") || !valor.includes(".")) {
    errorCorreo.textContent = "Ingresa un correo electrónico válido.";
    return false;
  }
  errorCorreo.textContent = "";
  return true;
};

const validarPrograma = () => {
  if (selectPrograma.value === "") {
    errorPrograma.textContent = "Debes seleccionar un programa.";
    return false;
  }
  errorPrograma.textContent = "";
  return true;
};

inputNombre.addEventListener("input", validarNombre);
inputDocumento.addEventListener("input", validarDocumento);
inputCorreo.addEventListener("input", validarCorreo);
selectPrograma.addEventListener("change", validarPrograma);

// ===================================================================
// 4. CALLBACK + PROMESA PARA GUARDAR
// ===================================================================

const prepararRegistro = (nuevoAprendiz, callback) => {
  callback("Verificando datos del formulario...");

  setTimeout(() => {
    const datosLimpios = {
      nombre: nuevoAprendiz.nombre.trim(),
      documento: nuevoAprendiz.documento.trim(),
      correo: nuevoAprendiz.correo.trim().toLowerCase(),
      programa: nuevoAprendiz.programa,
      modalidad: nuevoAprendiz.modalidad,
      observaciones: nuevoAprendiz.observaciones.trim(),
    };

    callback(null, datosLimpios);
  }, 600);
};

const guardarAprendizPromesa = (datosAprendiz) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existe = aprendices.some((a) => a.documento === datosAprendiz.documento);

      if (existe) {
        reject("Error: Ya existe un aprendiz con ese documento.");
      } else {
        aprendices.push(datosAprendiz);
        guardarEnLocalStorage();
        resolve("Aprendiz registrado con éxito.");
      }
    }, 800);
  });
};

formRegistro.addEventListener("submit", (event) => {
  event.preventDefault();

  estadoSistema.textContent = "Validando...";
  estadoSistema.style.color = "gray";

  if (!validarNombre() || !validarDocumento() || !validarCorreo() || !validarPrograma()) {
    estadoSistema.textContent = "Corrige los errores antes de continuar.";
    estadoSistema.style.color = "red";
    return;
  }

  const modalidad = document.querySelector('input[name="modalidad"]:checked').value;

  prepararRegistro(
    {
      nombre: inputNombre.value,
      documento: inputDocumento.value,
      correo: inputCorreo.value,
      programa: selectPrograma.value,
      modalidad: modalidad,
      observaciones: inputObservaciones.value,
    },
    (error, datosLimpios) => {
      if (error) {
        estadoSistema.textContent = error;
        estadoSistema.style.color = "red";
        return;
      }

      guardarAprendizPromesa(datosLimpios)
        .then((mensajeExito) => {
          estadoSistema.textContent = mensajeExito;
          estadoSistema.style.color = "green";
          renderizarTabla();
          formRegistro.reset();
        })
        .catch((mensajeError) => {
          estadoSistema.textContent = mensajeError;
          estadoSistema.style.color = "red";
        });
    }
  );
});

// Botón extra para vaciar tanto el Array como el LocalStorage
btnLimpiarTodo.addEventListener("click", () => {
  aprendices = [];
  guardarEnLocalStorage();
  renderizarTabla();
  estadoSistema.textContent = "Todos los registros fueron eliminados.";
  estadoSistema.style.color = "orange";
});
