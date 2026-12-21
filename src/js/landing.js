
const lista = document.getElementById('lista-animales');
const selectAnimal = document.getElementById('animal');
const formulario = document.getElementById('formulario');
const botonEnviar = document.getElementById('enviar');
const errorGeneral = document.getElementById('error-general');

document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => img.remove()));

ANIMALES.forEach(animal => {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';
  tarjeta.innerHTML = `
    <div class="tarjeta-foto">
      <img src="../img/${animal.id}.jpg" alt="${animal.nombre}, ${animal.especie.toLowerCase()} en adopción" loading="lazy">
    </div>
    <div class="tarjeta-cuerpo">
      <h3>${animal.nombre}</h3>
      <dl class="ficha">
        <div><dt>Especie</dt><dd>${animal.especie}</dd></div>
        <div><dt>Sexo</dt><dd>${animal.sexo}</dd></div>
        <div><dt>Edad</dt><dd>${animal.edad}</dd></div>
        <div><dt>Tamaño</dt><dd>${animal.tamano}</dd></div>
      </dl>
      <p class="tarjeta-descripcion">${animal.descripcion}</p>
      <button type="button" class="boton boton-secundario" data-id="${animal.id}">Quiero adoptarlo</button>
    </div>
  `;
  tarjeta.querySelector('img').addEventListener('error', e => e.target.remove());
  lista.appendChild(tarjeta);

  const opcion = document.createElement('option');
  opcion.value = animal.id;
  opcion.textContent = `${animal.nombre} (${animal.especie})`;
  selectAnimal.appendChild(opcion);
});

lista.addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;
  selectAnimal.value = id;
  limpiarError('animal');
  document.getElementById('adoptar').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('nombre').focus({ preventScroll: true });
});

// Cada regla devuelve true o el mensaje de error.
const reglas = {
  nombre:   v => v.trim().length >= 2 || 'Escribe tu nombre (mínimo 2 letras).',
  email:    v => /^\S+@\S+\.\S+$/.test(v.trim()) || 'Escribe un email válido.',
  telefono: v => /^[0-9 +]{9,15}$/.test(v.trim()) || 'Escribe un teléfono válido (9 a 15 cifras).',
  animal:   v => ANIMALES.some(a => a.id === v) || 'Elige un animal.',
  acepto:   (_, campo) => campo.checked || 'Debes aceptar para continuar.'
};

function mostrarError(nombreCampo, mensaje) {
  document.querySelector(`[data-para="${nombreCampo}"]`).textContent = mensaje;
  formulario.elements[nombreCampo].classList.add('invalido');
}

function limpiarError(nombreCampo) {
  document.querySelector(`[data-para="${nombreCampo}"]`).textContent = '';
  formulario.elements[nombreCampo].classList.remove('invalido');
}

function validarCampo(nombreCampo) {
  const campo = formulario.elements[nombreCampo];
  const resultado = reglas[nombreCampo](campo.value, campo);
  if (resultado === true) { limpiarError(nombreCampo); return true; }
  mostrarError(nombreCampo, resultado);
  return false;
}

Object.keys(reglas).forEach(nombreCampo => {
  const campo = formulario.elements[nombreCampo];
  campo.addEventListener('blur', () => validarCampo(nombreCampo));
  campo.addEventListener('input', () => {
    if (campo.classList.contains('invalido')) validarCampo(nombreCampo);
  });
});

formulario.addEventListener('submit', async e => {
  e.preventDefault();
  errorGeneral.textContent = '';

  const todoOk = Object.keys(reglas).map(validarCampo).every(Boolean);
  if (!todoOk) {
    formulario.querySelector('.invalido')?.focus();
    return;
  }

  const datos = {
    nombre: formulario.nombre.value.trim(),
    email: formulario.email.value.trim(),
    telefono: formulario.telefono.value.trim(),
    animal: formulario.animal.value,
    vivienda: formulario.vivienda.value,
    mensaje: formulario.mensaje.value.trim(),
    acepto: formulario.acepto.checked
  };

  botonEnviar.disabled = true;
  botonEnviar.textContent = 'Enviando...';

  let respuesta;
  try {
    respuesta = await window.protectora.enviarSolicitud(datos);
  } catch (err) {
    console.error('Error al enviar la solicitud:', err);
    respuesta = { ok: false, errores: { general: 'Ha ocurrido un error inesperado. Inténtalo de nuevo.' } };
  }

  if (respuesta.ok) {
    const params = new URLSearchParams({ nombre: datos.nombre, animal: datos.animal });
    window.location.href = `gracias.html?${params}`;
    return;
  }

  Object.entries(respuesta.errores).forEach(([campo, mensaje]) => {
    if (campo in reglas) mostrarError(campo, mensaje);
    else errorGeneral.textContent = mensaje;
  });
  botonEnviar.disabled = false;
  botonEnviar.textContent = 'Enviar solicitud';
  formulario.querySelector('.invalido')?.focus();
});
