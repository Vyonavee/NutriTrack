// backend/routes/log.js
import express from 'express';
import asyncHandler from 'express-async-handler';
import FoodLog from '../models/FoodLog.js';
import { protect } from '../middleware/auth.js';  // ✅ Use curly braces for named export

const router = express.Router();

// @desc    Add a food to user's log
// @route   POST /api/log
// @access  Private
router.post('/', protect, asyncHandler(async (req, res) => {
  const { food, quantity = 100, mealType = 'snack' } = req.body;

  const foodLog = await FoodLog.create({
    userId: req.user._id,
    food,
    quantity,
    mealType,
  });

  res.status(201).json(foodLog);
}));

// @desc    Get today's food log
// @route   GET /api/log/today
// @access  Private
router.get('/today', protect, asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startOfDay = today;
  const endOfDay = new Date(today);
  endOfDay.setHours(23, 59, 59, 999);

  const logs = await FoodLog.find({
    userId: req.user._id,
    date: { $gte: startOfDay, $lt: endOfDay },
  }).sort({ date: -1 });

  // Calculate totals
  const totals = logs.reduce(
    (acc, log) => {
      const multiplier = log.quantity / 100;
      acc.calories += log.food.calories * multiplier;
      acc.protein += log.food.protein * multiplier;
      acc.carbs += log.food.carbs * multiplier;
      acc.fat += log.food.fat * multiplier;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  res.json({ logs, totals });
}));

export default router;