import React, { useState, useEffect } from 'react';

const Banner = ({ movies, onMovieClick }) => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    // Ensure movies is an array and has content
    const moviesList = Array.isArray(movies) ? movies : [];
    if (moviesList && moviesList.length > 0) {
      const randomMovie = moviesList[Math.floor(Math.random() * moviesList.length)];
      setMovie(randomMovie);
    }
  }, [movies]);

  const truncateString = (str, num) => {
    if (!str) return '';
    if (str.length <= num) return str;
    return str.slice(0, num) + '...';
  };

  if (!movie) {
    return (
      <div className="relative h-screen flex items-center justify-center bg-gradient-to-r from-black to-gray-900">
        <div className="animate-pulse text-center">
          <div className="h-8 bg-gray-700 rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-96 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-700 rounded w-80 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <header
      className="relative h-screen flex items-center text-white"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-16 max-w-2xl">
        <h1 className="text-3xl md:text-6xl font-bold mb-4 animate-fade-in">
          {movie.title || movie.name}
        </h1>
        
        <p className="text-lg md:text-xl mb-8 leading-relaxed animate-fade-in">
          {truncateString(movie.overview, 150)}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          <button
            onClick={() => onMovieClick(movie)}
            className="flex items-center justify-center px-8 py-3 bg-white text-black font-semibold rounded hover:bg-white/80 transition-all duration-200 transform hover:scale-105"
          >
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Play
          </button>
          
          <button
            onClick={() => onMovieClick(movie)}
            className="flex items-center justify-center px-8 py-3 bg-gray-500/70 text-white font-semibold rounded hover:bg-gray-500/50 transition-all duration-200 transform hover:scale-105"
          >
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            More Info
          </button>
        </div>

        {/* Movie Info */}
        <div className="flex items-center space-x-4 mt-6 text-sm">
          {movie.vote_average && (
            <div className="flex items-center">
              <span className="text-green-400 font-semibold">
                {Math.round(movie.vote_average * 10)}% Match
              </span>
            </div>
          )}
          {movie.release_date && (
            <span className="text-netflix-light-gray">
              {new Date(movie.release_date).getFullYear()}
            </span>
          )}
          <span className="px-2 py-1 border border-netflix-light-gray text-netflix-light-gray text-xs">
            HD
          </span>
        </div>
      </div>
    </header>
  );
};

export default Banner;
