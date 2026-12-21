const { contextBridge, ipcRenderer } = require('electron');

/** API disponible en el renderer como window.protectora. */
contextBridge.exposeInMainWorld('protectora', {
  enviarSolicitud: datos => ipcRenderer.invoke('enviar-solicitud', datos)
});
