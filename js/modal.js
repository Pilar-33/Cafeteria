const DURACION_TRANSICION = 240;

let overlay = null;
let cuadro = null;
let tituloModal = null;
let mensajeModal = null;
let botonAceptar = null;
let botonCancelar = null;
let estado = null;
let temporizadorOcultado = null;
let aviso = null;
let temporizadorAviso = null;

function asegurarEstructura() {
  if (overlay) return;

  overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.hidden = true;

  cuadro = document.createElement('div');
  cuadro.className = 'modal';
  cuadro.setAttribute('role', 'dialog');
  cuadro.setAttribute('aria-modal', 'true');
  cuadro.setAttribute('aria-labelledby', 'modal-titulo');
  cuadro.setAttribute('aria-describedby', 'modal-mensaje');

  tituloModal = document.createElement('h2');
  tituloModal.className = 'modal__titulo';
  tituloModal.id = 'modal-titulo';

  mensajeModal = document.createElement('p');
  mensajeModal.className = 'modal__mensaje';
  mensajeModal.id = 'modal-mensaje';

  const acciones = document.createElement('div');
  acciones.className = 'modal__acciones';

  botonAceptar = document.createElement('button');
  botonAceptar.type = 'button';
  botonAceptar.className = 'btn btn-modal btn-modal--aceptar';

  botonCancelar = document.createElement('button');
  botonCancelar.type = 'button';
  botonCancelar.className = 'btn btn-modal btn-modal--cancelar';

  acciones.append(botonCancelar, botonAceptar);
  cuadro.append(tituloModal, mensajeModal, acciones);
  overlay.appendChild(cuadro);
  document.body.appendChild(overlay);

  overlay.addEventListener('mousedown', (evento) => {
    if (evento.target === overlay) cerrar(false);
  });
}

function crearManejadorTeclado() {
  return (evento) => {
    if (evento.key === 'Escape') {
      evento.preventDefault();
      cerrar(false);
      return;
    }

    if (evento.key !== 'Tab') return;

    const botones = [botonCancelar, botonAceptar];
    const primero = botones[0];
    const ultimo = botones[botones.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  };
}

function cerrar(resultado) {
  if (!estado) return;

  const actual = estado;
  estado = null;

  document.removeEventListener('keydown', actual.alTeclado);

  overlay.classList.remove('is-visible');
  document.body.classList.remove('modal-abierto');

  clearTimeout(temporizadorOcultado);
  temporizadorOcultado = setTimeout(() => {
    overlay.hidden = true;
  }, DURACION_TRANSICION);

  actual.resolver(resultado);

  if (
    actual.focoAnterior &&
    typeof actual.focoAnterior.focus === 'function' &&
    document.contains(actual.focoAnterior)
  ) {
    actual.focoAnterior.focus();
  }
}

export function confirmar({
  titulo = 'Confirmar acción',
  mensaje = '',
  textoAceptar = 'Aceptar',
  textoCancelar = 'Cancelar'
} = {}) {
  asegurarEstructura();

  if (estado) cerrar(false);
  clearTimeout(temporizadorOcultado);

  const focoAnterior = document.activeElement;

  tituloModal.textContent = titulo;
  mensajeModal.textContent = mensaje;
  botonAceptar.textContent = textoAceptar;
  botonCancelar.textContent = textoCancelar;
  botonAceptar.onclick = () => cerrar(true);
  botonCancelar.onclick = () => cerrar(false);

  return new Promise((resolver) => {
    const manejador = crearManejadorTeclado();

    estado = {
      resolver,
      focoAnterior,
      alTeclado: manejador
    };

    document.addEventListener('keydown', manejador);
    overlay.hidden = false;
    document.body.classList.add('modal-abierto');
    void overlay.offsetWidth;
    overlay.classList.add('is-visible');
    botonCancelar.focus();
  });
}

export function mostrarMensaje({ mensaje = '', duracion = 2500 } = {}) {
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.className = 'aviso-toast';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    document.body.appendChild(aviso);
  }

  clearTimeout(temporizadorAviso);
  aviso.textContent = mensaje;
  aviso.classList.add('is-visible');

  temporizadorAviso = setTimeout(() => {
    aviso.classList.remove('is-visible');
  }, duracion);
}
