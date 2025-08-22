import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import recipesRouter from './routes/recipes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    initializeDataFromJSON();
  })
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/recipes', recipesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Recipe API Server is running!' });
});

// Load data from US_recipes.json
async function initializeDataFromJSON() {
  try {
    const { default: Recipe } = await import('./models/Recipe.js');
    const count = await Recipe.countDocuments();

    if (count === 0) {
      console.log('📦 Database is empty. Looking for US_recipes.json...');
      const jsonPath = path.join(__dirname, 'US_recipes.json');

      if (fs.existsSync(jsonPath)) {
        console.log('📄 Found US_recipes.json. Loading data...');
        let rawData = fs.readFileSync(jsonPath, 'utf8');
        rawData = rawData.replace(/\bNaN\b/g, 'null'); // Fix invalid JSON
        const recipesData = JSON.parse(rawData);

        const recipesArray = Object.values(recipesData).map((recipe) => {
          return {
            cuisine: recipe.cuisine,
            title: recipe.title,
            rating: isNaN(recipe.rating) ? null : parseFloat(recipe.rating),
            prep_time: isNaN(recipe.prep_time) ? null : parseInt(recipe.prep_time),
            cook_time: isNaN(recipe.cook_time) ? null : parseInt(recipe.cook_time),
            total_time: isNaN(recipe.total_time) ? null : parseInt(recipe.total_time),
            description: recipe.description,
            nutrients: recipe.nutrients,
            serves: recipe.serves
          };
        });

        console.log(`🔄 Inserting ${recipesArray.length} recipes...`);
        const batchSize = 1000;
        for (let i = 0; i < recipesArray.length; i += batchSize) {
          const batch = recipesArray.slice(i, i + batchSize);
          try {
            await Recipe.insertMany(batch, { ordered: false });
          } catch (error) {
            console.log(`⚠️ Error in batch ${Math.floor(i / batchSize) + 1}:`, error.message);
          }
          console.log(`✅ Inserted batch ${Math.floor(i / batchSize) + 1}`);
        }

        console.log(`🎉 Successfully loaded ${recipesArray.length} recipes`);
      } else {
        console.log('⚠️ US_recipes.json not found. Creating sample data...');
        await createSampleData();
      }
    } else {
      console.log(`📊 Database already contains ${count} recipes.`);
    }
  } catch (error) {
    console.error('❌ Error initializing data:', error);
    await createSampleData();
  }
}

// Fallback sample data
async function createSampleData() {
  const { default: Recipe } = await import('./models/Recipe.js');
  const sampleRecipes = [
    {
      cuisine: 'Southern Recipes',
      title: 'Sweet Potato Pie',
      rating: 4.8,
      prep_time: 15,
      cook_time: 100,
      total_time: 115,
      description: 'Classic Southern pie made with boiled sweet potato.',
      nutrients: {
        calories: '389 kcal',
        carbohydrateContent: '48 g',
        cholesterolContent: '78 mg',
        fiberContent: '3 g',
        proteinContent: '5 g',
        saturatedFatContent: '10 g',
        sodiumContent: '254 mg',
        sugarContent: '28 g',
        fatContent: '21 g',
        unsaturatedFatContent: '0 g'
      },
      serves: '8 servings'
    }
  ];
  await Recipe.insertMany(sampleRecipes);
  console.log('✅ Inserted fallback sample recipe');
}

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});