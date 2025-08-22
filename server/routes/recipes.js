import express from 'express';
import Recipe from '../models/Recipe.js';

const router = express.Router();

// Get all recipes with pagination and sorting by rating
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 15;
    const skip = (page - 1) * limit;

    // Validate pagination parameters
    if (page < 1 || limit < 1 || limit > 50) {
      return res.status(400).json({ 
        error: 'Invalid pagination parameters. Page must be >= 1 and limit must be between 1 and 50.' 
      });
    }

    // Get recipes sorted by rating (highest first, nulls last)
    const recipes = await Recipe.find()
      .sort({ rating: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Recipe.countDocuments();
    
    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: recipes
    });
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search recipes with filters
router.get('/search', async (req, res) => {
  try {
    const { calories, title, cuisine, total_time, rating } = req.query;
    const filter = {};

    // Title filter (partial match, case insensitive)
    if (title) {
      filter.title = { $regex: title, $options: 'i' };
    }

    // Cuisine filter (exact match, case insensitive)
    if (cuisine) {
      filter.cuisine = { $regex: `^${cuisine}$`, $options: 'i' };
    }

    // Numeric filters with operators
    if (calories) {
      const caloriesFilter = parseNumericFilter(calories);
      if (caloriesFilter) {
        filter['nutrients.calories'] = caloriesFilter;
      }
    }

    if (total_time) {
      const timeFilter = parseNumericFilter(total_time);
      if (timeFilter) {
        filter.total_time = timeFilter;
      }
    }

    if (rating) {
      const ratingFilter = parseNumericFilter(rating);
      if (ratingFilter) {
        filter.rating = ratingFilter;
      }
    }

    const recipes = await Recipe.find(filter)
      .sort({ rating: -1 })
      .lean();

    res.json({
      data: recipes,
      count: recipes.length,
      filters: req.query
    });
  } catch (error) {
    console.error('Error searching recipes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Parse numeric filter from query string (e.g., ">=4.5", "<=400", "=300")
function parseNumericFilter(filterValue) {
  if (!filterValue) return null;

  const trimmed = filterValue.trim();
  
  if (trimmed.startsWith('>=')) {
    const value = parseFloat(trimmed.substring(2));
    return !isNaN(value) ? { $gte: value } : null;
  }
  
  if (trimmed.startsWith('<=')) {
    const value = parseFloat(trimmed.substring(2));
    return !isNaN(value) ? { $lte: value } : null;
  }
  
  if (trimmed.startsWith('>')) {
    const value = parseFloat(trimmed.substring(1));
    return !isNaN(value) ? { $gt: value } : null;
  }
  
  if (trimmed.startsWith('<')) {
    const value = parseFloat(trimmed.substring(1));
    return !isNaN(value) ? { $lt: value } : null;
  }
  
  if (trimmed.startsWith('=')) {
    const value = parseFloat(trimmed.substring(1));
    return !isNaN(value) ? { $eq: value } : null;
  }
  
  // Default to exact match
  const value = parseFloat(trimmed);
  return !isNaN(value) ? { $eq: value } : null;
}

// Get unique cuisines for filter dropdown
router.get('/cuisines', async (req, res) => {
  try {
    const cuisines = await Recipe.distinct('cuisine');
    res.json({ data: cuisines.sort() });
  } catch (error) {
    console.error('Error fetching cuisines:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;