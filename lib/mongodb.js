import mongoose from "mongoose";
import dns from "node:dns";

const cached = global.mongoose || (global.mongoose = { conn: null, promise: null });

export function isMongoConfigured() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;
  if (uri.includes("<username>") || uri.includes("<password>") || uri.includes("<cluster>")) {
    return false;
  }
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

export async function connectDB() {
  if (!isMongoConfigured()) {
    throw new Error("MONGODB_URI is not configured in .env");
  }

  if (cached.conn) {
    return cached.conn;
  }

  // Fix Windows/ISP DNS SRV lookup issues for mongodb+srv:// URIs
  if (process.env.MONGODB_URI.startsWith("mongodb+srv://")) {
    try {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch {
      // Ignore if environment restricts dns.setServers
    }
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
