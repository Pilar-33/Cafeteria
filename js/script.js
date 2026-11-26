import './paginaComun.js';

async function iniciarPagina() {
  if (document.querySelector('#contenedor-productos')) {
    await import('./paginaProductos.js');
    return;
  }

  if (document.querySelector('#lista-carrito')) {
    await import('./paginaCarrito.js');
    return;
  }

  if (document.querySelector('#form-contacto')) {
    await import('./formulario.js');
    return;
  }

  if (document.querySelector('.contenedor-gracias')) {
    await import('./gracias.js');
  }
}

iniciarPagina();
