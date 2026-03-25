const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { requireAuth } = require('../middleware/auth');

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes
router.get('/me', requireAuth, userController.getCurrentUser);
router.get('/library', requireAuth, userController.getUserLibrary);
router.post('/library', requireAuth, userController.addToLibrary);
router.delete('/library', requireAuth, userController.removeFromLibrary);
router.get('/library/check', requireAuth, userController.checkLibraryStatus);
router.get('/liked-songs', requireAuth, userController.getLikedSongs);
router.post('/liked-songs/:songId', requireAuth, userController.toggleLikeSong);

module.exports = router;
