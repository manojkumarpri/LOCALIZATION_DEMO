// backend/db.js
const { MongoClient } = require('mongodb');
const uri = process.env.MONGO_URI ;
const dbName = process.env.DB_NAME ;

let client;
let db;

async function connect() {
  if (db) return db;
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  return db;
}

function getClient() {
  return client;
}

module.exports = { connect, getClient };
