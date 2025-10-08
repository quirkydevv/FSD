import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.themoviedb.org/3' // Use TMDB API directly in production
  : 'http://localhost:5001/api';

// TMDB API Key
const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY || 'a2f958cf839675aee5e33869634fb24a';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  params: process.env.NODE_ENV === 'production' ? {
    api_key: TMDB_API_KEY
  } : {}
});


// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't log 404 errors for trailer requests (trailers not found is normal)
    const isTrailerRequest = error.config?.url?.includes('/trailer');
    const is404Error = error.response?.status === 404;
    
    if (!(isTrailerRequest && is404Error)) {
      console.error('API Error:', error);
    }
    
    return Promise.reject(error);
  }
);

// TMDB endpoint mappings
const getTMDBEndpoint = (category) => {
  const endpoints = {
    'trending': '/trending/all/day',
    'top-rated': '/movie/top_rated',
    'netflix-originals': '/discover/tv?with_networks=213',
    'action': '/discover/movie?with_genres=28',
    'comedy': '/discover/movie?with_genres=35',
    'horror': '/discover/movie?with_genres=27',
    'romance': '/discover/movie?with_genres=10749'
  };
  return endpoints[category] || '/movie/popular';
};

export const fetchMoviesByCategory = async (category) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      // In production, use TMDB API directly
      const endpoint = getTMDBEndpoint(category);
      const response = await api.get(endpoint);
      return response.data.results || [];
    } else {
      // In development, use local backend
      const response = await api.get(`/movies/${category}`);
      return response.data.results || response.data;
    }
  } catch (error) {
    console.error(`Error fetching ${category} movies:`, error);
    return [];
  }
};

export const fetchMovieTrailer = async (movieId) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      // In production, no trailers available (would need TMDB trailer endpoint)
      return null;
    } else {
      // In development, use local backend
      const response = await api.get(`/movies/${movieId}/trailer`);
      return response.data.key;
    }
  } catch (error) {
    // Only log if it's not a 404 (trailer not found is normal)
    if (error.response?.status !== 404) {
      console.error('Error fetching trailer:', error);
    }
    return null;
  }
};


