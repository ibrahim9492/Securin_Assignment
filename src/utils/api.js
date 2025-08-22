import axios from 'axios';

const API_BASE_URL = 'https://securin-assignment-htk4.onrender.com/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Fetch all recipes with pagination
export const fetchRecipes = async (page = 1, limit = 15) => {
  try {
    const response = await api.get('/recipes', {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch recipes');
  }
};

// Search recipes with filters
export const searchRecipes = async (filters) => {
  try {
    const response = await api.get('/recipes/search', {
      params: filters
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to search recipes');
  }
};

// Fetch unique cuisines
export const fetchCuisines = async () => {
  try {
    const response = await api.get('/recipes/cuisines');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch cuisines');
  }
};

export default api;