# PetNet

Aplicación de escritorio hecha con **Electron** para una protectora de animales. Muestra una landing con los animales en adopción, un formulario de solicitud y una página de agradecimiento. Las solicitudes se validan en el proceso principal y se guardan en **MongoDB Atlas**.

## Requisitos

- Node.js 20 o superior
- Un cluster de MongoDB Atlas con un usuario de base de datos

## Instalación

```bash
npm install
cp .env.example .env      # en Windows: copy .env.example .env
```

Edita `.env` con tu cadena de conexión:

```
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/
DB_NAME=protectora
```

En Atlas, añade tu IP en *Network Access*. Después crea la colección y arranca la app:

```bash
npm run init-db
npm start
```

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm start` | Arranca la aplicación |
| `npm run init-db` | Crea (o actualiza) la colección `solicitudes` con su validador `$jsonSchema` |
| `npm run imagenes` | Descarga de Unsplash las fotos que falten en `src/img` |

## Cómo funciona

```
renderer (landing.js) → preload.js → ipcMain 'enviar-solicitud' (main.js) → validacion.js → MongoDB
```

- **Renderer:** las páginas HTML no tienen acceso a Node (`contextIsolation`, sin `nodeIntegration`). Validan los campos para dar feedback inmediato y envían los datos con `window.protectora.enviarSolicitud()`.
- **Preload:** expone solo esa función mediante `contextBridge`.
- **Main:** actúa como servidor. Se queda únicamente con los campos esperados, vuelve a validarlos y guarda el documento con `insertOne`.
- **MongoDB:** la colección tiene un validador `$jsonSchema` que rechaza documentos mal formados.

## Estructura

```
main.js              Ventana e IPC
preload.js           API expuesta al renderer
db.js                Conexión a MongoDB
validacion.js        Validación de solicitudes
scripts/             init-db y descarga de imágenes
src/pages/           index.html y gracias.html
src/js/              Lógica de las páginas y datos de los animales
src/css/             Estilos
src/fonts/           Schibsted Grotesk (OFL)
src/img/             Logo y fotos
```

## Créditos

- Fotos: [Unsplash](https://unsplash.com) (Unsplash License)
- Tipografía: Schibsted Grotesk (SIL Open Font License)
