const axios = require('axios');

class TMDBService {
  constructor() {
    this.apiKey = process.env.TMDB_API_KEY;
    this.baseURL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
    this.imageBaseURL = 'https://image.tmdb.org/t/p/w500';
    
    if (!this.apiKey) {
      console.warn('TMDB_API_KEY not found in environment variables');
    }
  }

  async makeRequest(endpoint, params = {}) {
    try {
      // Add delay to respect TMDB rate limits
      await new Promise(resolve => setTimeout(resolve, 250));
      
      const response = await axios.get(`${this.baseURL}${endpoint}`, {
        params: {
          api_key: this.apiKey,
          ...params
        },
        timeout: 15000 // Increased timeout
      });
      return response.data;
    } catch (error) {
      console.error(`TMDB API Error for ${endpoint}:`, error.message);
      
      // Handle rate limiting specifically
      if (error.response?.status === 429) {
        console.log('TMDB rate limit hit, waiting 2 seconds...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        throw new Error('Rate limited by TMDB API');
      }
      
      throw new Error(`Failed to fetch data from TMDB: ${error.message}`);
    }
  }

  async getTrending(timeWindow = 'day') {
    return await this.makeRequest(`/trending/all/${timeWindow}`);
  }

  async getPopularMovies() {
    return await this.makeRequest('/movie/popular');
  }

  async getTopRatedMovies() {
    return await this.makeRequest('/movie/top_rated');
  }

  async getUpcomingMovies() {
    return await this.makeRequest('/movie/upcoming');
  }

  async getNowPlayingMovies() {
    return await this.makeRequest('/movie/now_playing');
  }

  async getMoviesByGenre(genreId) {
    return await this.makeRequest('/discover/movie', {
      with_genres: genreId
    });
  }

  async getNetflixOriginals() {
    // Netflix has network ID 213 in TMDB
    return await this.makeRequest('/discover/tv', {
      with_networks: 213
    });
  }

  async getMovieTrailer(movieId) {
    try {
      const response = await this.makeRequest(`/movie/${movieId}/videos`);
      const trailer = response.results.find(
        video => video.type === 'Trailer' && video.site === 'YouTube'
      );
      return trailer ? trailer.key : null;
    } catch (error) {
      console.error(`Error fetching trailer for movie ${movieId}:`, error.message);
      return null;
    }
  }

  async getTVTrailer(tvId) {
    try {
      const response = await this.makeRequest(`/tv/${tvId}/videos`);
      const trailer = response.results.find(
        video => video.type === 'Trailer' && video.site === 'YouTube'
      );
      return trailer ? trailer.key : null;
    } catch (error) {
      console.error(`Error fetching trailer for TV show ${tvId}:`, error.message);
      return null;
    }
  }

  async searchMovies(query) {
    return await this.makeRequest('/search/multi', {
      query: query
    });
  }

  async getMovieDetails(movieId) {
    return await this.makeRequest(`/movie/${movieId}`);
  }

  async getTVDetails(tvId) {
    return await this.makeRequest(`/tv/${tvId}`);
  }

  // Genre mappings
  getGenreCategories() {
    return {
      action: 28,
      adventure: 12,
      animation: 16,
      comedy: 35,
      crime: 80,
      documentary: 99,
      drama: 18,
      family: 10751,
      fantasy: 14,
      history: 36,
      horror: 27,
      music: 10402,
      mystery: 9648,
      romance: 10749,
      'science-fiction': 878,
      'tv-movie': 10770,
      thriller: 53,
      war: 10752,
      western: 37
    };
  }

  async getMoviesByCategory(category) {
    const genres = this.getGenreCategories();
    
    switch (category) {
      case 'trending':
        return await this.getTrending();
      case 'popular':
        return await this.getPopularMovies();
      case 'top-rated':
        return await this.getTopRatedMovies();
      case 'upcoming':
        return await this.getUpcomingMovies();
      case 'now-playing':
        return await this.getNowPlayingMovies();
      case 'netflix-originals':
        return await this.getNetflixOriginals();
      case 'action':
        return await this.getMoviesByGenre(genres.action);
      case 'comedy':
        return await this.getMoviesByGenre(genres.comedy);
      case 'horror':
        return await this.getMoviesByGenre(genres.horror);
      case 'romance':
        return await this.getMoviesByGenre(genres.romance);
      case 'documentaries':
        return await this.getMoviesByGenre(genres.documentary);
      default:
        return await this.getPopularMovies();
    }
  }
}

module.exports = new TMDBService();
