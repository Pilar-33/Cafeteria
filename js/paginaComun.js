import { actualizarContador } from './contador.js';

// Punto de entrada de las páginas que solo necesitan el contador global.
actualizarContador();

const botonMenu = document.querySelector('.nav-toggle');
const menu = document.querySelector('.header-nav');

function cerrarMenu() {
  menu.classList.remove('is-open');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}

botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('is-open');
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

menu.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', cerrarMenu);
});

document.addEventListener('click', (evento) => {
  if (!menu.contains(evento.target) && !botonMenu.contains(evento.target)) {
    cerrarMenu();
  }
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') cerrarMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) cerrarMenu();
});
