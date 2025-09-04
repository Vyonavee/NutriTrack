// backend/models/FoodLog.js
import mongoose from 'mongoose';

const foodLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  food: {
    id: { type: String, required: true }, // OpenFoodFacts ID
    name: { type: String, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fat: { type: Number, required: true },
    image: { type: String },
  },
  quantity: {
    type: Number,
    default: 100, // grams
    required: true,
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack'],
    default: 'snack',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const FoodLog = mongoose.model('FoodLog', foodLogSchema);

export default FoodLog;