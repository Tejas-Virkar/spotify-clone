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

// Hindi artists to add
const hindiArtists = [
  {
    name: 'Arijit Singh',
    image_url: 'https://picsum.photos/seed/arijit-singh/300/300.jpg',
    bio: 'One of the most versatile and successful singers in the history of Indian music and Indian cinema.',
    followers_count: 15000000,
    monthly_listeners: 8500000
  },
  {
    name: 'Kishore Kumar',
    image_url: 'https://picsum.photos/seed/kishore-kumar/300/300.jpg',
    bio: 'Legendary Indian playback singer and one of the greatest singers in the history of Indian music.',
    followers_count: 25000000,
    monthly_listeners: 12000000
  },
  {
    name: 'Nusrat Fateh Ali Khan',
    image_url: 'https://picsum.photos/seed/nusrat-fateh-ali-khan/300/300.jpg',
    bio: 'Pakistani vocalist, primarily a singer of Qawwali, a form of Sufi Islamic music.',
    followers_count: 18000000,
    monthly_listeners: 9200000
  },
  {
    name: 'Sukhwinder Singh',
    image_url: 'https://picsum.photos/seed/sukhwinder-singh/300/300.jpg',
    bio: 'Indian Bollywood singer, songwriter, and composer known for his powerful voice.',
    followers_count: 8000000,
    monthly_listeners: 4500000
  },
  {
    name: 'A.R. Rahman',
    image_url: 'https://picsum.photos/seed/ar-rahman/300/300.jpg',
    bio: 'Indian music composer, singer, and songwriter who works predominantly in Tamil and Hindi cinema.',
    followers_count: 22000000,
    monthly_listeners: 11000000
  }
];

// Hindi albums to add
const hindiAlbums = [
  {
    title: 'Rashmi Rocket',
    artist_id: null, // Will be set after artist insertion
    release_year: 2018,
    cover_image: 'https://picsum.photos/seed/rashmi-rocket/300/300.jpg'
  },
  {
    title: 'Classic Hits',
    artist_id: null, // Will be set after artist insertion
    release_year: 1995,
    cover_image: 'https://picsum.photos/seed/classic-hits/300/300.jpg'
  },
  {
    title: 'Mere Rashke Qamar',
    artist_id: null, // Will be set after artist insertion
    release_year: 2014,
    cover_image: 'https://picsum.photos/seed/mere-rashke-qamar/300/300.jpg'
  },
  {
    title: 'Dil Se',
    artist_id: null, // Will be set after artist insertion
    release_year: 1998,
    cover_image: 'https://picsum.photos/seed/dil-se/300/300.jpg'
  },
  {
    title: 'Delhi-6',
    artist_id: null, // Will be set after artist insertion
    release_year: 2009,
    cover_image: 'https://picsum.photos/seed/delhi-6/300/300.jpg'
  }
];

async function addHindiArtistsAndAlbums() {
  try {
    console.log('Adding Hindi artists and albums...');
    
    // Add artists first
    const artistMap = {};
    for (const artist of hindiArtists) {
      const [result] = await pool.execute(`
        INSERT INTO artists (name, image_url, bio, followers_count, monthly_listeners)
        VALUES (?, ?, ?, ?, ?)
      `, [
        artist.name,
        artist.image_url,
        artist.bio,
        artist.followers_count,
        artist.monthly_listeners
      ]);
      
      const artistId = result.insertId;
      artistMap[artist.name] = artistId;
      console.log(`Added artist: ${artist.name} (ID: ${artistId})`);
    }
    
    // Add albums with correct artist IDs
    for (let i = 0; i < hindiAlbums.length; i++) {
      const album = hindiAlbums[i];
      const artistName = hindiArtists[i].name;
      album.artist_id = artistMap[artistName];
      
      const [result] = await pool.execute(`
        INSERT INTO albums (title, artist_id, release_year, cover_image)
        VALUES (?, ?, ?, ?)
      `, [
        album.title,
        album.artist_id,
        album.release_year,
        album.cover_image
      ]);
      
      const albumId = result.insertId;
      console.log(`Added album: ${album.title} (ID: ${albumId})`);
    }
    
    console.log('Successfully added Hindi artists and albums!');
    
  } catch (error) {
    console.error('Error adding artists and albums:', error);
  } finally {
    await pool.end();
  }
}

addHindiArtistsAndAlbums();
