const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { conectar, cerrar } = require('./db');
const { validarSolicitud } = require('./validacion');

function crearVentana() {
  const ventana = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  ventana.loadFile(path.join(__dirname, 'src', 'pages', 'index.html'));
}

/**
 * Valida y guarda una solicitud de adopción.
 * Responde { ok: true, id } o { ok: false, errores } con los errores por campo.
 */
ipcMain.handle('enviar-solicitud', async (_evento, entrada) => {
  const { datos, errores, valido } = validarSolicitud(entrada);
  if (!valido) return { ok: false, errores };

  try {
    const db = await conectar();
    const resultado = await db.collection('solicitudes').insertOne({ ...datos, fecha: new Date() });
    console.log(`Solicitud guardada (${resultado.insertedId}) para adoptar a ${datos.animal}`);
    return { ok: true, id: resultado.insertedId.toString() };
  } catch (err) {
    console.error('Error guardando la solicitud:', err.message);
    const mensaje = err.code === 121
      ? 'Los datos no cumplen las reglas de la base de datos.'
      : 'No hemos podido guardar tu solicitud. Comprueba tu conexión e inténtalo de nuevo.';
    return { ok: false, errores: { general: mensaje } };
  }
});

app.whenReady().then(async () => {
  try {
    await conectar();
  } catch (err) {
    console.error('No se pudo conectar a MongoDB:', err.message);
  }
  crearVentana();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) crearVentana();
  });
});

app.on('window-all-closed', async () => {
  await cerrar();
  if (process.platform !== 'darwin') app.quit();
});
