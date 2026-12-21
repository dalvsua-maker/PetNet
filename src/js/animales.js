const ANIMALES = [
  { id: 'luna',  nombre: 'Luna',  especie: 'Perro',  sexo: 'Hembra', edad: '2 años',  tamano: 'Mediano', descripcion: 'Cariñosa y juguetona. Se lleva genial con niños y con otros perros.' },
  { id: 'toby',  nombre: 'Toby',  especie: 'Perro',  sexo: 'Macho',  edad: '6 meses', tamano: 'Pequeño', descripcion: 'Un cachorro lleno de energía que busca una familia activa.' },
  { id: 'rocky', nombre: 'Rocky', especie: 'Perro',  sexo: 'Macho',  edad: '8 años',  tamano: 'Grande',  descripcion: 'Tranquilo y noble. Ideal para paseos relajados y tardes de sofá.' },
  { id: 'misi',  nombre: 'Misi',  especie: 'Gato',   sexo: 'Hembra', edad: '3 años',  tamano: 'Pequeño', descripcion: 'Independiente, pero muy mimosa cuando coge confianza.' },
  { id: 'nube',  nombre: 'Nube',  especie: 'Gato',   sexo: 'Macho',  edad: '1 año',   tamano: 'Pequeño', descripcion: 'Curioso y sociable. Perfecto para vivir en un piso.' },
  { id: 'coco',  nombre: 'Coco',  especie: 'Conejo', sexo: 'Macho',  edad: '2 años',  tamano: 'Pequeño', descripcion: 'Dócil y tranquilo. Le encantan las zanahorias y las caricias.' }
];

// Exportación para Node: el proceso main lo usa al validar.
if (typeof module !== 'undefined') module.exports = ANIMALES;
