import { formatoPrecio, urlRecurso } from './config.js';

// Genera las tarjetas dinámicamente con createElement y appendChild,
// respetando la estructura y las clases originales del sitio.
export function renderizarTarjetas(productos, contenedor) {
  contenedor.replaceChildren();
  const fragmento = document.createDocumentFragment();

  productos.forEach((producto) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'card text-dark';

    const categoria = document.createElement('span');
    categoria.className = 'card-categoria';
    categoria.textContent = producto.categoria;

    const imagen = document.createElement('img');
    imagen.src = urlRecurso(producto.imagen);
    imagen.alt = `Imagen de ${producto.nombre}`;
    imagen.loading = 'lazy';

    const titulo = document.createElement('h3');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('p');
    precio.textContent = formatoPrecio(producto.precio);

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn bg-secondary text-dark';
    boton.textContent = 'Pedir Ahora';
    boton.dataset.idProducto = String(producto.id);
    boton.setAttribute('aria-label', `Agregar ${producto.nombre} al carrito`);

    tarjeta.append(categoria, imagen, titulo, descripcion, precio, boton);
    fragmento.appendChild(tarjeta);
  });

  contenedor.appendChild(fragmento);
}
