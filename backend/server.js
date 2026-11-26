
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import db, { testConnection } from './config/database.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

// Main API route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'L5SOD Exam Hub API is running!'
  });
});

// Database health check
app.get('/api/health/database', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 AS connected');

    res.status(200).json({
      success: true,
      message: 'Database is working!',
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database connection failed.'
    });
  }
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await testConnection();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
  }
};

startServer();
