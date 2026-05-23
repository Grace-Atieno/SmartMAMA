import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  // allow local dev without crashing; calls should handle missing URI
  console.warn('MONGO_URI not set');
}

let cached = global._mongo;
if (!cached) cached = global._mongo = { conn: null, promise: null };

export default async function connect() {
  if (cached.conn) return cached.conn;
  if (!MONGO_URI) return null;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGO_URI)
      .then((m) => m.connection);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
