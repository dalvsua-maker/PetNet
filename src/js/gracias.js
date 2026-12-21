const params = new URLSearchParams(window.location.search);
const nombre = params.get('nombre');
const animal = ANIMALES.find(a => a.id === params.get('animal'));

if (nombre) document.getElementById('nombre').textContent = nombre.split(' ')[0];
if (animal) {
  document.getElementById('animal').textContent = animal.nombre;
  const foto = document.getElementById('foto');
  foto.src = `../img/${animal.id}.jpg`;
  foto.alt = animal.nombre;
}
