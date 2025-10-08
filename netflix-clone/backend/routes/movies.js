const express = require('express');
const router = express.Router();
const tmdbService = require('../services/tmdbService');
const Movie = require('../models/Movie');

// Cache duration in milliseconds (1 hour)
const CACHE_DURATION = 60 * 60 * 1000;
const cache = new Map();

// Cache middleware
const cacheMiddleware = (duration = CACHE_DURATION) => {
  return (req, res, next) => {
    const key = req.originalUrl;
    const cached = cache.get(key);
    
    if (cached && (Date.now() - cached.timestamp) < duration) {
      return res.json(cached.data);
    }
    
    res.sendResponse = res.json;
    res.json = (body) => {
      cache.set(key, {
        data: body,
        timestamp: Date.now()
      });
      res.sendResponse(body);
    };
    
    next();
  };
};

// Get movies by category
router.get('/:category', cacheMiddleware(), async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1 } = req.query;
    
    console.log(`Fetching ${category} movies, page ${page}`);
    
    const data = await tmdbService.getMoviesByCategory(category);
    
    if (!data || !data.results) {
      return res.status(404).json({
        message: 'No movies found for this category',
        category
      });
    }
    
    // Transform the data to match our frontend expectations
    const transformedResults = data.results.map(item => ({
      id: item.id,
      title: item.title || item.name,
      name: item.name || item.title,
      overview: item.overview,
      backdrop_path: item.backdrop_path,
      poster_path: item.poster_path,
      vote_average: item.vote_average,
      vote_count: item.vote_count,
      release_date: item.release_date || item.first_air_date,
      genre_ids: item.genre_ids,
      original_language: item.original_language,
      popularity: item.popularity,
      adult: item.adult || false
    }));
    
    res.json({
      results: transformedResults,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      category
    });
    
  } catch (error) {
    console.error(`Error fetching ${req.params.category} movies:`, error);
    
    // Fallback mock data for development when TMDB API is unavailable
    if (process.env.NODE_ENV === 'development') {
      const mockDataByCategory = {
        documentaries: [
          {
            id: 1001,
            title: "Planet Earth",
            name: "Planet Earth",
            overview: "A groundbreaking documentary series that takes you on a journey through the world's most spectacular natural habitats.",
            backdrop_path: "/rNGkmUXkt3FS9L4LdGp7gNcjXRm.jpg",
            poster_path: "/lZjRT2rIndV92VX8CWlSZbONFTB.jpg",
            vote_average: 9.2,
            vote_count: 1500,
            release_date: "2006-03-05",
            genre_ids: [99],
            original_language: "en",
            popularity: 95,
            adult: false
          },
          {
            id: 1002,
            title: "Free Solo",
            name: "Free Solo",
            overview: "Follow rock climber Alex Honnold as he prepares to achieve his lifelong dream: climbing the face of the world's most famous rock.",
            backdrop_path: "/6oxbUg5iP0W0hTxvNFWFJdqJhXl.jpg",
            poster_path: "/yXKb1ePOhxyUsRwCzaXVKMLpmse.jpg",
            vote_average: 8.1,
            vote_count: 1200,
            release_date: "2018-09-28",
            genre_ids: [99],
            original_language: "en",
            popularity: 88,
            adult: false
          },
          {
            id: 1003,
            title: "Our Planet",
            name: "Our Planet",
            overview: "Experience our planet's natural beauty and examine how climate change impacts all living creatures.",
            backdrop_path: "/3IflBBRxFvIhP2LKpazHdyIcxVD.jpg",
            poster_path: "/6ZdlP2vLEjXUfA8UqfrTQoN8Nkm.jpg",
            vote_average: 8.9,
            vote_count: 980,
            release_date: "2019-04-05",
            genre_ids: [99],
            original_language: "en",
            popularity: 92,
            adult: false
          }
        ],
        default: [
          {
            id: 1,
            title: "Sample Movie 1",
            name: "Sample Movie 1",
            overview: "This is a sample movie for testing purposes when TMDB API is unavailable.",
            backdrop_path: "/sample1.jpg",
            poster_path: "/sample1.jpg",
            vote_average: 8.5,
            vote_count: 1000,
            release_date: "2024-01-01",
            genre_ids: [28, 12],
            original_language: "en",
            popularity: 100,
            adult: false
          },
          {
            id: 2,
            title: "Sample Movie 2",
            name: "Sample Movie 2",
            overview: "Another sample movie for testing the Netflix clone interface.",
            backdrop_path: "/sample2.jpg",
            poster_path: "/sample2.jpg",
            vote_average: 7.8,
            vote_count: 800,
            release_date: "2024-02-01",
            genre_ids: [35, 18],
            original_language: "en",
            popularity: 90,
            adult: false
          }
        ]
      };

      const mockData = {
        results: mockDataByCategory[req.params.category] || mockDataByCategory.default,
        page: 1,
        total_pages: 1,
        total_results: mockDataByCategory[req.params.category]?.length || 2,
        category: req.params.category
      };
      
      return res.json(mockData);
    }
    
    res.status(500).json({
      message: 'Error fetching movies',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Get movie trailer
router.get('/:id/trailer', cacheMiddleware(), async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`Fetching trailer for movie/show ID: ${id}`);
    
    // Try to get movie trailer first, then TV trailer
    let trailerKey = await tmdbService.getMovieTrailer(id);
    
    if (!trailerKey) {
      trailerKey = await tmdbService.getTVTrailer(id);
    }
    
    if (!trailerKey) {
      return res.status(404).json({
        message: 'Trailer not available for this title',
        id,
        available: false
      });
    }
    
    res.json({
      key: trailerKey,
      url: `https://www.youtube.com/watch?v=${trailerKey}`,
      embed_url: `https://www.youtube.com/embed/${trailerKey}`
    });
    
  } catch (error) {
    console.error(`Error fetching trailer for ID ${req.params.id}:`, error);
    res.status(500).json({
      message: 'Error fetching trailer',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Search movies and TV shows
router.get('/search/:query', cacheMiddleware(30 * 60 * 1000), async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1 } = req.query;
    
    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        message: 'Search query must be at least 2 characters long'
      });
    }
    
    console.log(`Searching for: ${query}, page ${page}`);
    
    const data = await tmdbService.searchMovies(query.trim());
    
    if (!data || !data.results) {
      return res.status(404).json({
        message: 'No results found',
        query
      });
    }
    
    // Transform and filter results
    const transformedResults = data.results
      .filter(item => item.media_type !== 'person') // Filter out person results
      .map(item => ({
        id: item.id,
        title: item.title || item.name,
        name: item.name || item.title,
        overview: item.overview,
        backdrop_path: item.backdrop_path,
        poster_path: item.poster_path,
        vote_average: item.vote_average,
        vote_count: item.vote_count,
        release_date: item.release_date || item.first_air_date,
        genre_ids: item.genre_ids,
        original_language: item.original_language,
        popularity: item.popularity,
        media_type: item.media_type,
        adult: item.adult || false
      }));
    
    res.json({
      results: transformedResults,
      page: data.page,
      total_pages: data.total_pages,
      total_results: data.total_results,
      query
    });
    
  } catch (error) {
    console.error(`Error searching for "${req.params.query}":`, error);
    res.status(500).json({
      message: 'Error performing search',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Get movie details
router.get('/details/:id', cacheMiddleware(), async (req, res) => {
  try {
    const { id } = req.params;
    const { type = 'movie' } = req.query;
    
    console.log(`Fetching details for ${type} ID: ${id}`);
    
    let data;
    if (type === 'tv') {
      data = await tmdbService.getTVDetails(id);
    } else {
      data = await tmdbService.getMovieDetails(id);
    }
    
    if (!data) {
      return res.status(404).json({
        message: 'Movie/TV show not found',
        id
      });
    }
    
    res.json(data);
    
  } catch (error) {
    console.error(`Error fetching details for ID ${req.params.id}:`, error);
    res.status(500).json({
      message: 'Error fetching details',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Clear cache endpoint (for development)
router.delete('/cache', (req, res) => {
  if (process.env.NODE_ENV !== 'production') {
    cache.clear();
    res.json({ message: 'Cache cleared successfully' });
  } else {
    res.status(403).json({ message: 'Not allowed in production' });
  }
});

// Get cache stats (for development)
router.get('/cache/stats', (req, res) => {
  if (process.env.NODE_ENV !== 'production') {
    res.json({
      size: cache.size,
      keys: Array.from(cache.keys())
    });
  } else {
    res.status(403).json({ message: 'Not allowed in production' });
  }
});

module.exports = router;
