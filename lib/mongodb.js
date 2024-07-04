// // lib/mongodb.js
// import { MongoClient } from 'mongodb';

// const uri = process.env.MONGODB_URI;
// const options = {};

// let client;
// let clientPromise;

// if (!process.env.MONGODB_URI) {
//   throw new Error('Please add your Mongo URI to .env.local');
// }

// if (process.env.NODE_ENV === 'development') {
//   // In development mode, use a global variable so we can reuse the connection
//   if (!global._mongoClientPromise) {
//     client = new MongoClient(uri, options);
//     global._mongoClientPromise = client.connect();
//   }
//   clientPromise = global._mongoClientPromise;
// } else {
//   // In production mode, it's best to not use a global variable
//   client = new MongoClient(uri, options);
//   clientPromise = client.connect();
// }

// // Export a module-scoped MongoClient promise
// export default clientPromise;

// export async function getCollection(collectionName) {
//     const client = await clientPromise;
//     const db = client.db('friendsspark2');
//     return db.collection(collectionName);
//   }


import mongoose from "mongoose";

const uri = 'mongodb+srv://uic19mca8112:uic19mca8112@cluster0.0iy63mz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0' || process.env.MONGODB_URI ;

if (!uri) {
  throw new Error('Please add your Mongo URI to .env');
}
const connectMongoDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB.");
  } catch (error) {
    console.log(error);
  }
};

export default connectMongoDB;
