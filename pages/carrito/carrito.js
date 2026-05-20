//Obtiene el carrito del localStorage y lo parsea, sino devuelve un array vacio
function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado);
    }
    return [];
}

//Transforma el objeto carrito en string y lo guarda en el localStorage
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

//Busca la tabla en el html y el carrito en el localStorage, 
// quito los elementos de la tabla (para que no haya duplicados)
// (menos la primer fila) y le carga los productos de nuevo y el total
function cargarProductosCarrito() {
    let tabla = document.getElementById("tabla-carrito");
    let carrito = obtenerCarrito();

    while (tabla.rows.length > 1) {
        tabla.deleteRow(1);
    }

    let total = 0;

    carrito.forEach(producto => {
        if (producto.cantidad > 0) {
            let fila = tabla.insertRow();

            let celdaNombre = fila.insertCell(0);
            celdaNombre.textContent = producto.nombre;

            let celdaCantidad = fila.insertCell(1);
            celdaCantidad.textContent = producto.cantidad;

            let celdaPrecio = fila.insertCell(2);
            celdaPrecio.textContent = `$${producto.precio}`;

            total += producto.precio * producto.cantidad;
        }
    });

    const valorFinalElement = document.getElementById("valor-final");
    if (total === 0) {
        valorFinalElement.textContent = "El valor final a pagar es de: $0";
    } else {
        valorFinalElement.textContent = `El valor final a pagar es de: $${total}`;
    }
}


//Saca el carrito del localStorage y vuelve a cargar los productos (osea queda el valor en 0)
function limpiarCarrito() {
    localStorage.removeItem("carrito");
    cargarProductosCarrito();
    alert("Carrito limpiado correctamente");
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () => {
    cargarProductosCarrito();
    const btnLimpiar = document.querySelector(".btn-limpiar-carrito");
    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", limpiarCarrito);
    }
});