import {
  cambiarCantidad,
  eliminarProducto,
  obtenerCarrito,
  totalCarrito,
  vaciarCarrito
} from './carrito.js';
import { actualizarContador } from './contador.js';
import { formatoPrecio, urlRecurso } from './config.js';
import { confirmar, mostrarMensaje } from './modal.js';

const lista = document.querySelector('#lista-carrito');
const vistaVacia = document.querySelector('#carrito-vacio');
const vistaContenido = document.querySelector('#carrito-contenido');
const total = document.querySelector('#total-carrito');
const botonVaciar = document.querySelector('#vaciar-carrito');
const botonFinalizar = document.querySelector('#finalizar-compra');

function crearIconoBasura() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const trazos = [
    'M3 6h18',
    'M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2',
    'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
    'M10 11v6',
    'M14 11v6'
  ];

  trazos.forEach((trazo) => {
    const linea = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    linea.setAttribute('d', trazo);
    svg.appendChild(linea);
  });

  return svg;
}

function crearItem(item) {
  const articulo = document.createElement('article');
  articulo.className = 'item-carrito';

  const imagen = document.createElement('img');
  imagen.className = 'img-item-carrito';
  imagen.src = urlRecurso(item.imagen);
  imagen.alt = `Imagen de ${item.nombre}`;

  const detalle = document.createElement('div');
  detalle.className = 'detalle-item';

  const nombre = document.createElement('h3');
  nombre.className = 'nombre-item';
  nombre.textContent = item.nombre;

  const unitario = document.createElement('p');
  unitario.className = 'precio-unitario';
  unitario.textContent = `Precio unitario: ${formatoPrecio(item.precio)}`;

  const controles = document.createElement('div');
  controles.className = 'controles-cantidad';

  const botonRestar = document.createElement('button');
  botonRestar.type = 'button';
  botonRestar.className = 'btn-cantidad';
  botonRestar.textContent = '−';
  botonRestar.dataset.restarId = String(item.id);
  botonRestar.setAttribute('aria-label', `Quitar una unidad de ${item.nombre}`);

  const cantidad = document.createElement('span');
  cantidad.className = 'cantidad-valor';
  cantidad.textContent = String(item.cantidad);
  cantidad.setAttribute('aria-label', `Cantidad: ${item.cantidad}`);

  const botonSumar = document.createElement('button');
  botonSumar.type = 'button';
  botonSumar.className = 'btn-cantidad';
  botonSumar.textContent = '+';
  botonSumar.dataset.sumarId = String(item.id);
  botonSumar.setAttribute('aria-label', `Agregar una unidad de ${item.nombre}`);

  controles.append(botonRestar, cantidad, botonSumar);
  detalle.append(nombre, unitario, controles);

  const subtotal = document.createElement('p');
  subtotal.className = 'subtotal-item';
  subtotal.textContent = `Subtotal: ${formatoPrecio(item.precio * item.cantidad)}`;

  const botonEliminar = document.createElement('button');
  botonEliminar.type = 'button';
  botonEliminar.className = 'btn-eliminar';
  botonEliminar.dataset.eliminarId = String(item.id);
  botonEliminar.setAttribute('aria-label', `Eliminar ${item.nombre} del carrito`);
  botonEliminar.appendChild(crearIconoBasura());

  articulo.append(imagen, detalle, subtotal, botonEliminar);
  return articulo;
}

function renderizarCarrito() {
  const carrito = obtenerCarrito();
  const fragmento = document.createDocumentFragment();

  carrito.forEach((item) => fragmento.appendChild(crearItem(item)));
  lista.replaceChildren(fragmento);

  total.textContent = formatoPrecio(totalCarrito(carrito));

  const estaVacio = carrito.length === 0;
  vistaVacia.hidden = !estaVacio;
  vistaContenido.hidden = estaVacio;

  actualizarContador();
}

lista.addEventListener('click', (evento) => {
  const sumar = evento.target.closest('button[data-sumar-id]');
  const restar = evento.target.closest('button[data-restar-id]');
  const eliminar = evento.target.closest('button[data-eliminar-id]');

  if (sumar) {
    const id = sumar.dataset.sumarId;
    cambiarCantidad(id, 1);
    renderizarCarrito();
    lista.querySelector(`button[data-sumar-id="${id}"]`)?.focus();
    return;
  }

  if (restar) {
    const id = restar.dataset.restarId;
    cambiarCantidad(id, -1);
    renderizarCarrito();
    lista.querySelector(`button[data-restar-id="${id}"]`)?.focus();
    return;
  }

  if (!eliminar) return;

  eliminarProducto(eliminar.dataset.eliminarId);
  renderizarCarrito();
  mostrarMensaje({ mensaje: 'El producto se quitó del carrito.' });
});

botonVaciar.addEventListener('click', async () => {
  const confirma = await confirmar({
    titulo: 'Vaciar carrito',
    mensaje: '¿Querés vaciar todo el carrito? Esta acción no se puede deshacer.',
    textoAceptar: 'Vaciar',
    textoCancelar: 'Cancelar'
  });

  if (!confirma) return;

  vaciarCarrito();
  renderizarCarrito();
  mostrarMensaje({
    titulo: 'Carrito vaciado',
    mensaje: 'El carrito fue vaciado correctamente.'
  });
});
botonFinalizar.addEventListener('click', async () => {
  const confirma = await confirmar({
    titulo: 'Finalizar compra',
    mensaje: '¿Confirmás tu pedido? Después de aceptar se vaciará el carrito.',
    textoAceptar: 'Confirmar',
    textoCancelar: 'Seguir viendo'
  });

  if (!confirma) return;

  vaciarCarrito();
  window.location.href = './gracias.html?compra=1';
});

renderizarCarrito();

