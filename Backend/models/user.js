// backend/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  dailyGoal: {
    calories: { type: Number, default: 2000 },
    protein: { type: Number, default: 50 },
    carbs: { type: Number, default: 250 },
    fat: { type: Number, default: 70 },
  },
});

const User = mongoose.model('User', userSchema);

export default User;