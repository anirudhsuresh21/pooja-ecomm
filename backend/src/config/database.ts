import mongoose from 'mongoose';

export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  const uri =
    process.env.MONGO_URI ||
    'mongodb+srv://achariruia_db_user:ixMwNuOOqTBaiseQ@basic.pjknrx4.mongodb.net/pooja_bhandar?retryWrites=true&w=majority';

  const attemptConnect = async () => {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 8000,
      });
      console.log('✅  MongoDB connected');
    } catch (error: any) {
      console.warn('⚠️  MongoDB Atlas initial connection attempt:', error.message);
      if (!process.env.VERCEL) {
        console.warn('💡 If IP changed, ensure current IP is allowed on MongoDB Atlas Network Access (or 0.0.0.0/0). Retrying in 10s...');
        setTimeout(attemptConnect, 10000);
      }
    }
  };

  await attemptConnect();

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️   MongoDB disconnected');
  });
}
