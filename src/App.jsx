import React, { useState, useEffect } from 'react';
import RecipeTable from './components/RecipeTable';
import RecipeDetail from './components/RecipeDetail';
import FilterBar from './components/FilterBar';
import { fetchRecipes, searchRecipes } from './utils/api';
import './index.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 0
  });
  const [filters, setFilters] = useState({});
  const [isSearching, setIsSearching] = useState(false);

  // Load initial recipes
  useEffect(() => {
    loadRecipes();
  }, [pagination.page, pagination.limit]);

  const loadRecipes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchRecipes(pagination.page, pagination.limit);
      setRecipes(response.data);
      setPagination(prev => ({
        ...prev,
        total: response.total,
        totalPages: response.totalPages
      }));
    } catch (err) {
      setError('Failed to load recipes. Please try again.');
      console.error('Error loading recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchFilters) => {
    try {
      setLoading(true);
      setError(null);
      setIsSearching(Object.keys(searchFilters).length > 0);
      
      if (Object.keys(searchFilters).length === 0) {
        // No filters, load regular paginated data
        setFilters({});
        await loadRecipes();
      } else {
        // Apply filters
        setFilters(searchFilters);
        const response = await searchRecipes(searchFilters);
        setRecipes(response.data);
        setPagination(prev => ({
          ...prev,
          total: response.count,
          totalPages: Math.ceil(response.count / prev.limit)
        }));
      }
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      console.error('Error searching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleLimitChange = (newLimit) => {
    setPagination(prev => ({ ...prev, page: 1, limit: newLimit }));
  };

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseDetail = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Recipe Collection</h1>
          <p className="text-gray-600 mt-2">Discover and explore delicious recipes from around the world</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar onSearch={handleSearch} />
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <RecipeTable
          recipes={recipes}
          loading={loading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
          onRecipeSelect={handleRecipeSelect}
          isSearching={isSearching}
        />

        <RecipeDetail
          recipe={selectedRecipe}
          isOpen={!!selectedRecipe}
          onClose={handleCloseDetail}
        />
      </main>
    </div>
  );
}

export default App;