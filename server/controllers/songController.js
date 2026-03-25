const Song = require('../models/Song');
const User = require('../models/User');

const songController = {
  // Get all songs
  async getAllSongs(req, res) {
    try {
      const songs = await Song.getAll();
      
      // Add liked status if user is authenticated
      if (req.user) {
        for (let song of songs) {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        }
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get song by ID
  async getSongById(req, res) {
    try {
      const { id } = req.params;
      const song = await Song.getById(id);
      
      if (!song) {
        return res.status(404).json({ error: 'Song not found' });
      }
      
      // Add liked status if user is authenticated
      if (req.user) {
        song.is_liked = await User.isSongLiked(req.user.id, song.id);
      }
      
      res.json(song);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Search songs
  async searchSongs(req, res) {
    try {
      const { q, artist_id, album_id, genre } = req.query;
      const filters = {};
      
      if (artist_id) filters.artist_id = artist_id;
      if (album_id) filters.album_id = album_id;
      if (genre) filters.genre = genre;
      
      const songs = await Song.search(q, filters);
      
      // Add liked status if user is authenticated
      if (req.user) {
        for (let song of songs) {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        }
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get popular songs
  async getPopularSongs(req, res) {
    try {
      const { limit = 10 } = req.query;
      const songs = await Song.getPopular(parseInt(limit));
      
      // Add liked status if user is authenticated
      if (req.user) {
        for (let song of songs) {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        }
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get songs by artist
  async getSongsByArtist(req, res) {
    try {
      const { artistId } = req.params;
      const songs = await Song.getByArtist(artistId);
      
      // Add liked status if user is authenticated
      if (req.user) {
        for (let song of songs) {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        }
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get songs by album
  async getSongsByAlbum(req, res) {
    try {
      const { albumId } = req.params;
      const songs = await Song.getByAlbum(albumId);
      
      // Add liked status if user is authenticated
      if (req.user) {
        for (let song of songs) {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        }
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Play song (increment play count and add to recently played)
  async playSong(req, res) {
    try {
      const { id } = req.params;
      
      // Verify song exists
      const song = await Song.getById(id);
      if (!song) {
        return res.status(404).json({ error: 'Song not found' });
      }
      
      // Increment play count
      await Song.incrementPlayCount(id);
      
      // Add to recently played if user is authenticated
      if (req.user) {
        await User.addToRecentlyPlayed(req.user.id, id);
      }
      
      res.json({ message: 'Song played successfully', song });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Like/Unlike song
  async toggleLikeSong(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id } = req.params;
      const userId = req.user.id;
      
      // Verify song exists
      const song = await Song.getById(id);
      if (!song) {
        return res.status(404).json({ error: 'Song not found' });
      }
      
      // Check if song is already liked
      const isLiked = await User.isSongLiked(userId, id);
      
      if (isLiked) {
        // Unlike the song
        await User.unlikeSong(userId, id);
        res.json({ message: 'Song unliked', liked: false });
      } else {
        // Like the song
        await User.likeSong(userId, id);
        res.json({ message: 'Song liked', liked: true });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get liked songs
  async getLikedSongs(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const songs = await User.getLikedSongs(req.user.id);
      
      // Add liked status (should all be true, but for consistency)
      for (let song of songs) {
        song.is_liked = true;
      }
      
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get recently played songs
  async getRecentlyPlayed(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { limit = 50 } = req.query;
      const songs = await User.getRecentlyPlayed(req.user.id, parseInt(limit));
      
      // Add liked status for each song
      for (let song of songs) {
        try {
          song.is_liked = await User.isSongLiked(req.user.id, song.id);
        } catch (error) {
          // If we can't check liked status, default to false
          song.is_liked = false;
        }
      }
      
      res.json(songs);
    } catch (error) {
      console.error('Error in getRecentlyPlayed:', error);
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = songController;
