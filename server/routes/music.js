const express = require('express');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Serve demo music files
router.get('/:filename', (req, res) => {
  const filename = req.params.filename;
  const musicPath = path.join(__dirname, '../../public/music', filename);
  
  // Check if file exists
  if (fs.existsSync(musicPath)) {
    res.sendFile(musicPath);
  } else {
    // Return a placeholder response or redirect to demo audio
    res.redirect(`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3`);
  }
});

module.exports = router;
