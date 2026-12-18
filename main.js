// 1. MENÚ HAMBURGUESA //
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("active");

        const abierto = mainNav.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", abierto);
        menuToggle.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );

        menuToggle.textContent = abierto ? "✕" : "☰";
    });
}


// 2. BÚSQUEDA Y FILTRO DE PRENDAS //
const buscador = document.getElementById("search-inicio");
const filtro = document.getElementById("filtro");

const productos = document.querySelectorAll(".product-card");

function aplicarFiltros() {
    const texto = buscador
        ? buscador.value.toLowerCase().trim()
        : "";

    const categoriaSeleccionada = filtro
        ? filtro.value
        : "todos";

    productos.forEach(function (producto) {
        const contenido = producto.textContent.toLowerCase();
        const categoria = producto.dataset.categoria || "";

        const coincideBusqueda = contenido.includes(texto);

        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            categoria === categoriaSeleccionada;

        producto.style.display =
            coincideBusqueda && coincideCategoria ? "" : "none";
    });
}


// Activar búsqueda
if (buscador) {
    buscador.addEventListener("input", aplicarFiltros);
}


// Activar filtro por categoría
if (filtro) {
    filtro.addEventListener("change", aplicarFiltros);
}

// 3. CARRITO DE COMPRAS //

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const carritoContenedor = document.getElementById("carrito-contenido");
const carritoTotal = document.getElementById("carrito-total");
const carritoCantidad = document.getElementById("carrito-cantidad");
const carritoBoton = document.getElementById("abrir-carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const carritoVentana = document.getElementById("carrito");


// Guardar carrito
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


// Agregar productos con selección de talla
document.querySelectorAll(".agregar-carrito").forEach(function(boton) {
    boton.addEventListener("click", function() {

        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        const tarjeta = boton.closest(".product-card");
        const selectorTalla = tarjeta.querySelector(".talla-producto");
        const talla = selectorTalla.value;

        // Verificar que se haya seleccionado una talla
        if (talla === "") {
            alert("Por favor, selecciona una talla antes de agregar la prenda.");
            return;
        }

        // Buscar si ya existe la misma prenda con la misma talla
        const productoExistente = carrito.find(function(producto) {
            return producto.nombre === nombre && producto.talla === talla;
        });

        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push({
                nombre: nombre,
                precio: precio,
                talla: talla,
                cantidad: 1
            });
        }

        guardarCarrito();
        mostrarCarrito();

        alert(nombre + " (talla " + talla + ") se agregó al carrito.");
    });
});


// Mostrar productos del carrito
function mostrarCarrito() {

    if (!carritoContenedor || !carritoTotal) return;

    carritoContenedor.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach(function(producto, indice) {

        const subtotal = producto.precio * producto.cantidad;

        total += subtotal;
        cantidadTotal += producto.cantidad;

        const elemento = document.createElement("div");

        elemento.classList.add("producto-carrito");

       elemento.innerHTML = `
    <p><strong>${producto.nombre}</strong></p>
    <p>Talla: ${producto.talla}</p>
    <p>Precio: $${producto.precio.toLocaleString("es-MX")}</p>
            <div>
                <button type="button" class="disminuir" data-indice="${indice}">−</button>
                <span>${producto.cantidad}</span>
                <button type="button" class="aumentar" data-indice="${indice}">+</button>
                <button type="button" class="eliminar" data-indice="${indice}">Eliminar</button>
            </div>
            <p>Subtotal: $${subtotal.toLocaleString("es-MX")}</p>
        `;

        carritoContenedor.appendChild(elemento);
    });

    carritoTotal.textContent = "$" + total.toLocaleString("es-MX");

    if (carritoCantidad) {
        carritoCantidad.textContent = cantidadTotal;
    }

    // Aumentar cantidad
    document.querySelectorAll(".aumentar").forEach(function(boton) {
        boton.addEventListener("click", function() {
            const indice = Number(boton.dataset.indice);
            carrito[indice].cantidad++;
            guardarCarrito();
            mostrarCarrito();
        });
    });

    // Disminuir cantidad
    document.querySelectorAll(".disminuir").forEach(function(boton) {
        boton.addEventListener("click", function() {
            const indice = Number(boton.dataset.indice);

            carrito[indice].cantidad--;

            if (carrito[indice].cantidad <= 0) {
                carrito.splice(indice, 1);
            }

            guardarCarrito();
            mostrarCarrito();
        });
    });

    // Eliminar productos
    document.querySelectorAll(".eliminar").forEach(function(boton) {
        boton.addEventListener("click", function() {
            const indice = Number(boton.dataset.indice);
            carrito.splice(indice, 1);
            guardarCarrito();
            mostrarCarrito();
        });
    });
}


// Abrir y cerrar carrito
if (carritoBoton && carritoVentana) {
    carritoBoton.addEventListener("click", function() {
        carritoVentana.classList.add("activo");
    });
}

if (cerrarCarrito && carritoVentana) {
    cerrarCarrito.addEventListener("click", function() {
        carritoVentana.classList.remove("activo");
    });
}


// Mostrar carrito al cargar la página
mostrarCarrito();