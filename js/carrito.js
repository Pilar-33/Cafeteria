import { CLAVE_CARRITO } from './config.js';

// Persistencia: el carrito se guarda como JSON en localStorage.
export function obtenerCarrito() {
  try {
    const datos = localStorage.getItem(CLAVE_CARRITO);
    if (!datos) return [];

    const carrito = JSON.parse(datos);
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    console.warn('No se pudo leer el carrito guardado:', error);
    return [];
  }
}

export function guardarCarrito(carrito) {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  } catch (error) {
    console.error('No se pudo guardar el carrito:', error);
  }
}

export function agregarProducto(producto) {
  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  return carrito;
}

export function eliminarProducto(id) {
  const idProducto = Number(id);
  const carrito = obtenerCarrito().filter((item) => item.id !== idProducto);
  guardarCarrito(carrito);
  return carrito;
}

export function cambiarCantidad(id, delta) {
  const idProducto = Number(id);
  const carrito = obtenerCarrito();
  const item = carrito.find((producto) => producto.id === idProducto);

  if (!item) return carrito;

  item.cantidad = Math.max(1, item.cantidad + delta);
  guardarCarrito(carrito);
  return carrito;
}

export function vaciarCarrito() {
  localStorage.removeItem(CLAVE_CARRITO);
}

export function cantidadTotal(carrito) {
  return carrito.reduce((total, item) => total + item.cantidad, 0);
}

export function totalCarrito(carrito) {
  return carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
}
