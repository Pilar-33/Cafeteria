import { mostrarMensaje } from './modal.js';

const formulario = document.querySelector('#form-contacto');
const nombre = document.querySelector('#nombre');
const email = document.querySelector('#email');
const mensaje = document.querySelector('#mensaje');
const botonEnviar = formulario.querySelector('button[type="submit"]');

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function marcarCampo(campo, invalido) {
  campo.classList.toggle('campo-invalido', invalido);
  campo.setAttribute('aria-invalid', String(invalido));
}

function validarCampos() {
  const campos = [
    {
      campo: nombre,
      valido: nombre.value.trim().length > 0,
      aviso: 'Escribí tu nombre y apellido.'
    },
    {
      campo: email,
      valido: EMAIL_VALIDO.test(email.value.trim()),
      aviso: 'Escribí un correo electrónico válido.'
    },
    {
      campo: mensaje,
      valido: mensaje.value.trim().length > 0,
      aviso: 'Escribí el mensaje que querés enviar.'
    }
  ];

  campos.forEach(({ campo, valido }) => marcarCampo(campo, !valido));
  return campos.find((item) => !item.valido);
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const primeroInvalido = validarCampos();
  if (primeroInvalido) {
    primeroInvalido.campo.focus();
    mostrarMensaje({ mensaje: primeroInvalido.aviso, duracion: 3000 });
    return;
  }

  botonEnviar.disabled = true;

  try {
    const respuesta = await fetch(formulario.action, {
      method: 'POST',
      body: new FormData(formulario),
      headers: { Accept: 'application/json' }
    });

    if (!respuesta.ok) {
      throw new Error(`No se pudo enviar el mensaje (HTTP ${respuesta.status}).`);
    }

    formulario.reset();

    const destino = formulario.querySelector('input[name="_next"]')?.value || 'gracias.html';
    window.location.href = new URL(destino, window.location.href).href;
  } catch (error) {
    console.error('Error al enviar el formulario:', error);
    mostrarMensaje({
      mensaje: 'No se pudo enviar el mensaje. Intentá de nuevo.',
      duracion: 4000
    });
    botonEnviar.disabled = false;
  }
});

[nombre, email, mensaje].forEach((campo) => {
  campo.addEventListener('input', () => marcarCampo(campo, false));
});

window.addEventListener('pageshow', (evento) => {
  if (!evento.persisted) return;

  formulario.reset();
  [nombre, email, mensaje].forEach((campo) => marcarCampo(campo, false));
});
