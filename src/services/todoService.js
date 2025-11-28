const { ObjectId } = require("mongodb");
const { getCollection } = require("../db");

const COLLECTION = "todos";

async function createTodo(data) {
  const coll = getCollection(COLLECTION);
  const now = new Date();
  const doc = {
    title: data.title,
    description: data.description || null,
    completed: data.completed == null ? false : !!data.completed,
    createdAt: now,
    updatedAt: now,
  };
  const r = await coll.insertOne(doc);
  const inserted = await coll.findOne({ _id: r.insertedId });
  return mapDoc(inserted);
}

async function getTodos() {
  const coll = getCollection(COLLECTION);
  const docs = await coll.find({}).sort({ createdAt: -1 }).toArray();
  return docs.map(mapDoc);
}

async function getTodoById(id) {
  const coll = getCollection(COLLECTION);
  if (!ObjectId.isValid(id)) return null;
  const doc = await coll.findOne({ _id: new ObjectId(id) });
  return doc ? mapDoc(doc) : null;
}

async function updateTodo(id, data) {
  const coll = getCollection(COLLECTION);
  if (!ObjectId.isValid(id)) return null;
  const updateDoc = Object.assign({}, data, { updatedAt: new Date() });
  delete updateDoc._id;
  const r = await coll.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: updateDoc },
    { returnDocument: "after" }
  );
  return r.value ? mapDoc(r.value) : null;
}

async function deleteTodo(id) {
  const coll = getCollection(COLLECTION);
  if (!ObjectId.isValid(id)) return false;
  const r = await coll.deleteOne({ _id: new ObjectId(id) });
  return r.deletedCount === 1;
}

function mapDoc(doc) {
  return {
    _id: doc._id.toString(),
    title: doc.title,
    description: doc.description == null ? undefined : doc.description,
    completed: !!doc.completed,
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : undefined,
    updatedAt: doc.updatedAt
      ? new Date(doc.updatedAt).toISOString()
      : undefined,
  };
}

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
};
