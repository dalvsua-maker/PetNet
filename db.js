require('dotenv').config({ quiet: true });
const dns = require('dns');
const { MongoClient } = require('mongodb');

// Algunos DNS domésticos no resuelven los registros SRV de mongodb+srv (querySrv ECONNREFUSED).
dns.setServers(['8.8.8.8', '1.1.1.1']);

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || process.env.MONGODB_DB || 'protectora';

let client;
let db;

/** Devuelve la base de datos, conectando solo la primera vez. */
async function conectar() {
  if (db) return db;
  if (!uri) throw new Error('Falta MONGODB_URI en el archivo .env');
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  console.log(`Conectado a MongoDB (base: ${dbName})`);
  return db;
}

async function cerrar() {
  if (client) await client.close();
  client = undefined;
  db = undefined;
}

module.exports = { conectar, cerrar };
