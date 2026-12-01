import mongoose from 'mongoose';

let connectionPromise: Promise<void> | null = null;

export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('⚠️  MONGO_URI environment variable is not defined.');
    return;
  }

  const attemptConnect = async () => {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: process.env.VERCEL ? 4500 : 8000,
      });
      console.log('✅  MongoDB connected');
    } catch (error: any) {
      console.warn('⚠️  MongoDB connection attempt:', error.message);
      connectionPromise = null;
      if (!process.env.VERCEL) {
        console.warn('💡 If IP changed, ensure current IP is allowed on MongoDB Atlas Network Access (or 0.0.0.0/0). Retrying in 10s...');
        setTimeout(attemptConnect, 10000);
      }
    }
  };

  connectionPromise = attemptConnect();
  await connectionPromise;

  mongoose.connection.on('disconnected', () => {
    connectionPromise = null;
    console.warn('⚠️   MongoDB disconnected');
  });
}
