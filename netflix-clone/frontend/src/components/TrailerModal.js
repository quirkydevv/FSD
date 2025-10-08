import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import { fetchMovieTrailer } from '../services/api';

const TrailerModal = ({ movie, onClose }) => {
  const [trailerUrl, setTrailerUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTrailer = async () => {
      try {
        setLoading(true);
        const trailer = await fetchMovieTrailer(movie.id);
        setTrailerUrl(trailer);
      } catch (error) {
        console.error('Error fetching trailer:', error);
        // Don't show error to user, just show "no trailer available"
        setTrailerUrl(null);
      } finally {
        setLoading(false);
      }
    };

    if (movie) {
      getTrailer();
    }
  }, [movie]);

  const opts = {
    height: '400',
    width: '100%',
    playerVars: {
      autoplay: 1,
      controls: 1,
      rel: 0,
      showinfo: 0,
      mute: 0,
    },
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-netflix-black rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Video Section */}
        <div className="relative">
          {loading ? (
            <div className="h-96 bg-gray-800 rounded-t-lg flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-netflix-red"></div>
            </div>
          ) : trailerUrl ? (
            <div className="rounded-t-lg overflow-hidden">
              <YouTube videoId={trailerUrl} opts={opts} />
            </div>
          ) : (
            <div 
              className="h-96 bg-cover bg-center rounded-t-lg flex items-center justify-center relative"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
              }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10 bg-black/80 p-6 rounded-lg text-center">
                <svg className="w-16 h-16 text-netflix-light-gray mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <p className="text-white text-lg font-semibold mb-2">Trailer Not Available</p>
                <p className="text-netflix-light-gray text-sm">
                  Sorry, no trailer is available for this title at the moment.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Movie Info */}
        <div className="p-6 text-white">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {movie.title || movie.name}
              </h2>
              
              <div className="flex items-center space-x-4 mb-4 text-sm">
                {movie.vote_average && (
                  <span className="text-green-400 font-semibold">
                    {Math.round(movie.vote_average * 10)}% Match
                  </span>
                )}
                {movie.release_date && (
                  <span className="text-netflix-light-gray">
                    {new Date(movie.release_date).getFullYear()}
                  </span>
                )}
                <span className="px-2 py-1 border border-netflix-light-gray text-netflix-light-gray text-xs rounded">
                  HD
                </span>
              </div>

              <p className="text-netflix-light-gray leading-relaxed mb-6">
                {movie.overview}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mb-6">
                <button className="flex items-center px-6 py-2 bg-white text-black font-semibold rounded hover:bg-white/80 transition-colors duration-200">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Play
                </button>
                
                <button className="flex items-center px-6 py-2 bg-netflix-gray text-white font-semibold rounded hover:bg-netflix-gray/80 transition-colors duration-200">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  Add to List
                </button>
                
                <button className="flex items-center px-6 py-2 bg-transparent border border-netflix-light-gray text-white font-semibold rounded hover:border-white transition-colors duration-200">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  Like
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="md:w-80">
              <div className="space-y-4 text-sm">
                {movie.genre_ids && (
                  <div>
                    <span className="text-netflix-light-gray">Genres: </span>
                    <span className="text-white">Action, Drama, Thriller</span>
                  </div>
                )}
                
                {movie.vote_average && (
                  <div>
                    <span className="text-netflix-light-gray">Rating: </span>
                    <span className="text-white">{movie.vote_average.toFixed(1)}/10</span>
                  </div>
                )}
                
                {movie.original_language && (
                  <div>
                    <span className="text-netflix-light-gray">Language: </span>
                    <span className="text-white">{movie.original_language.toUpperCase()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
