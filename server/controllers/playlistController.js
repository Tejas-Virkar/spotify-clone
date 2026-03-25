const Playlist = require('../models/Playlist');

const playlistController = {
  // Get all playlists
  async getAllPlaylists(req, res) {
    try {
      const userId = req.user ? req.user.id : null;
      const playlists = await Playlist.getAll(userId);
      res.json(playlists);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get playlist by ID
  async getPlaylistById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user ? req.user.id : null;
      
      const playlist = await Playlist.getById(id, userId);
      
      if (!playlist) {
        return res.status(404).json({ error: 'Playlist not found' });
      }
      
      res.json(playlist);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create playlist
  async createPlaylist(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { name, description, cover_image, is_public } = req.body;
      
      if (!name) {
        return res.status(400).json({ error: 'Playlist name is required' });
      }
      
      const playlistData = {
        name,
        description,
        user_id: req.user.id,
        cover_image,
        is_public
      };
      
      const playlist = await Playlist.create(playlistData);
      res.status(201).json(playlist);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update playlist
  async updatePlaylist(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id } = req.params;
      const { name, description, cover_image, is_public } = req.body;
      
      const playlistData = {
        name,
        description,
        cover_image,
        is_public
      };
      
      const playlist = await Playlist.update(id, playlistData, req.user.id);
      
      if (!playlist) {
        return res.status(404).json({ error: 'Playlist not found or access denied' });
      }
      
      res.json(playlist);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Delete playlist
  async deletePlaylist(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id } = req.params;
      
      const success = await Playlist.delete(id, req.user.id);
      
      if (!success) {
        return res.status(404).json({ error: 'Playlist not found or access denied' });
      }
      
      res.json({ message: 'Playlist deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get playlist songs
  async getPlaylistSongs(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user ? req.user.id : null;
      
      const songs = await Playlist.getSongs(id, userId);
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Add song to playlist
  async addSongToPlaylist(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id } = req.params;
      const { song_id } = req.body;
      
      if (!song_id) {
        return res.status(400).json({ error: 'Song ID is required' });
      }
      
      const songs = await Playlist.addSong(id, song_id, req.user.id);
      res.status(201).json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Remove song from playlist
  async removeSongFromPlaylist(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id, songId } = req.params;
      
      const songs = await Playlist.removeSong(id, songId, req.user.id);
      res.json(songs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Reorder playlist songs
  async reorderPlaylistSongs(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const { id } = req.params;
      const { songs } = req.body;
      
      if (!songs || !Array.isArray(songs)) {
        return res.status(400).json({ error: 'Songs array is required' });
      }
      
      const songOrders = songs.map(song => ({
        song_id: song.song_id,
        position: song.position
      }));
      
      const updatedSongs = await Playlist.reorderSongs(id, songOrders, req.user.id);
      res.json(updatedSongs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = playlistController;
