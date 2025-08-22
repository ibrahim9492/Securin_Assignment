import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  Continent: {
    type: String,
    trim: true
  },
  Country_State: {
    type: String,
    trim: true
  },
  cuisine: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  URL: {
    type: String,
    trim: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: null
  },
  prep_time: {
    type: Number,
    min: 0,
    default: null
  },
  cook_time: {
    type: Number,
    min: 0,
    default: null
  },
  total_time: {
    type: Number,
    min: 0,
    default: null
  },
  description: {
    type: String,
    trim: true
  },
  ingredients: [{
    type: String,
    trim: true
  }],
  instructions: [{
    type: String,
    trim: true
  }],
  nutrients: {
    calories: String,
    carbohydrateContent: String,
    cholesterolContent: String,
    fiberContent: String,
    proteinContent: String,
    saturatedFatContent: String,
    sodiumContent: String,
    sugarContent: String,
    fatContent: String,
    unsaturatedFatContent: String
  },
  serves: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Handle NaN values before saving
recipeSchema.pre('save', function(next) {
  const numericFields = ['rating', 'prep_time', 'cook_time', 'total_time'];
  numericFields.forEach(field => {
    if (this[field] !== null && (isNaN(this[field]) || this[field] === undefined)) {
      this[field] = null;
    }
  });
  
  next();
});

export default mongoose.model('Recipe', recipeSchema);