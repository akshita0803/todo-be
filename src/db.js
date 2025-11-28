const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
const dbName = process.env.MONGO_DB || "todo_db";

let client = null;
let db = null;

async function connect() {
  if (db) return;
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  console.log("Connected to MongoDB", uri, "db:", dbName);
}

function getDb() {
  if (!db) throw new Error("Database not initialized. Call connect() first.");
  return db;
}

function getCollection(name) {
  return getDb().collection(name);
}

async function close() {
  if (client) {
    await client.close();
    client = null;
    db = null;
  }
}

module.exports = {
  connect,
  getDb,
  getCollection,
  close,
};
