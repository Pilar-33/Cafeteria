import { agregarProducto } from './carrito.js';
import { actualizarContador } from './contador.js';
import { renderizarTarjetas } from './tarjetas.js';
import { obtenerProductos } from './servicioProductos.js';
import { mostrarMensaje } from './modal.js';

const contenedor = document.querySelector('#contenedor-productos');
const estado = document.querySelector('#estado-productos');

let productos = [];

async function iniciar() {
  estado.textContent = 'Cargando productos…';
  estado.hidden = false;

  try {
    productos = await obtenerProductos();
    renderizarTarjetas(productos, contenedor);
    estado.hidden = true;
  } catch (error) {
    console.error('Error al cargar productos:', error);
    estado.textContent = 'No pudimos cargar los productos. Intentá recargar la página.';
    estado.classList.add('estado-error');
  }
}

// Delegación de eventos: funciona aunque las tarjetas se creen después.
contenedor.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-id-producto]');
  if (!boton) return;

  const producto = productos.find((item) => String(item.id) === boton.dataset.idProducto);
  if (!producto) return;

  agregarProducto(producto);
  actualizarContador();
  mostrarMensaje({
    mensaje: `¡${producto.nombre} agregado al carrito!`,
    duracion: 2500
  });
});

actualizarContador();
iniciar();
