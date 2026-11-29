import mongoose from 'mongoose';

export async function connectDB(): Promise<void> {
  const uri =
    process.env.MONGO_URI ||
    'mongodb+srv://achariruia_db_user:ixMwNuOOqTBaiseQ@basic.pjknrx4.mongodb.net/pooja_bhandar?retryWrites=true&w=majority';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅  MongoDB connected');
  } catch (error) {
    console.error('❌  MongoDB connection error:', error);
    process.exit(1);
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️   MongoDB disconnected');
  });
}
