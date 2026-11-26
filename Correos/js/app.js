const formularioCorreos = document.getElementById('correosFormulario');
const tipoUsuario = document.getElementById('tipoUsuario');
const destinatarios = {
  usuario: [
    document.getElementById('bloqueNombre'),
    document.getElementById('bloquePrimerApellido'),
    document.getElementById('bloqueSegundoApellido')
  ],
  empresaUsuario: [document.getElementById('bloqueNombreEmpresa')]
};

const nombre = document.getElementById('nombre');
const primerApellido = document.getElementById('primerApellido');
const segundoApellido = document.getElementById('segundoApellido');
const empresa = document.getElementById('empresa');
const tipoDocumento = document.getElementById('tipoDocumento');
const numDocumento = document.getElementById('numDocumento');
const tipoVia = document.getElementById('tipoVia');
const nombreVia = document.getElementById('nombreVia');
const numeroVivienda = document.getElementById('numeroVivienda');
const bloqueVivienda = document.getElementById('bloque');
const plantaVivienda = document.getElementById('escalera');
const codigoPostal = document.getElementById('cp');
const provincia = document.getElementById('provincia');
const telefono = document.getElementById('telefono');
const email = document.getElementById('Email');
const ancho = document.getElementById('ancho');
const largo = document.getElementById('largo');
const alto = document.getElementById('alto');
const pesoReal = document.getElementById('pesoReal');
const pesoVolumetrico = document.getElementById('pesoVolumetrico');
const checkEnvioVuelta = document.getElementById('checkEnvioVuelta');
const bloqueFechaVuelta = document.getElementById('bloqueFechaVuelta');
const fechaVuelta = document.getElementById('fechaVuelta');
const checkSeguro = document.getElementById('checkSeguro');
const bloqueImporteSeguro = document.getElementById('bloqueImporteSeguro');
const importeSeguro = document.getElementById('importeSeguro');
const checkReembolso = document.getElementById('checkReembolso');
const bloqueReembolso = document.getElementById('bloqueReembolso');
const importeReembolso = document.getElementById('importeReembolso');
const iban = document.getElementById('iban');
const observaciones = document.getElementById('observaciones');
const contadorObservaciones = document.getElementById('contadorObservaciones');

function mostrarBloque(bloque, mostrar) {
  bloque.classList.toggle('d-none', !mostrar);
  bloque.querySelectorAll('input, select, textarea').forEach(campo => {
    campo.required = mostrar;
  });
  if (!mostrar) {
    bloque.querySelectorAll('.is-invalid').forEach(campo => {
      campo.classList.remove('is-invalid');
      campo.removeAttribute('aria-invalid');
    });
  }
}

function actualizarDestinatario() {
  Object.entries(destinatarios).forEach(([tipo, bloques]) => {
    const mostrar = tipoUsuario.value === tipo;
    bloques.forEach(bloque => {
      mostrarBloque(bloque, mostrar);
      bloque.querySelectorAll('input').forEach(campo => {
        campo.required = mostrar && campo.id !== 'segundoApellido';
      });
    });
  });
  tipoUsuario.classList.remove('is-invalid');
}

function configurarServicio(control, bloque) {
  const tarjeta = control.closest('.service-option');
  const actualizar = () => {
    mostrarBloque(bloque, control.checked);
    tarjeta.classList.toggle('is-selected', control.checked);
  };
  control.addEventListener('change', actualizar);
  actualizar();
}

tipoUsuario.addEventListener('change', actualizarDestinatario);
nombre.addEventListener('blur', () => comprobarNombre(nombre));
primerApellido.addEventListener('blur', () => comprobarNombre(primerApellido));
segundoApellido.addEventListener('blur', comprobarSegundoApellido);
empresa.addEventListener('blur', () => comprobarNombre(empresa));
tipoDocumento.addEventListener('change', comprobarDocumento);
numDocumento.addEventListener('blur', comprobarDocumento);
tipoVia.addEventListener('change', comprobarViaSeleccionada);
nombreVia.addEventListener('blur', comprobarNombreVia);
numeroVivienda.addEventListener('blur', comprobarNumeroVivienda);
codigoPostal.addEventListener('input', autoCompletarProvinciaPorCP);
codigoPostal.addEventListener('blur', comprobarCodigoPostal);
telefono.addEventListener('blur', comprobarTelefono);
email.addEventListener('blur', comprobarEmail);
ancho.addEventListener('blur', () => comprobarMedida(ancho));
largo.addEventListener('blur', () => comprobarMedida(largo));
alto.addEventListener('blur', () => comprobarMedida(alto));
pesoReal.addEventListener('blur', comprobarPesoReal);
fechaVuelta.addEventListener('blur', comprobarFechaVuelta);
importeSeguro.addEventListener('blur', comprobarSeguro);
importeReembolso.addEventListener('blur', comprobarReembolso);
iban.addEventListener('blur', comprobarReembolso);
[ancho, largo, alto].forEach(campo => campo.addEventListener('input', calcularPesoVolumetrico));
observaciones.addEventListener('input', () => {
  contadorObservaciones.textContent = `${observaciones.value.length}/150`;
});

configurarServicio(checkEnvioVuelta, bloqueFechaVuelta);
configurarServicio(checkSeguro, bloqueImporteSeguro);
configurarServicio(checkReembolso, bloqueReembolso);
actualizarDestinatario();

