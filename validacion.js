const ANIMALES = require('./src/js/animales.js');

const VIVIENDAS = ['piso', 'casa', 'casa con jardín'];

const texto = v => (typeof v === 'string' ? v.trim() : '');

/**
 * Limpia y valida los datos de una solicitud.
 * Solo conserva los campos conocidos y devuelve { datos, errores, valido }.
 */
function validarSolicitud(entrada = {}) {
  const datos = {
    nombre: texto(entrada.nombre),
    email: texto(entrada.email).toLowerCase(),
    telefono: texto(entrada.telefono),
    animal: texto(entrada.animal),
    vivienda: texto(entrada.vivienda),
    mensaje: texto(entrada.mensaje)
  };
  const errores = {};

  if (datos.nombre.length < 2 || datos.nombre.length > 80) errores.nombre = 'Escribe tu nombre (entre 2 y 80 caracteres).';
  if (!/^\S+@\S+\.\S+$/.test(datos.email) || datos.email.length > 120) errores.email = 'Escribe un email válido.';
  if (!/^[0-9 +]{9,15}$/.test(datos.telefono)) errores.telefono = 'Escribe un teléfono válido (9 a 15 cifras).';
  if (!ANIMALES.some(a => a.id === datos.animal)) errores.animal = 'Ese animal no existe.';
  if (!VIVIENDAS.includes(datos.vivienda)) errores.vivienda = 'Elige un tipo de vivienda.';
  if (datos.mensaje.length > 1000) errores.mensaje = 'El mensaje no puede pasar de 1000 caracteres.';
  if (entrada.acepto !== true) errores.acepto = 'Debes aceptar para continuar.';

  return { datos, errores, valido: Object.keys(errores).length === 0 };
}

module.exports = { validarSolicitud };
