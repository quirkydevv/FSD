const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('watchlist.movieId')
      .populate('watchHistory.movieId');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ 
      message: 'Error fetching user profile',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Create new user
router.post('/', async (req, res) => {
  try {
    const { email, name, avatar } = req.body;
    
    if (!email || !name) {
      return res.status(400).json({ 
        message: 'Email and name are required' 
      });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ 
        message: 'User with this email already exists' 
      });
    }
    
    const user = new User({
      email: email.toLowerCase(),
      name,
      avatar: avatar || 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png'
    });
    
    await user.save();
    
    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ 
      message: 'Error creating user',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Add movie to watchlist
router.post('/:id/watchlist', async (req, res) => {
  try {
    const { movieId } = req.body;
    
    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' });
    }
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if movie is already in watchlist
    const existingItem = user.watchlist.find(
      item => item.movieId.toString() === movieId
    );
    
    if (existingItem) {
      return res.status(409).json({ 
        message: 'Movie already in watchlist' 
      });
    }
    
    user.watchlist.push({ movieId });
    await user.save();
    
    res.json({
      message: 'Movie added to watchlist',
      watchlist: user.watchlist
    });
  } catch (error) {
    console.error('Error adding to watchlist:', error);
    res.status(500).json({ 
      message: 'Error adding movie to watchlist',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Remove movie from watchlist
router.delete('/:id/watchlist/:movieId', async (req, res) => {
  try {
    const { id, movieId } = req.params;
    
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.watchlist = user.watchlist.filter(
      item => item.movieId.toString() !== movieId
    );
    
    await user.save();
    
    res.json({
      message: 'Movie removed from watchlist',
      watchlist: user.watchlist
    });
  } catch (error) {
    console.error('Error removing from watchlist:', error);
    res.status(500).json({ 
      message: 'Error removing movie from watchlist',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Add to watch history
router.post('/:id/history', async (req, res) => {
  try {
    const { movieId, progress = 0 } = req.body;
    
    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' });
    }
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Remove existing entry if it exists
    user.watchHistory = user.watchHistory.filter(
      item => item.movieId.toString() !== movieId
    );
    
    // Add new entry at the beginning
    user.watchHistory.unshift({ 
      movieId, 
      progress,
      watchedAt: new Date()
    });
    
    // Keep only last 50 items
    if (user.watchHistory.length > 50) {
      user.watchHistory = user.watchHistory.slice(0, 50);
    }
    
    await user.save();
    
    res.json({
      message: 'Added to watch history',
      watchHistory: user.watchHistory
    });
  } catch (error) {
    console.error('Error adding to watch history:', error);
    res.status(500).json({ 
      message: 'Error adding to watch history',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// Update user preferences
router.patch('/:id/preferences', async (req, res) => {
  try {
    const { genres, language } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (genres) user.preferences.genres = genres;
    if (language) user.preferences.language = language;
    
    await user.save();
    
    res.json({
      message: 'Preferences updated successfully',
      preferences: user.preferences
    });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({ 
      message: 'Error updating preferences',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

module.exports = router;
