import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';
import TrailerModal from './components/TrailerModal';
import { fetchMoviesByCategory } from './services/api';

function App() {
  const [movies, setMovies] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState({ current: 0, total: 0 });

  const categories = [
    { title: 'Trending Now', endpoint: 'trending' },
    { title: 'Top Rated', endpoint: 'top-rated' },
    { title: 'Netflix Originals', endpoint: 'netflix-originals' },
    { title: 'Action Movies', endpoint: 'action' },
    { title: 'Comedy Movies', endpoint: 'comedy' },
    { title: 'Horror Movies', endpoint: 'horror' },
    { title: 'Romance Movies', endpoint: 'romance' },
  ];

  useEffect(() => {
    const loadMovies = async () => {
      console.log('Starting to load movies...');
      setLoading(true);
      setLoadingProgress({ current: 0, total: categories.length });
      
      // Set a maximum loading time of 15 seconds for all categories
      const loadingTimeout = setTimeout(() => {
        console.log('Loading timeout reached, showing app anyway');
        setLoading(false);
      }, 15000);
      
      try {
        const movieData = {};
        
        // Load categories sequentially with delays to avoid overwhelming the API
        for (let i = 0; i < categories.length; i++) {
          const category = categories[i];
          try {
            console.log(`Loading ${category.endpoint}... (${i + 1}/${categories.length})`);
            setLoadingProgress({ current: i + 1, total: categories.length });
            
            // Add delay between requests to respect rate limits
            if (i > 0) {
              await new Promise(resolve => setTimeout(resolve, 1000));
            }
            
            const data = await fetchMoviesByCategory(category.endpoint);
            movieData[category.endpoint] = Array.isArray(data) ? data : [];
            console.log(`✅ Loaded ${category.endpoint}:`, data.length, 'items');
            
            // Update movies state progressively so user sees content loading
            setMovies({...movieData});
            
          } catch (error) {
            console.error(`❌ Error loading ${category.endpoint}:`, error);
            movieData[category.endpoint] = [];
          }
        }
        
        setMovies(movieData);
        console.log('All movies loaded:', movieData);
        clearTimeout(loadingTimeout);
        setLoading(false);
      } catch (error) {
        console.error('Error loading movies:', error);
        clearTimeout(loadingTimeout);
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedMovie(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-netflix-red mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading Netflix Clone...</p>
          <p className="text-netflix-light-gray text-sm mt-2">Fetching movies from TMDB API...</p>
          
          {/* Progress indicator */}
          {loadingProgress.total > 0 && (
            <div className="mt-4">
              <p className="text-netflix-light-gray text-xs mb-2">
                Loading category {loadingProgress.current} of {loadingProgress.total}
              </p>
              <div className="w-64 bg-gray-700 rounded-full h-2 mx-auto">
                <div 
                  className="bg-netflix-red h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(loadingProgress.current / loadingProgress.total) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="App bg-netflix-black min-h-screen">
      <Navbar />
      <Banner movies={movies['trending'] || []} onMovieClick={handleMovieClick} />
      
      <div className="relative z-10 -mt-32">
        {categories.map((category) => {
          const categoryMovies = movies[category.endpoint] || [];
          return (
            <MovieRow
              key={category.endpoint}
              title={category.title}
              movies={categoryMovies}
              onMovieClick={handleMovieClick}
              isLargeRow={category.endpoint === 'netflix-originals'}
            />
          );
        })}
      </div>

      {showModal && selectedMovie && (
        <TrailerModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
