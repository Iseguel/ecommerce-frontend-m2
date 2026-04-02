// ---- Array de productos ----
var productos = [
  {
    id: 1,
    nombre: "Box_01",
    precio: 12990,
    imagen: "assets/img/Box_01.png",
    descripcion:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: 2,
    nombre: "Box_02",
    precio: 15990,
    imagen: "assets/img/Box_02.png",
    descripcion:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    id: 3,
    nombre: "Box_03",
    precio: 9990,
    imagen: "assets/img/Box_03.png",
    descripcion:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 4,
    nombre: "Box_04",
    precio: 18990,
    imagen: "assets/img/Box_04.png",
    descripcion:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
];

// ---- Funciones del carrito (localStorage) ----

// Obtener carrito desde localStorage
function obtenerCarrito() {
  var carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado) {
    return JSON.parse(carritoGuardado);
  }
  return [];
}

// Guardar carrito en localStorage
function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Contar total de items en el carrito
function contarItems() {
  var carrito = obtenerCarrito();
  var total = 0;
  for (var i = 0; i < carrito.length; i++) {
    total = total + carrito[i].cantidad;
  }
  return total;
}

// Actualizar el badge del carrito en el navbar
function actualizarBadge() {
  var badge = document.querySelector("#cart-badge");
  if (badge) {
    var cantidad = contarItems();
    badge.textContent = cantidad;
    // Mostrar u ocultar el badge
    if (cantidad > 0) {
      badge.style.display = "inline-block";
    } else {
      badge.style.display = "none";
    }
  }
}

// Agregar producto al carrito
function agregarAlCarrito(id, nombre, precio, imagen) {
  var carrito = obtenerCarrito();
  // Buscar si el producto ya existe en el carrito
  var encontrado = false;
  for (var i = 0; i < carrito.length; i++) {
    if (carrito[i].id === id) {
      carrito[i].cantidad = carrito[i].cantidad + 1;
      encontrado = true;
      break;
    }
  }
  // Si no existe, agregarlo
  if (!encontrado) {
    carrito.push({
      id: id,
      nombre: nombre,
      precio: precio,
      imagen: imagen,
      cantidad: 1,
    });
  }
  guardarCarrito(carrito);
  actualizarBadge();
  // Mostrar alerta
  mostrarAlerta("✓ " + nombre + " agregado al carrito");
}

// Eliminar un producto del carrito
function eliminarDelCarrito(id) {
  var carrito = obtenerCarrito();
  var carritoNuevo = [];
  for (var i = 0; i < carrito.length; i++) {
    if (carrito[i].id !== id) {
      carritoNuevo.push(carrito[i]);
    }
  }
  guardarCarrito(carritoNuevo);
  actualizarBadge();
  renderizarCarrito();
}

// Vaciar el carrito completo
function vaciarCarrito() {
  localStorage.removeItem("carrito");
  actualizarBadge();
  renderizarCarrito();
}

// Formatear precio con punto de miles
function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-CL");
}

// Mostrar alerta temporal
function mostrarAlerta(mensaje) {
  // Crear el elemento de alerta
  var alerta = document.createElement("div");
  alerta.className = "alert-carrito";
  alerta.textContent = mensaje;
  document.body.appendChild(alerta);
  // Mostrar con animación
  setTimeout(function () {
    alerta.classList.add("show");
  }, 10);
  // Ocultar después de 2 segundos
  setTimeout(function () {
    alerta.classList.remove("show");
    setTimeout(function () {
      document.body.removeChild(alerta);
    }, 300);
  }, 2000);
}

// ---- Funcionalidad de la página de DETALLE ----

function cargarDetalle() {
  var contenedor = document.querySelector("#product-detail");
  if (!contenedor) return;

  // Obtener el id del producto desde la URL
  var params = new URLSearchParams(window.location.search);
  var idProducto = parseInt(params.get("id"));

  // Buscar el producto en el array
  var producto = null;
  for (var i = 0; i < productos.length; i++) {
    if (productos[i].id === idProducto) {
      producto = productos[i];
      break;
    }
  }

  // Si no se encuentra el producto, mostrar mensaje
  if (!producto) {
    contenedor.innerHTML =
      '<div class="text-center py-5">' +
      '<i class="bi bi-exclamation-triangle display-1 text-warning"></i>' +
      "<h3 class='mt-3'>Producto no encontrado</h3>" +
      '<a href="index.html" class="btn btn-primary mt-3">' +
      '<i class="bi bi-arrow-left me-1"></i>Volver al inicio</a>' +
      "</div>";
    return;
  }

  // Generar el HTML del detalle
  contenedor.innerHTML =
    '<div class="row g-4 align-items-center">' +
    '  <div class="col-12 col-md-6">' +
    '    <img src="' +
    producto.imagen +
    '" class="img-fluid rounded" alt="' +
    producto.nombre +
    '" id="detail-image" />' +
    "  </div>" +
    '  <div class="col-12 col-md-6">' +
    '    <h2 id="detail-name">' +
    producto.nombre +
    "</h2>" +
    '    <p class="product-price-detail" id="detail-price">' +
    formatearPrecio(producto.precio) +
    "</p>" +
    '    <p id="detail-description">' +
    producto.descripcion +
    "</p>" +
    '    <button class="btn btn-primary btn-lg" id="btn-agregar-detalle"' +
    '      data-id="' +
    producto.id +
    '"' +
    '      data-nombre="' +
    producto.nombre +
    '"' +
    '      data-precio="' +
    producto.precio +
    '"' +
    '      data-imagen="' +
    producto.imagen +
    '">' +
    '      <i class="bi bi-cart-plus me-2"></i>Agregar al carrito' +
    "    </button>" +
    '    <a href="index.html" class="btn btn-outline-secondary btn-lg ms-2" id="btn-volver-inicio">' +
    '      <i class="bi bi-arrow-left me-1"></i>Volver' +
    "    </a>" +
    "  </div>" +
    "</div>";

  // Agregar evento al botón de agregar
  var btnAgregar = document.querySelector("#btn-agregar-detalle");
  btnAgregar.addEventListener("click", function () {
    var id = parseInt(this.getAttribute("data-id"));
    var nombre = this.getAttribute("data-nombre");
    var precio = parseInt(this.getAttribute("data-precio"));
    var imagen = this.getAttribute("data-imagen");
    agregarAlCarrito(id, nombre, precio, imagen);
  });
}

