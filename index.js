//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado);
    }
    return [];
}


//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


//Al hacer click en un clickeable puedo obtener si su padre es de tipo hamburguesa, bebida o
//tragos y sacar los datos de ahi para utilizarlos y crearle un id con el nombre (elimino espacios, 
// lo pongo en lowerCase y pongo un - por el espacio)
function crearProductoDesdeElemento(clickeable) {

    let contenedor = clickeable.closest('.li-hamburguesa, .li-bebida, .li-tragos');

    if (!contenedor) return null;

    const nombreProducto = contenedor.querySelector('.nombre-producto').innerText;
    const precioTexto = contenedor.querySelector('.precio-producto').innerText;
    const precio = parseInt(precioTexto.replace('$', ''));

    return {
        id: nombreProducto.toLowerCase().replace(/\s+/g, '-'),
        nombre: nombreProducto,
        precio: precio
    };
}


//Obtengo el elemento clickeado (y sus datos con la funcion de crearProductoDesdeElemento), obtengo el carrito.
//Busco si el producto existe en el carrito, si es asi aumento la cantidad (por referencia se modifica carrito),
//sino lo agrego con cantidad 1
function sumarAlCarrito(e) {
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    
    const producto = crearProductoDesdeElemento(elementoClickeado);
    if (!producto) return;
    let carrito = obtenerCarrito();
    
    const productoExistente = carrito.find(item => item.id === producto.id);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }
    
    console.log("Carrito actualizado:", carrito);
    guardarCarrito(carrito);
    alert(`Un/una: ${producto.nombre} fue agregado al carrito`);
}


//Obtengo el elemento clickeado y el carrito y verifico si el carrito esta vacio.
//Agarro el producto clickeado y me fijo si existe en el carrito, si no existe aviso q no existe,
//si existe y hay mas de 1 (cantidad > 1) le resto la cantidad en 1, sino busco su indice y lo saco
//con splice. Guardo el carrito actualizado.
function restarDelCarrito(e) {
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
        let elementoClickeado = e.target;
    
    let carrito = obtenerCarrito();    
    if (carrito.length === 0) {
        alert("No hay ningun producto guardado en el carrito");
        return;
    }
    
    const producto = crearProductoDesdeElemento(elementoClickeado);
    if (!producto) return;
    
    const productoExistente = carrito.find(item => item.id === producto.id);
    
    if (!productoExistente) {
        alert(`No hay mas ${producto.nombre} en el carrito`);
        return;
    }
    
    if (productoExistente.cantidad > 1) {
        productoExistente.cantidad -= 1;
        alert(`Un/una: ${producto.nombre} fue eliminado del carrito`);
    } else {
        const index = carrito.findIndex(item => item.id === producto.id);
        carrito.splice(index, 1);
        alert(`Un/una: ${producto.nombre} fue eliminado del carrito`);
    }
    
    console.log("Carrito actualizado:", carrito);
    guardarCarrito(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => {
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});