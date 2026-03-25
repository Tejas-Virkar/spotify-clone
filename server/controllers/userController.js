const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

const userController = {
  // Register user
  async register(req, res) {
    try {
      const { username, email, password, display_name } = req.body;
      
      // Validate input
      if (!username || !email || !password) {
        return res.status(400).json({ 
          error: 'Username, email, and password are required' 
        });
      }
      
      if (password.length < 6) {
        return res.status(400).json({ 
          error: 'Password must be at least 6 characters long' 
        });
      }
      
      // Create user
      const user = await User.create({
        username,
        email,
        password,
        display_name
      });
      
      // Generate token
      const token = generateToken(user.id);
      
      res.status(201).json({
        message: 'User registered successfully',
        user,
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Login user
  async login(req, res) {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ 
          error: 'Email and password are required' 
        });
      }
      
      // Find user by email
      const user = await User.findByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      // Validate password
      const isValidPassword = await User.validatePassword(password, user.password_hash);
      
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      // Generate token
      const token = generateToken(user.id);
      
      // Remove password hash from response
      delete user.password_hash;
      
      res.json({
        message: 'Login successful',
        user,
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get current user
  async getCurrentUser(req, res) {
    try {
      const user = await User.getById(req.user.id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get user library
  async getUserLibrary(req, res) {
    try {
      const { type } = req.query;
      const library = await User.getLibrary(req.user.id, type);
      res.json(library);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Add item to library
  async addToLibrary(req, res) {
    try {
      const { item_type, item_id } = req.body;
      
      if (!item_type || !item_id) {
        return res.status(400).json({ 
          error: 'Item type and item ID are required' 
        });
      }
      
      if (!['album', 'artist'].includes(item_type)) {
        return res.status(400).json({ 
          error: 'Item type must be either "album" or "artist"' 
        });
      }
      
      await User.addToLibrary(req.user.id, item_type, item_id);
      res.json({ message: 'Item added to library successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Remove item from library
  async removeFromLibrary(req, res) {
    try {
      const { item_type, item_id } = req.body;
      
      if (!item_type || !item_id) {
        return res.status(400).json({ 
          error: 'Item type and item ID are required' 
        });
      }
      
      const success = await User.removeFromLibrary(req.user.id, item_type, item_id);
      
      if (!success) {
        return res.status(404).json({ error: 'Item not found in library' });
      }
      
      res.json({ message: 'Item removed from library successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Check if item is in library
  async checkLibraryStatus(req, res) {
    try {
      const { item_type, item_id } = req.query;
      
      if (!item_type || !item_id) {
        return res.status(400).json({ 
          error: 'Item type and item ID are required' 
        });
      }
      
      const isInLibrary = await User.isInLibrary(req.user.id, item_type, item_id);
      res.json({ in_library: isInLibrary });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get user's liked songs
  async getLikedSongs(req, res) {
    try {
      const likedSongs = await User.getLikedSongs(req.user.id);
      res.json(likedSongs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Toggle like status for a song
  async toggleLikeSong(req, res) {
    try {
      const { songId } = req.params;
      
      if (!songId) {
        return res.status(400).json({ error: 'Song ID is required' });
      }
      
      const result = await User.toggleLikeSong(req.user.id, songId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = userController;
