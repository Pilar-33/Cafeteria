// Rutas y utilidades comunes. Se calculan desde la ubicación del módulo para
// que funcionen tanto en la raíz como en /pages y en GitHub Pages (subcarpeta).
const urlBase = new URL('../', import.meta.url);

export const RUTA_PRODUCTOS = new URL('data/productos.json', urlBase).href;
export const CLAVE_CARRITO = 'tierraytueste_carrito';

export function urlRecurso(ruta) {
  return new URL(ruta, urlBase).href;
}

export function formatoPrecio(precio) {
  return `$${new Intl.NumberFormat('es-AR').format(precio)} ARS`;
}
