// backend/server.js
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './utils/connectDB.js';
import authRoutes from './routes/auth.js';
import foodRoutes from './routes/food.js';  // ✅ ADD THIS LINE
import logRoutes from './routes/log.js';  // Add this import


dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('NutriTrack API is running...');
});

app.use('/api/auth', authRoutes);  // Auth routes
app.use('/api/food', foodRoutes);  // ✅ ADD THIS LINE (Food search)
app.use('/api/log', logRoutes);  // Add this line

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});