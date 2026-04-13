// db.js
// ---------------------------------------------------------------
// MongoDB connection module using Mongoose.
// Call connectDB() once at server startup.
// The connection is reused for all queries automatically by Mongoose.
// ---------------------------------------------------------------

const mongoose = require('mongoose');

/**
 * Opens a connection to MongoDB using the URI from the .env file.
 * Exits the process if the connection fails — the server should not
 * run without a working database.
 */
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    // Exit with a non-zero code so the OS knows the process failed
    process.exit(1);
  }
}

module.exports = connectDB;
