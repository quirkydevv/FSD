import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      show ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/70 to-transparent'
    }`}>
      <div className="flex items-center justify-between px-4 md:px-16 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <img
            src="https://logos-world.net/wp-content/uploads/2020/04/Netflix-Logo.png"
            alt="Netflix"
            className="h-6 md:h-8 cursor-pointer"
          />
          
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-white hover:text-netflix-light-gray transition-colors duration-200">
              Home
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-white transition-colors duration-200">
              TV Shows
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-white transition-colors duration-200">
              Movies
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-white transition-colors duration-200">
              New & Popular
            </a>
            <a href="#" className="text-netflix-light-gray hover:text-white transition-colors duration-200">
              My List
            </a>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white hover:text-netflix-light-gray transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </button>
            {searchOpen && (
              <input
                type="text"
                placeholder="Search..."
                className="absolute right-0 top-8 w-64 px-4 py-2 bg-black/80 border border-white/20 text-white placeholder-netflix-light-gray rounded focus:outline-none focus:border-white"
                autoFocus
              />
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-netflix-light-gray transition-colors duration-200">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </button>

          {/* Profile */}
          <div className="relative group">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
              alt="Profile"
              className="w-8 h-8 rounded cursor-pointer"
            />
            <div className="absolute right-0 top-10 w-48 bg-black/90 border border-white/20 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-2">
                <a href="#" className="block px-3 py-2 text-white hover:bg-white/10 rounded">
                  Account
                </a>
                <a href="#" className="block px-3 py-2 text-white hover:bg-white/10 rounded">
                  Help Center
                </a>
                <hr className="border-white/20 my-2" />
                <a href="#" className="block px-3 py-2 text-white hover:bg-white/10 rounded">
                  Sign out
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
