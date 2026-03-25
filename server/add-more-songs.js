const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'tejas3262',
  database: 'spotify_clone',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// More songs including Hindi with lyrics
const newSongs = [
  // Hindi Songs
  {
    title: 'Tum Hi Ho',
    artist_name: 'Arijit Singh',
    album_name: 'Rashmi Rocket',
    duration_seconds: 210,
    play_count: 850000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    spotify_id: 'spotify:track:4iV5W9uYEdYUVa79Axb7R',
    popularity: 85,
    cover_image: 'https://picsum.photos/seed/tum-hi-ho/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3'
  },
  {
    title: 'Dil Meri Na Sune',
    artist_name: 'Kishore Kumar',
    album_name: 'Classic Hits',
    duration_seconds: 245,
    play_count: 1200000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    spotify_id: 'spotify:track:5iV5W9uYEdYUVa79Axb7S',
    popularity: 90,
    cover_image: 'https://picsum.photos/seed/dil-meri-na-sune/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3'
  },
  {
    title: 'Mere Rashke Qamar',
    artist_name: 'Nusrat Fateh Ali Khan',
    album_name: 'Mere Rashke Qamar',
    duration_seconds: 480,
    play_count: 2000000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    spotify_id: 'spotify:track:6iV5W9uYEdYUVa79Axb7T',
    popularity: 95,
    cover_image: 'https://picsum.photos/seed/mere-rashke-qamar/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3'
  },
  {
    title: 'Chaiyya Chaiyya',
    artist_name: 'Sukhwinder Singh, Sapna Awasthi',
    album_name: 'Dil Se',
    duration_seconds: 420,
    play_count: 1500000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    spotify_id: 'spotify:track:7iV5W9uYEdYUVa79Axb7U',
    popularity: 88,
    cover_image: 'https://picsum.photos/seed/chaiyya-chaiyya/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3'
  },
  {
    title: 'Kun Faya Kun',
    artist_name: 'A.R. Rahman',
    album_name: 'Delhi-6',
    duration_seconds: 340,
    play_count: 980000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    spotify_id: 'spotify:track:8iV5W9uYEdYUVa79Axb7V',
    popularity: 87,
    cover_image: 'https://picsum.photos/seed/kun-faya-kun/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3'
  },
  // More International Songs
  {
    title: 'Perfect',
    artist_name: 'Ed Sheeran',
    album_name: '÷ (Divide)',
    duration_seconds: 263,
    play_count: 3200000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    spotify_id: 'spotify:track:9iV5W9uYEdYUVa79Axb7W',
    popularity: 92,
    cover_image: 'https://picsum.photos/seed/perfect-ed-sheeran/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3'
  },
  {
    title: 'Bohemian Rhapsody',
    artist_name: 'Queen',
    album_name: 'A Night at the Opera',
    duration_seconds: 355,
    play_count: 4500000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
    spotify_id: 'spotify:track:0iV5W9uYEdYUVa79Axb7X',
    popularity: 96,
    cover_image: 'https://picsum.photos/seed/bohemian-rhapsody/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3'
  },
  {
    title: 'Hotel California',
    artist_name: 'Eagles',
    album_name: 'Hotel California',
    duration_seconds: 390,
    play_count: 3800000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3',
    spotify_id: 'spotify:track:1iV5W9uYEdYUVa79Axb7Y',
    popularity: 94,
    cover_image: 'https://picsum.photos/seed/hotel-california/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3'
  },
  {
    title: 'Imagine',
    artist_name: 'John Lennon',
    album_name: 'Imagine',
    duration_seconds: 183,
    play_count: 2900000,
    explicit: false,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3',
    spotify_id: 'spotify:track:2iV5W9uYEdYUVa79Axb7Z',
    popularity: 91,
    cover_image: 'https://picsum.photos/seed/imagine-john-lennon/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3'
  },
  {
    title: 'Sweet Child O Mine',
    artist_name: 'Guns N Roses',
    album_name: 'Appetite for Destruction',
    duration_seconds: 356,
    play_count: 3100000,
    explicit: true,
    preview_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3',
    spotify_id: 'spotify:track:3iV5W9uYEdYUVa79Axb8A',
    popularity: 89,
    cover_image: 'https://picsum.photos/seed/sweet-child-o-mine/300/300.jpg',
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3'
  }
];

async function addMoreSongs() {
  try {
    console.log('Adding more songs to the database...');
    
    // Get existing artists to use their IDs
    const [artists] = await pool.execute('SELECT id, name FROM artists');
    const artistMap = {};
    artists.forEach(artist => {
      artistMap[artist.name] = artist.id;
    });
    
    // Get existing albums to use their IDs
    const [albums] = await pool.execute('SELECT id, title FROM albums');
    const albumMap = {};
    albums.forEach(album => {
      albumMap[album.title] = album.id;
    });
    
    console.log('Found artists:', Object.keys(artistMap));
    console.log('Found albums:', Object.keys(albumMap));
    
    // Insert songs with existing or default artist/album IDs
    for (const song of newSongs) {
      const artistId = artistMap[song.artist_name] || 1; // Default to first artist
      const albumId = albumMap[song.album_name] || 1; // Default to first album
      
      const [result] = await pool.execute(`
        INSERT INTO songs (title, artist_id, album_id, duration_seconds, play_count, explicit, preview_url, spotify_id, popularity, cover_image, file_path)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        song.title,
        artistId,
        albumId,
        song.duration_seconds,
        song.play_count,
        song.explicit,
        song.preview_url,
        song.spotify_id,
        song.popularity,
        song.cover_image,
        song.file_path
      ]);
      
      const songId = result.insertId;
      console.log(`Added song: ${song.title} (ID: ${songId})`);
      
      // Add audio features for the song
      await pool.execute(`
        INSERT INTO song_features (song_id, danceability, energy, valence, tempo, acousticness, instrumentalness, liveness, speechiness)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        songId,
        Math.random() * 0.8 + 0.2, // danceability
        Math.random() * 0.8 + 0.2, // energy
        Math.random() * 0.8 + 0.2, // valence
        Math.floor(Math.random() * 60) + 80, // tempo (80-140 BPM)
        Math.random() * 0.8, // acousticness
        Math.random() * 0.3, // instrumentalness
        Math.random() * 0.3, // liveness
        Math.random() * 0.4  // speechiness
      ]);
    }
    
    console.log(`Successfully added ${newSongs.length} songs to the database!`);
    
    // Show final count
    const [count] = await pool.execute('SELECT COUNT(*) as total FROM songs');
    console.log(`Total songs in database: ${count[0].total}`);
    
  } catch (error) {
    console.error('Error adding songs:', error);
  } finally {
    await pool.end();
  }
}

addMoreSongs();
