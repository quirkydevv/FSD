const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  tmdbId: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  overview: {
    type: String,
    required: true
  },
  releaseDate: {
    type: Date
  },
  posterPath: {
    type: String
  },
  backdropPath: {
    type: String
  },
  voteAverage: {
    type: Number,
    min: 0,
    max: 10
  },
  voteCount: {
    type: Number,
    default: 0
  },
  popularity: {
    type: Number,
    default: 0
  },
  genreIds: [{
    type: Number
  }],
  originalLanguage: {
    type: String
  },
  adult: {
    type: Boolean,
    default: false
  },
  video: {
    type: Boolean,
    default: false
  },
  categories: [{
    type: String,
    enum: ['trending', 'popular', 'top-rated', 'upcoming', 'now-playing', 'netflix-originals', 'action', 'comedy', 'horror', 'romance', 'documentaries']
  }],
  trailerKey: {
    type: String
  }
}, {
  timestamps: true
});

// Indexes for better query performance
movieSchema.index({ tmdbId: 1 });
movieSchema.index({ categories: 1 });
movieSchema.index({ voteAverage: -1 });
movieSchema.index({ popularity: -1 });
movieSchema.index({ releaseDate: -1 });

module.exports = mongoose.model('Movie', movieSchema);