document.querySelectorAll('#menuPrincipal .nav-link').forEach(enlace => {
  enlace.addEventListener('click', () => {
    const menu = document.getElementById('menuPrincipal');
    bootstrap.Collapse.getInstance(menu)?.hide();
  });
});

function formularioValidoCompleto() {
  const validaciones = [
    comprobarDestinatario,
    comprobarDocumento,
    comprobarViaSeleccionada,
    comprobarNombreVia,
    comprobarNumeroVivienda,
    comprobarBloqueVivienda,
    comprobarPlantaVivienda,
    comprobarCodigoPostal,
    comprobarTelefono,
    comprobarEmail,
    () => comprobarMedida(ancho),
    () => comprobarMedida(largo),
    () => comprobarMedida(alto),
    comprobarPesoReal,
    () => !checkEnvioVuelta.checked || comprobarFechaVuelta(),
    () => !checkSeguro.checked || comprobarSeguro(),
    () => !checkReembolso.checked || comprobarReembolso()
  ];

  return validaciones.map(validar => validar()).every(Boolean);
}

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, caracter => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caracter]);
}

function obtenerErrores() {
  return [...formularioCorreos.querySelectorAll('.is-invalid')].map(campo => {
    const grupo = campo.closest('.input-group');
    const mensaje = grupo?.querySelector('.invalid-feedback') ||
      campo.parentElement.querySelector('.invalid-feedback');
    return mensaje?.textContent.trim();
  }).filter(Boolean);
}

function resumenDestinatario() {
  if (tipoUsuario.value === 'empresaUsuario') return empresa.value.trim();
  return [nombre.value, primerApellido.value, segundoApellido.value]
    .map(valor => valor.trim())
    .filter(Boolean)
    .join(' ');
}

function obtenerServiciosSeleccionados() {
  const servicios = [];
  if (checkEnvioVuelta.checked) servicios.push(`Envío de vuelta: ${fechaVuelta.value.trim()}`);
  if (checkSeguro.checked) servicios.push(`Seguro a todo riesgo: ${importeSeguro.value.trim()} €`);
  if (checkReembolso.checked) {
    servicios.push(`Reembolso: ${importeReembolso.value.trim()} € (cuenta validada)`);
  }
  return servicios;
}

function construirResumen() {
  const listaServicios = obtenerServiciosSeleccionados();
  const direccion = [
    `${tipoVia.options[tipoVia.selectedIndex].text} ${nombreVia.value.trim()}, ${numeroVivienda.value.trim()}`,
    bloqueVivienda.value.trim() ? `Bloque ${bloqueVivienda.value.trim()}` : '',
    plantaVivienda.value.trim() ? `Escalera ${plantaVivienda.value.trim()}` : '',
    `${codigoPostal.value.trim()} (${provincia.value.trim()})`
  ].filter(Boolean).join(', ');
  const observacionesHTML = observaciones.value.trim()
    ? `<li class="list-group-item"><strong>Observaciones:</strong> ${escaparHTML(observaciones.value.trim())}</li>`
    : '';

  return `
    <div class="alert alert-success" role="status">
      <i class="bi bi-check-circle-fill me-1" aria-hidden="true"></i>Formulario validado correctamente.
    </div>
    <h3 class="h6 fw-bold">Resumen del envío</h3>
    <ul class="list-group list-group-flush small mb-3">
      <li class="list-group-item"><strong>Destinatario:</strong> ${escaparHTML(resumenDestinatario())}</li>
      <li class="list-group-item"><strong>Documento:</strong> ${escaparHTML(tipoDocumento.value)}: ${escaparHTML(numDocumento.value.trim())}</li>
      <li class="list-group-item"><strong>Dirección:</strong> ${escaparHTML(direccion)}</li>
      <li class="list-group-item"><strong>Teléfono:</strong> ${escaparHTML(telefono.value.trim())}</li>
      <li class="list-group-item"><strong>Email:</strong> ${escaparHTML(email.value.trim() || 'No indicado')}</li>
      <li class="list-group-item"><strong>Dimensiones:</strong> ${escaparHTML(ancho.value.trim())} × ${escaparHTML(largo.value.trim())} × ${escaparHTML(alto.value.trim())} cm</li>
      <li class="list-group-item"><strong>Peso real / volumétrico:</strong> ${escaparHTML(pesoReal.value.trim())} kg / ${escaparHTML(pesoVolumetrico.value || '0.00')} kg</li>
      <li class="list-group-item"><strong>Servicios extra:</strong> ${listaServicios.length ? listaServicios.map(escaparHTML).join(', ') : 'Ninguno'}</li>
      ${observacionesHTML}
    </ul>
  `;
}

formularioCorreos.addEventListener('submit', event => {
  event.preventDefault();

  const modalCuerpo = document.getElementById('modalSencilloCuerpo');
  if (!formularioValidoCompleto()) {
    const errores = obtenerErrores();
    modalCuerpo.innerHTML = `
      <div class="alert alert-danger mb-0" role="alert">
        <p class="fw-bold mb-2"><i class="bi bi-exclamation-triangle-fill me-1" aria-hidden="true"></i>Revisa estos campos:</p>
        <ul class="mb-0">${errores.map(error => `<li>${escaparHTML(error)}</li>`).join('')}</ul>
      </div>
    `;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('modalSencillo')).show();
    formularioCorreos.querySelector('.is-invalid')?.focus();
    return;
  }

  modalCuerpo.innerHTML = construirResumen();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('modalSencillo')).show();
});
