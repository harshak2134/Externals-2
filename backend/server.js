// ============================================
// MEAN Stack Backend Server
// Node.js + Express + MongoDB
// ============================================

// Load environment variables
require('dotenv').config();

// Import required packages
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');

// Import routes
const studentRoutes = require('./routes/students');

// Create Express app
const app = express();

// ============================================
// MIDDLEWARE SETUP
// ============================================

// Enable CORS (allow Angular frontend to make requests)
app.use(cors({
  origin: 'http://localhost:4200', // Angular frontend URL
  credentials: true
}));

// Parse JSON request bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ============================================
// ROUTES
// ============================================

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '✅ MEAN Backend Server Running',
    version: '1.0.0',
    description: 'Node.js + Express + MongoDB API',
    endpoints: {
      students: '/api/students'
    }
  });
});

// Student routes (all CRUD operations)
app.use('/api/students', studentRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// ============================================
// ERROR HANDLING MIDDLEWARE
// ============================================

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 3000;

// Connect to MongoDB first, then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
    console.log(`📚 Students Endpoint: http://localhost:${PORT}/api/students\n`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

module.exports = app;
