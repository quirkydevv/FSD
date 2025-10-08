import React, { useRef, useState } from 'react';

const MovieRow = ({ title, movies, onMovieClick, isLargeRow = false }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleClick = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  // Ensure movies is always an array
  const moviesList = Array.isArray(movies) ? movies : [];

  if (!moviesList || moviesList.length === 0) {
    return null;
  }

  return (
    <div className="px-4 md:px-16 mb-8">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4 hover:text-netflix-light-gray transition-colors duration-200">
        {title}
      </h2>
      
      <div className="group relative">
        {/* Left Arrow */}
        <button
          className={`absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/80 ${
            !isMoved && 'hidden'
          }`}
          onClick={() => handleClick('left')}
        >
          <svg className="w-6 h-6 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/80"
          onClick={() => handleClick('right')}
        >
          <svg className="w-6 h-6 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Movies Container */}
        <div
          ref={rowRef}
          className="flex overflow-x-scroll scrollbar-hide space-x-2 md:space-x-4 py-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {moviesList.map((movie) => (
            <div
              key={movie.id}
              className={`flex-shrink-0 cursor-pointer transform transition-all duration-300 hover:scale-110 hover:z-10 ${
                isLargeRow ? 'w-40 md:w-48' : 'w-32 md:w-40'
              }`}
              onClick={() => onMovieClick(movie)}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${
                  isLargeRow ? movie.poster_path : movie.backdrop_path || movie.poster_path
                }`}
                alt={movie.title || movie.name}
                className={`w-full rounded-md object-cover transition-all duration-300 ${
                  isLargeRow ? 'h-60 md:h-72' : 'h-20 md:h-24'
                }`}
                loading="lazy"
                onError={(e) => {
                  // Fallback to a placeholder or different image path
                  e.target.src = `https://via.placeholder.com/500x750/2F2F2F/FFFFFF?text=${encodeURIComponent(movie.title || movie.name)}`;
                }}
              />
              
              {/* Movie Info Overlay */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/60 transition-all duration-300 rounded-md flex items-end opacity-0 hover:opacity-100">
                <div className="p-2 md:p-4 text-white">
                  <h3 className="font-semibold text-sm md:text-base mb-1">
                    {movie.title || movie.name}
                  </h3>
                  {movie.vote_average && (
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs">{movie.vote_average.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}3
        </div>
      </div>
    </div>
  );
};

export default MovieRow;
