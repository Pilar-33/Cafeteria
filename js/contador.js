import { CLAVE_CARRITO } from './config.js';
import { cantidadTotal, obtenerCarrito } from './carrito.js';

// Actualiza todos los contadores del carrito presentes en la página.
export function actualizarContador() {
  const total = cantidadTotal(obtenerCarrito());

  document.querySelectorAll('[data-contador-carrito]').forEach((elemento) => {
    elemento.textContent = String(total);
    elemento.setAttribute('aria-label', `${total} productos en el carrito`);
  });
}

// Sincroniza el contador si el carrito cambia desde otra pestaña.
window.addEventListener('storage', (evento) => {
  if (evento.key === CLAVE_CARRITO) actualizarContador();
});
