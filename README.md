# Recipe Collection - MERN Stack Application

A full-stack web application for browsing and searching recipes built with MongoDB, Express.js, React, and Node.js.

## Features

- **Recipe Display**: View recipes in a responsive table format
- **Advanced Filtering**: Filter by cuisine, rating, cooking time, calories, and title
- **Detailed View**: Click on any recipe to see detailed information in a side drawer
- **Pagination**: Navigate through large datasets efficiently
- **Star Ratings**: Visual rating system for recipes
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React (JSX), Tailwind CSS, Axios, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Build Tool**: Vite

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (already configured)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/kamalakar25/Securin_Assignment.git
   cd Securin_Assignment
   ```

2. **Install dependencies for both frontend and backend**
   ```bash
   npm run install-all
   ```

3. **Add your US_recipes.json file**
   - Place your `US_recipes.json` file in the `server/` directory
   - The application will automatically detect and load this data on first run
   - If the file is not found, sample data will be created instead

4. **Environment Setup**
   - The MongoDB connection string is configured in `server/.env`
   - Database: `mongodb+srv:********`
   - The database will automatically populate with data from US_recipes.json on first run

5. **Start the development servers**
   ```bash
   npm run dev
   ```
   
   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend development server on `http://localhost:5173`

## Data Loading Process

The application automatically handles the US_recipes.json file:

1. **Automatic Detection**: On server startup, it checks for `US_recipes.json` in the server directory
2. **Data Processing**: Converts the JSON object structure to individual recipe documents
3. **NaN Handling**: Automatically converts NaN values to null for numeric fields (rating, prep_time, cook_time, total_time)
4. **Batch Processing**: Loads data in batches of 1000 to avoid memory issues
5. **Error Handling**: Continues processing even if some recipes fail to insert
6. **Fallback**: Creates sample data if the JSON file is not found

**Expected JSON Structure:**
```json
{
  "0": {
    "Contient": "North America",
    "Country_State": "US", 
    "cuisine": "Southern Recipes",
    "title": "Sweet Potato Pie",
    "rating": 4.8,
    "total_time": 115,
    "prep_time": 15,
    "cook_time": 100,
    "description": "Recipe description...",
    "ingredients": ["ingredient1", "ingredient2"],
    "instructions": ["step1", "step2"],
    "nutrients": {
      "calories": "389 kcal",
      "carbohydrateContent": "48 g"
    },
    "serves": "8 servings"
  }
}
```
## API Endpoints

### Get All Recipes (Paginated)
```
GET /api/recipes?page=1&limit=15
```
Response:
```json
{
  "page": 1,
  "limit": 15,
  "total": 100,
  "totalPages": 7,
  "data": [...]
}
```

### Search Recipes
```
GET /api/recipes/search?title=pasta&cuisine=Italian&rating=>=4.0
```
Response:
```json
{
  "data": [...],
  "count": 25,
  "filters": {...}
}
```

### Get Cuisines
```
GET /api/recipes/cuisines
```
Response:
```json
{
  "data": ["Italian", "Chinese", "Mexican", ...]
}
```

## Filter Parameters

- **title**: Partial text match (case-insensitive)
- **cuisine**: Exact match (case-insensitive)  
- **rating**: Use operators like `>=4.5`, `<=3.0`, `=4.0`
- **total_time**: Use operators like `<=60`, `>120`
- **calories**: Use operators like `<=400`, `>=200`

## Database Schema

The application uses a MongoDB collection called `recipes` with the following structure:

```javascript
{
  cuisine: String,
  title: String,
  rating: Number (0-5),
  prep_time: Number (minutes),
  cook_time: Number (minutes),
  total_time: Number (minutes),
  description: String,
  nutrients: {
    calories: Number,
    carbohydrateContent: Number,
    cholesterolContent: Number,
    fiberContent: Number,
    proteinContent: Number,
    saturatedFatContent: Number,
    sodiumContent: Number,
    sugarContent: Number,
    fatContent: Number
  },
  serves: String
}
```

## Project Structure

```
recipe-app-mern/
├── src/                    # React frontend
│   ├── components/        # React components
│   │   ├── RecipeTable.jsx
│   │   ├── RecipeDetail.jsx
│   │   └── FilterBar.jsx
│   ├── utils/            # API utilities
│   │   └── api.js
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── server/               # Express backend
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Server entry point
│   └── .env            # Environment variables
└── package.json         # Project dependencies
```

## Features in Detail

### Recipe Table
- Displays title, cuisine, rating (with stars), total time, and serving size
- Clickable rows to view detailed information
- Responsive design with horizontal scrolling on mobile

### Filter System
- Real-time search by recipe title
- Dropdown filters for cuisine, rating, time, and calories
- Clear all filters functionality
- Visual indicator of active filters

### Recipe Detail Drawer
- Slides in from the right when a recipe is selected
- Shows complete recipe information including nutrition facts
- Expandable time breakdown section
- Formatted nutrition table

### Data Handling
- Automatic handling of NaN values (converted to null)
- Error handling for API requests
- Loading states and empty data fallbacks
- Pagination with customizable results per page

## Testing the API

You can test the API endpoints using tools like Postman or curl:

```bash
# Get paginated recipes
curl "http://localhost:5000/api/recipes?page=1&limit=10"

# Search recipes
curl "http://localhost:5000/api/recipes/search?cuisine=Italian&rating>=4.0"

# Get cuisines
curl "http://localhost:5000/api/recipes/cuisines"
```

## Deployment

To build the application for production:

```bash
npm run build
```

This creates a `dist` folder with production-ready files that can be served by any static hosting service.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.