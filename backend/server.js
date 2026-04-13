// server.js
// ---------------------------------------------------------------
// Entry point for the Express backend server.
// Responsibilities:
//   - Loads environment variables from .env
//   - Sets up Express middleware (JSON body parser, CORS)
//   - Registers all API route modules
//   - Connects to MongoDB and starts listening on the configured port
// ---------------------------------------------------------------

require('dotenv').config(); // Must be first so all process.env values are available

const express = require('express');
const cors    = require('cors');

const connectDB        = require('./db');
const expenseRoutes    = require('./routes/expense.routes');
const analysisRoutes   = require('./routes/analysis.routes');

const app  = express();
const PORT = process.env.PORT || 5000;

// ---------------------------------------------------------------
// MIDDLEWARE
// ---------------------------------------------------------------

// Allow requests from the frontend (different origin = different port/host)
app.use(cors());

// Parse JSON bodies from incoming requests (e.g. POST /api/expenses)
app.use(express.json());

// ---------------------------------------------------------------
// ROUTES
// ---------------------------------------------------------------

// All expense CRUD routes live under /api/expenses
app.use('/api/expenses', expenseRoutes);

// All analysis routes (monthly totals, recurring, dues) under /api/analysis
app.use('/api/analysis', analysisRoutes);

// Simple health check route to confirm the server is alive
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ---------------------------------------------------------------
// STARTUP — connect to DB first, then start listening
// ---------------------------------------------------------------
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});
