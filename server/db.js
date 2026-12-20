import mongoose from "mongoose";

let cachedConn = null;
let dbMode = "disconnected";
let lastError = null;

export function getDbInfo() {
  return {
    connected: mongoose.connection.readyState === 1,
    mode: dbMode,
    name: mongoose.connection.name || "hazara_packages",
    lastError,
  };
}

export async function connectDB() {
  if (mongoose.connection.readyState === 1 && cachedConn) {
    return cachedConn;
  }

  const uri = process.env.MONGODB_URI?.trim();

  if (uri) {
    try {
      cachedConn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 8000,
      });
      dbMode = uri.includes("mongodb+srv") ? "mongodb-atlas" : "mongodb-uri";
      lastError = null;
      return cachedConn;
    } catch (err) {
      lastError = err.message;
      throw err;
    }
  }

  // Try local MongoDB if installed
  try {
    cachedConn = await mongoose.connect("mongodb://127.0.0.1:27017/hazara_packages", {
      serverSelectionTimeoutMS: 1500,
    });
    dbMode = "local-mongodb";
    lastError = null;
    return cachedConn;
  } catch (err) {
    lastError =
      "MONGODB_URI is not configured in .env.local (and no local MongoDB service is running on 127.0.0.1:27017).";
    throw new Error(lastError);
  }
}
