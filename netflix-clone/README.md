# Netflix Clone

A full-stack Netflix clone built with React, Tailwind CSS, Express.js, and MongoDB. Features include movie browsing, trailer viewing, and a responsive design that mimics Netflix's interface.

## 🚀 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Movie Browsing**: Browse movies by categories (Trending, Top Rated, Action, Comedy, etc.)
- **Trailer Integration**: Watch movie trailers in a popup modal
- **Search Functionality**: Search for movies and TV shows
- **Netflix-like UI**: Authentic Netflix interface with smooth animations
- **TMDB Integration**: Real movie data from The Movie Database API
- **User Management**: User profiles and watchlist functionality
- **Animated Rows**: Smooth scrolling movie rows with hover effects

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React YouTube** - YouTube video integration

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **TMDB API** - Movie database integration

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- TMDB API Key (free from [themoviedb.org](https://www.themoviedb.org/))

## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/netflix-clone.git
cd netflix-clone
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3
MONGODB_URI=mongodb://localhost:27017/netflix-clone
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Get TMDB API Key
1. Go to [The Movie Database](https://www.themoviedb.org/)
2. Create an account
3. Go to Settings > API
4. Request an API key
5. Add the API key to your backend `.env` file

## 🚀 Running the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

### Start the Frontend Development Server
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
netflix-clone/
├── frontend/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Navbar.js
│   │   │   ├── Banner.js
│   │   │   ├── MovieRow.js
│   │   │   └── TrailerModal.js
│   │   ├── services/         # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── backend/                  # Express backend
│   ├── models/               # MongoDB models
│   │   ├── Movie.js
│   │   └── User.js
│   ├── routes/               # API routes
│   │   ├── movies.js
│   │   └── users.js
│   ├── services/             # External services
│   │   └── tmdbService.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🎯 API Endpoints

### Movies
- `GET /api/movies/:category` - Get movies by category
- `GET /api/movies/:id/trailer` - Get movie trailer
- `GET /api/movies/search/:query` - Search movies
- `GET /api/movies/details/:id` - Get movie details

### Users
- `GET /api/users/:id` - Get user profile
- `POST /api/users` - Create new user
- `POST /api/users/:id/watchlist` - Add to watchlist
- `DELETE /api/users/:id/watchlist/:movieId` - Remove from watchlist

## 🎨 Movie Categories

- Netflix Originals
- Trending Now
- Top Rated
- Action Movies
- Comedy Movies
- Horror Movies
- Romance Movies
- Documentaries

## 🔥 Firebase Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Backend Deployment
You can deploy the backend to services like:
- Heroku
- Vercel
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie data API
- [Netflix](https://netflix.com) for the design inspiration
- [React](https://reactjs.org/) and [Tailwind CSS](https://tailwindcss.com/) communities

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub or contact [your-email@example.com](mailto:your-email@example.com).

---

**Note**: This is a clone project for educational purposes only. It is not affiliated with Netflix Inc.
