const express = require('express');
const router = express.Router();
const playlistController = require('../controllers/playlistController');
const { authenticateToken, requireAuth } = require('../middleware/auth');

// Public routes (authentication optional)
router.get('/', authenticateToken, playlistController.getAllPlaylists);
router.get('/:id', authenticateToken, playlistController.getPlaylistById);
router.get('/:id/songs', authenticateToken, playlistController.getPlaylistSongs);

// Protected routes (authentication required)
router.post('/', requireAuth, playlistController.createPlaylist);
router.put('/:id', requireAuth, playlistController.updatePlaylist);
router.delete('/:id', requireAuth, playlistController.deletePlaylist);
router.post('/:id/songs', requireAuth, playlistController.addSongToPlaylist);
router.delete('/:id/songs/:songId', requireAuth, playlistController.removeSongFromPlaylist);
router.put('/:id/songs/reorder', requireAuth, playlistController.reorderPlaylistSongs);

module.exports = router;