// ---- Funcionalidad de la página del CARRITO ----

function renderizarCarrito() {
  var contenedor = document.querySelector("#cart-container");
  if (!contenedor) return;

  var carrito = obtenerCarrito();
  var resumen = document.querySelector("#cart-summary");

  // Si el carrito está vacío
  if (carrito.length === 0) {
    contenedor.innerHTML =
      '<div class="text-center py-5" id="cart-empty">' +
      '<i class="bi bi-cart-x display-1"></i>' +
      "<h3 class='mt-3'>Tu carrito está vacío</h3>" +
      "<p>Agrega productos desde nuestra tienda.</p>" +
      '<a href="index.html" class="btn btn-primary mt-2">' +
      '<i class="bi bi-shop me-1"></i>Ir a la tienda</a>' +
      "</div>";
    if (resumen) {
      resumen.classList.add("d-none");
    }
    return;
  }

  // Generar la tabla del carrito
  var html =
    '<div class="table-responsive">' +
    '<table class="table align-middle" id="cart-table">' +
    "  <thead>" +
    "    <tr>" +
    "      <th>Producto</th>" +
    "      <th>Precio</th>" +
    "      <th>Cantidad</th>" +
    "      <th>Subtotal</th>" +
    "      <th></th>" +
    "    </tr>" +
    "  </thead>" +
    "  <tbody>";

  var total = 0;
  for (var i = 0; i < carrito.length; i++) {
    var item = carrito[i];
    var subtotal = item.precio * item.cantidad;
    total = total + subtotal;

    html +=
      "    <tr>" +
      "      <td>" +
      '        <div class="d-flex align-items-center">' +
      '          <img src="' +
      item.imagen +
      '" alt="' +
      item.nombre +
      '" class="cart-item-img me-3" />' +
      "          <span>" +
      item.nombre +
      "</span>" +
      "        </div>" +
      "      </td>" +
      "      <td>" +
      formatearPrecio(item.precio) +
      "</td>" +
      "      <td>" +
      item.cantidad +
      "</td>" +
      "      <td>" +
      formatearPrecio(subtotal) +
      "</td>" +
      "      <td>" +
      '        <button class="btn btn-outline-danger btn-sm btn-eliminar" data-id="' +
      item.id +
      '">' +
      '          <i class="bi bi-trash"></i>' +
      "        </button>" +
      "      </td>" +
      "    </tr>";
  }

  html += "  </tbody></table></div>";
  contenedor.innerHTML = html;

  // Mostrar resumen con total
  if (resumen) {
    resumen.classList.remove("d-none");
    var totalElement = document.querySelector("#cart-total");
    if (totalElement) {
      totalElement.textContent = formatearPrecio(total);
    }
  }

  // Agregar eventos a los botones de eliminar
  var botonesEliminar = document.querySelectorAll(".btn-eliminar");
  for (var j = 0; j < botonesEliminar.length; j++) {
    botonesEliminar[j].addEventListener("click", function () {
      var id = parseInt(this.getAttribute("data-id"));
      eliminarDelCarrito(id);
    });
  }
}

// ---- Eventos de los botones "Agregar" en la página HOME ----

function inicializarBotonesAgregar() {
  var botones = document.querySelectorAll(".btn-agregar");
  for (var i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      var id = parseInt(this.getAttribute("data-id"));
      var nombre = this.getAttribute("data-nombre");
      var precio = parseInt(this.getAttribute("data-precio"));
      var imagen = this.getAttribute("data-imagen");
      agregarAlCarrito(id, nombre, precio, imagen);
    });
  }
}

// ---- Eventos del carrito (vaciar y finalizar) ----

function inicializarEventosCarrito() {
  var btnVaciar = document.querySelector("#btn-vaciar-carrito");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", function () {
      if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
        vaciarCarrito();
      }
    });
  }

  var btnFinalizar = document.querySelector("#btn-finalizar-compra");
  if (btnFinalizar) {
    btnFinalizar.addEventListener("click", function () {
      alert("¡Gracias por tu compra! (Simulación)");
      vaciarCarrito();
    });
  }
}

// ---- Formulario de contacto ----

function inicializarFormContacto() {
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("¡Mensaje enviado! (Simulación) Nos contactaremos contigo pronto.");
      form.reset();
    });
  }
}

// ---- Inicialización general al cargar la página ----

document.addEventListener("DOMContentLoaded", function () {
  // Siempre actualizar el badge del carrito
  actualizarBadge();

  // Inicializar según la página actual
  inicializarBotonesAgregar();
  cargarDetalle();
  renderizarCarrito();
  inicializarEventosCarrito();
  inicializarFormContacto();
});
