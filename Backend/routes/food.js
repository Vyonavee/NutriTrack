// backend/routes/food.js
import express from 'express';
import axios from 'axios';
import asyncHandler from 'express-async-handler';

const router = express.Router();

router.get('/search', asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ message: 'Query parameter "q" is required' });
  }

  try {
    const response = await axios.get('https://world.openfoodfacts.org/cgi/search.pl', {
      params: {
        search_terms: q,
        page_size: 10,
        json: 1,
        field: ['product_name', 'energy-kcal_100g', 'proteins_100g', 'carbohydrates_100g', 'fat_100g', 'image_thumb_url']
      }
    });

    const results = response.data.products.map(product => ({
      id: product.code || Math.random(),
      name: product.product_name || 'Unknown',
      calories: product['energy-kcal_100g'] || 0,
      protein: product['proteins_100g'] || 0,
      carbs: product['carbohydrates_100g'] || 0,
      fat: product['fat_100g'] || 0,
      image: product.image_thumb_url || null
    }));

    res.json({ results });

  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch food data', error: error.message });
  }
}));

export default router;