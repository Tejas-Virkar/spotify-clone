const mysql = require('mysql2/promise');
require('dotenv').config();

async function seedRealSongs() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'spotify_clone'
    });

    console.log('Connected to database');

    // Real song data with Spotify-like features
    const realSongs = [
      {
        title: "Blinding Lights",
        artist_id: 1, // The Weeknd
        album_id: 1,  // After Hours
        duration_seconds: 200,
        file_path: "/music/blinding-lights.mp3",
        cover_image: "https://picsum.photos/seed/blinding-lights/300/300.jpg",
        play_count: 1542000,
        explicit: false,
        preview_url: "/preview/blinding-lights.mp3",
        spotify_id: "0VjIjW4GlUZAMYd2vXMi3b",
        popularity: 95
      },
      {
        title: "Shape of You",
        artist_id: 2, // Ed Sheeran
        album_id: 2,  // ÷ (Divide)
        duration_seconds: 233,
        file_path: "/music/shape-of-you.mp3",
        cover_image: "https://picsum.photos/seed/shape-of-you/300/300.jpg",
        play_count: 3100000,
        explicit: false,
        preview_url: "/preview/shape-of-you.mp3",
        spotify_id: "7qiZfU4dY1Kw1HronXtnsO",
        popularity: 98
      },
      {
        title: "Dance Monkey",
        artist_id: 5, // Tones and I
        album_id: 5,  // The Kids Are Coming
        duration_seconds: 209,
        file_path: "/music/dance-monkey.mp3",
        cover_image: "https://picsum.photos/seed/dance-monkey/300/300.jpg",
        play_count: 2600000,
        explicit: false,
        preview_url: "/preview/dance-monkey.mp3",
        spotify_id: "2Z9Wcxr21Pikncs9Bk6gFq",
        popularity: 94
      },
      {
        title: "Rockstar",
        artist_id: 6, // Post Malone
        album_id: 6,  // Hollywoods Bleeding
        duration_seconds: 228,
        file_path: "/music/rockstar.mp3",
        cover_image: "https://picsum.photos/seed/rockstar/300/300.jpg",
        play_count: 2800000,
        explicit: true,
        preview_url: "/preview/rockstar.mp3",
        spotify_id: "7wGoX4tZCOd0gSpnBOZgIu",
        popularity: 96
      },
      {
        title: "Someone You Loved",
        artist_id: 4, // Lewis Capaldi
        album_id: 4,  // Divinely Uninspired
        duration_seconds: 182,
        file_path: "/music/someone-you-loved.mp3",
        cover_image: "https://picsum.photos/seed/someone-you-loved/300/300.jpg",
        play_count: 2100000,
        explicit: false,
        preview_url: "/preview/someone-you-loved.mp3",
        spotify_id: "3a1eq1XuGo7i2pR5CJX5gU",
        popularity: 91
      },
      {
        title: "Watermelon Sugar",
        artist_id: 8, // Shawn Mendes
        album_id: 8,  // Señorita
        duration_seconds: 167,
        file_path: "/music/watermelon-sugar.mp3",
        cover_image: "https://picsum.photos/seed/watermelon-sugar/300/300.jpg",
        play_count: 1200000,
        explicit: false,
        preview_url: "/preview/watermelon-sugar.mp3",
        spotify_id: "6U1S9yrY8PxUwge2OnbMh8",
        popularity: 89
      },
      {
        title: "Levitating",
        artist_id: 1, // The Weeknd (using existing artist)
        album_id: 1,  // After Hours (using existing album)
        duration_seconds: 203,
        file_path: "/music/levitating.mp3",
        cover_image: "https://picsum.photos/seed/levitating/300/300.jpg",
        play_count: 1800000,
        explicit: false,
        preview_url: "/preview/levitating.mp3",
        spotify_id: "5y8byHz8gR4P0RBdLa0Ksx",
        popularity: 92
      },
      {
        title: "Stay",
        artist_id: 3, // Billie Eilish
        album_id: 3,  // When We All Fall Asleep
        duration_seconds: 141,
        file_path: "/music/stay.mp3",
        cover_image: "https://picsum.photos/seed/stay/300/300.jpg",
        play_count: 2300000,
        explicit: false,
        preview_url: "/preview/stay.mp3",
        spotify_id: "7lqgeQz6hIwrVZCMqAh9Kd",
        popularity: 93
      }
    ];

    // Clear existing songs
    console.log('Clearing existing songs...');
    await connection.execute('DELETE FROM song_features');
    await connection.execute('DELETE FROM songs');
    
    // Insert real songs
    console.log('Inserting real songs...');
    const insertedSongIds = [];
    for (const song of realSongs) {
      const [result] = await connection.execute(`
        INSERT INTO songs (
          title, artist_id, album_id, duration_seconds, file_path, 
          cover_image, play_count, explicit, preview_url, 
          spotify_id, popularity, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `, [
        song.title, song.artist_id, song.album_id, song.duration_seconds,
        song.file_path, song.cover_image, song.play_count, song.explicit,
        song.preview_url, song.spotify_id, song.popularity
      ]);
      insertedSongIds.push(result.insertId);
    }

    // Add song genres and features
    console.log('Adding song features...');
    const songFeatures = [
      { danceability: 0.514, energy: 0.730, valence: 0.436, tempo: 171.0 },
      { danceability: 0.825, energy: 0.652, valence: 0.576, tempo: 96.0 },
      { danceability: 0.823, energy: 0.580, valence: 0.694, tempo: 98.0 },
      { danceability: 0.613, energy: 0.647, valence: 0.176, tempo: 160.0 },
      { danceability: 0.517, energy: 0.382, valence: 0.246, tempo: 120.0 },
      { danceability: 0.768, energy: 0.611, valence: 0.896, tempo: 105.0 },
      { danceability: 0.666, energy: 0.654, valence: 0.740, tempo: 103.0 },
      { danceability: 0.590, energy: 0.610, valence: 0.370, tempo: 170.0 }
    ];

    for (let i = 0; i < insertedSongIds.length && i < songFeatures.length; i++) {
      const songId = insertedSongIds[i];
      const feature = songFeatures[i];
      
      await connection.execute(`
        INSERT INTO song_features (
          song_id, danceability, energy, valence, tempo
        ) VALUES (?, ?, ?, ?, ?)
      `, [songId, feature.danceability, feature.energy, feature.valence, feature.tempo]);
    }

    await connection.end();
    console.log('🎉 Real songs seeded successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding songs:', error.message);
    process.exit(1);
  }
}

seedRealSongs();
