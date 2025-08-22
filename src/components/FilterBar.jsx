import React, { useState, useEffect } from 'react';
import { Search, X, Filter } from 'lucide-react';
import { fetchCuisines } from '../utils/api';

const FilterBar = ({ onSearch }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [cuisines, setCuisines] = useState([]);
  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    calories: '',
    total_time: '',
    rating: ''
  });

  useEffect(() => {
    loadCuisines();
  }, []);

  const loadCuisines = async () => {
    try {
      const response = await fetchCuisines();
      setCuisines(response.data);
    } catch (error) {
      console.error('Error loading cuisines:', error);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    // Remove empty filters
    const cleanFilters = Object.entries(filters).reduce((acc, [key, value]) => {
      if (value && value.trim() !== '') {
        acc[key] = value.trim();
      }
      return acc;
    }, {});
    
    onSearch(cleanFilters);
  };

  const handleClear = () => {
    setFilters({
      title: '',
      cuisine: '',
      calories: '',
      total_time: '',
      rating: ''
    });
    onSearch({});
  };

  const hasActiveFilters = Object.values(filters).some(value => value && value.trim() !== '');

  return (
    <div className="bg-white rounded-lg shadow-sm border mb-6">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center">
          <Filter className="w-5 h-5 text-gray-500 mr-2" />
          <h3 className="text-lg font-medium text-gray-900">Search & Filter</h3>
          {hasActiveFilters && (
            <span className="ml-2 inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              {Object.values(filters).filter(v => v && v.trim() !== '').length} active
            </span>
          )}
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {/* Quick Search Bar */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes by title..."
            value={filters.title}
            onChange={(e) => handleFilterChange('title', e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {/* Cuisine Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cuisine
              </label>
              <select
                value={filters.cuisine}
                onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Cuisines</option>
                {cuisines.map(cuisine => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating
              </label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Any Rating</option>
                <option value=">=4.5">4.5+ Stars</option>
                <option value=">=4.0">4.0+ Stars</option>
                <option value=">=3.5">3.5+ Stars</option>
                <option value=">=3.0">3.0+ Stars</option>
              </select>
            </div>

            {/* Total Time Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Time
              </label>
              <select
                value={filters.total_time}
                onChange={(e) => handleFilterChange('total_time', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Any Duration</option>
                <option value="<=30">Under 30 min</option>
                <option value="<=60">Under 1 hour</option>
                <option value="<=120">Under 2 hours</option>
                <option value=">120">Over 2 hours</option>
              </select>
            </div>

            {/* Calories Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Calories
              </label>
              <select
                value={filters.calories}
                onChange={(e) => handleFilterChange('calories', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Any Amount</option>
                <option value="<=200">Under 200 cal</option>
                <option value="<=400">Under 400 cal</option>
                <option value="<=600">Under 600 cal</option>
                <option value=">600">Over 600 cal</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 mt-4 pt-4 border-t">
            <button
              onClick={handleClear}
              className="flex items-center px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4 mr-2" />
              Clear All
            </button>
            <button
              onClick={handleSearch}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;