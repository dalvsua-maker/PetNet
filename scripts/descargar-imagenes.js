
const fs = require('fs');
const path = require('path');

const FOTOS = {
  hero:  'O3L9n7_QI70',
  luna:  'opCd7qqQlOU',
  toby:  'D3BwCWsenLY',
  rocky: 'rOoSTHS3g4k',
  misi:  'VvTVkc_p-eg',
  nube:  '4aAkXEmgINI',
  coco:  'kKAaCeGf5wY',
  paseo: '_c_I5GMZYR0'
};

const carpeta = path.join(__dirname, '..', 'src', 'img');
fs.mkdirSync(carpeta, { recursive: true });

(async () => {
  for (const [nombre, id] of Object.entries(FOTOS)) {
    const destino = path.join(carpeta, `${nombre}.jpg`);
    if (fs.existsSync(destino)) { console.log(`✔ ${nombre}.jpg ya existe`); continue; }
    try {
      const res = await fetch(`https://unsplash.com/photos/${id}/download?force=true&w=1000`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fs.writeFileSync(destino, Buffer.from(await res.arrayBuffer()));
      console.log(`✔ ${nombre}.jpg descargada`);
    } catch (err) {
      console.log(`✘ ${nombre}.jpg no se pudo descargar (${err.message}). Puedes poner una foto tuya con ese nombre.`);
    }
  }
})();
