// lib/dbConnect.js

import mongoose from "mongoose";

const dbConnect = async () => {
  if (mongoose.connection.readyState >= 1) return; // Si la connexion est déjà ouverte
  await mongoose.connect(process.env.MONGODB_URI); // Connexion à MongoDB
};

export default dbConnect;
