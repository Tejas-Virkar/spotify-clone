const express = require('express');
const router = express.Router();
const songController = require('../controllers/songController');
const { authenticateToken, requireAuth } = require('../middleware/auth');

// Public routes (authentication optional)
router.get('/', authenticateToken, songController.getAllSongs);
router.get('/search', authenticateToken, songController.searchSongs);
router.get('/popular', authenticateToken, songController.getPopularSongs);
router.get('/artist/:artistId', authenticateToken, songController.getSongsByArtist);
router.get('/album/:albumId', authenticateToken, songController.getSongsByAlbum);

// Protected routes (authentication required)
router.get('/liked', requireAuth, songController.getLikedSongs);
router.get('/recently-played', requireAuth, songController.getRecentlyPlayed);
router.post('/:id/like', requireAuth, songController.toggleLikeSong);
router.post('/:id/play', authenticateToken, songController.playSong);

// Specific song routes (must come after specific routes)
router.get('/:id', authenticateToken, songController.getSongById);

module.exports = router;
