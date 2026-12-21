// Uso: npm run init-db. Crea o actualiza la colección solicitudes con su validador $jsonSchema.
const { conectar, cerrar } = require('../db');

const esquema = {
  $jsonSchema: {
    bsonType: 'object',
    required: ['nombre', 'email', 'telefono', 'animal', 'fecha'],
    properties: {
      nombre:    { bsonType: 'string', minLength: 2, description: 'Nombre del solicitante' },
      email:     { bsonType: 'string', pattern: '^\\S+@\\S+\\.\\S+$', description: 'Email válido' },
      telefono:  { bsonType: 'string', pattern: '^[0-9 +]{9,15}$', description: 'Teléfono' },
      animal:    { bsonType: 'string', description: 'Animal que quiere adoptar' },
      vivienda:  { enum: ['piso', 'casa', 'casa con jardín'], description: 'Tipo de vivienda' },
      mensaje:   { bsonType: 'string', maxLength: 1000 },
      fecha:     { bsonType: 'date' }
    }
  }
};

(async () => {
  try {
    const db = await conectar();
    const existe = await db.listCollections({ name: 'solicitudes' }).hasNext();
    if (existe) {
      await db.command({ collMod: 'solicitudes', validator: esquema });
      console.log('La colección "solicitudes" ya existía: reglas de validación actualizadas.');
    } else {
      await db.createCollection('solicitudes', { validator: esquema });
      console.log('Colección "solicitudes" creada con reglas de validación.');
    }
  } catch (err) {
    console.error('Error preparando la base de datos:', err.message);
    process.exitCode = 1;
  } finally {
    await cerrar();
  }
})();
