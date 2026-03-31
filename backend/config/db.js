const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
module.exports = async function connectDB() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/idp_db';
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};
