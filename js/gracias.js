const esCompra = new URLSearchParams(window.location.search).has('compra');

if (esCompra) {
  document.querySelector('.contenedor-gracias h1').textContent = '¡Compra confirmada!';
  document.querySelector('.contenedor-gracias .parrafo').textContent =
    'Gracias por tu pedido en Tierra & Tueste. Estamos preparando tus cafés y te avisaremos cuando estén listos.';

  const enlace = document.querySelector('.contenedor-gracias .btn-volver');
  enlace.textContent = 'Ver Productos';
  enlace.href = './productos.html';
}
