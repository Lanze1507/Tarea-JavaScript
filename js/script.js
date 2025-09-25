// Mostrar / ocultar productos
document.getElementById("mostrarProductos").onclick = () => {
  document.getElementById("listaProductos").style.display = "flex";
};
document.getElementById("ocultarProductos").onclick = () => {
  document.getElementById("listaProductos").style.display = "none";
};

// Recargar
document.getElementById("recargar").onclick = () => location.reload();

// Agregar pan
document.getElementById("agregarPan").onclick = () => {
  const nuevo = document.createElement("article");
  nuevo.className = "pan";
  nuevo.innerHTML = "<h3>Nuevo pan</h3><p>Recien horneado</p>";
  document.getElementById("listaProductos").appendChild(nuevo);
};

// Eliminar último
document.getElementById("eliminarUltimo").onclick = () => {
  const lista = document.getElementById("listaProductos");
  if (lista.lastElementChild) lista.removeChild(lista.lastElementChild);
};

// Agregar / quitar texto
document.getElementById("agregarTexto").onclick = () => {
  const txt = document.getElementById("textoNuevo").value;
  if (txt) {
    const primero = document.querySelector(".pan p");
    primero.textContent = txt;
  }
};
document.getElementById("quitarTexto").onclick = () => {
  const primero = document.querySelector(".pan p");
  primero.textContent = "";
};

// Aplicar / remover estilo
document.getElementById("aplicarEstilo").onclick = () => {
  const id = document.getElementById("idTarget").value;
  const target = document.querySelector(`.pan[data-id='${id}']`);
  if (target) target.classList.add("estilizado");
};
document.getElementById("removerEstilo").onclick = () => {
  const id = document.getElementById("idTarget").value;
  const target = document.querySelector(`.pan[data-id='${id}']`);
  if (target) target.classList.remove("estilizado");
};

// Seleccionar todos / por tag
document.getElementById("seleccionarTodos").onclick = () => {
  const todos = document.querySelectorAll(".pan");
  todos.forEach(el => (el.style.background = "#e6ffe6"));
};
document.getElementById("seleccionarPorTag").onclick = () => {
  const arts = document.getElementsByTagName("article");
  for (let art of arts) art.style.background = "#e6f0ff";
};

// Validar edad
document.getElementById("validarEdad").onclick = () => {
  const edad = document.getElementById("edad").value;
  const res = document.getElementById("resultadoValidacion");
  if (isNaN(edad) || edad.trim() === "") {
    res.textContent = "❌ Ingresa un número válido";
    return;
  }
  if (parseInt(edad) >= 6) {
    res.textContent = "✔ Puedes comprar pan dulce";
  } else {
    res.textContent = "❌ Debes ser mayor de 6 años";
  }
};

// Provocar error
document.getElementById("provocarError").onclick = () => {
  try {
    let x = y + 1; // y no está definida
  } catch (err) {
    document.getElementById("errorMsg").textContent = "Error capturado: " + err.message;
  }
};
