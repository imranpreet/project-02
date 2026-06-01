const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI not defined in env');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message || err);
    
    // If SRV error, provide guidance to use Standard (non-SRV) connection string
    if (err.message && err.message.includes('querySrv')) {
      console.error('\n⚠️  SRV DNS lookup failed. This is often a temporary DNS/network issue.');
      console.error('\n✓ Quick fix: Use the Standard (non-SRV) connection string from MongoDB Atlas:');
      console.error('  1. Go to MongoDB Atlas → Clusters → Connect');
      console.error('  2. Choose "Drivers" → select "Node.js" version 5.x or 4.x');
      console.error('  3. Copy the "Standard connection string" (starts with mongodb://, NOT mongodb+srv://)');
      console.error('  4. Paste it as MONGO_URI in your .env file');
      console.error('  5. Restart the server: npm run dev');
      console.error('\nExample standard string format:');
      console.error('  mongodb://simran1290:simran000@ac-xxxxx-shard-00-00.xxxxx.mongodb.net:27017,ac-xxxxx-shard-00-01.xxxxx.mongodb.net:27017,ac-xxxxx-shard-00-02.xxxxx.mongodb.net:27017/appointment_db?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;

