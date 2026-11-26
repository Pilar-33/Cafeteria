import { RUTA_PRODUCTOS } from './config.js';

// Obtiene el catálogo exclusivamente desde el archivo JSON mediante Fetch API.
export async function obtenerProductos() {
  const respuesta = await fetch(RUTA_PRODUCTOS);

  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar el catálogo (HTTP ${respuesta.status}).`);
  }

  const productos = await respuesta.json();

  if (!Array.isArray(productos)) {
    throw new Error('El archivo de productos no tiene un formato válido.');
  }

  return productos;
}
