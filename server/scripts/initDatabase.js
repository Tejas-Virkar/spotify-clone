const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDatabase() {
  let connection;
  
  try {
    // Connect to MySQL without database name first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('Connected to MySQL server');

    // Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`Database ${process.env.DB_NAME} created or already exists`);

    // Switch to the database
    await connection.query(`USE ${process.env.DB_NAME}`);

    // Create tables
    const tables = [
      // Users table
      `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        display_name VARCHAR(100),
        profile_image VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,

      // Artists table
      `CREATE TABLE IF NOT EXISTS artists (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        image_url VARCHAR(255),
        bio TEXT,
        followers_count INT DEFAULT 0,
        monthly_listeners INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`,

      // Albums table
      `CREATE TABLE IF NOT EXISTS albums (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        artist_id INT,
        release_year INT,
        cover_image VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE SET NULL
      )`,

      // Songs table
      `CREATE TABLE IF NOT EXISTS songs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        artist_id INT,
        album_id INT,
        duration_seconds INT NOT NULL,
        file_path VARCHAR(255),
        cover_image VARCHAR(255),
        play_count INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE SET NULL,
        FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE SET NULL
      )`,

      // Playlists table
      `CREATE TABLE IF NOT EXISTS playlists (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        user_id INT NOT NULL,
        cover_image VARCHAR(255),
        is_public BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,

      // Playlist songs junction table
      `CREATE TABLE IF NOT EXISTS playlist_songs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        playlist_id INT NOT NULL,
        song_id INT NOT NULL,
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        position INT NOT NULL,
        FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
        FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
        UNIQUE KEY unique_playlist_song_position (playlist_id, position),
        UNIQUE KEY unique_playlist_song (playlist_id, song_id)
      )`,

      // Liked songs table
      `CREATE TABLE IF NOT EXISTS liked_songs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        song_id INT NOT NULL,
        liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_song (user_id, song_id)
      )`,

      // Recently played table
      `CREATE TABLE IF NOT EXISTS recently_played (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        song_id INT NOT NULL,
        played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
      )`,

      // User library (saved albums and artists)
      `CREATE TABLE IF NOT EXISTS user_library (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        item_type ENUM('album', 'artist') NOT NULL,
        item_id INT NOT NULL,
        saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_item (user_id, item_type, item_id)
      )`
    ];

    // Create all tables
    for (const table of tables) {
      await connection.execute(table);
    }

    console.log('All tables created successfully');

    // Insert sample data
    await insertSampleData(connection);

    console.log('Database initialization completed successfully!');

  } catch (error) {
    console.error('Database initialization failed:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

async function insertSampleData(connection) {
  try {
    // Insert sample artists
    const [artistsResult] = await connection.execute(`
      INSERT IGNORE INTO artists (name, image_url, bio, followers_count, monthly_listeners) VALUES 
      ('The Weeknd', 'https://picsum.photos/seed/the-weeknd/300/300.jpg', 'Canadian singer, songwriter, and record producer', 75200000, 91500000),
      ('Ed Sheeran', 'https://picsum.photos/seed/ed-sheeran/300/300.jpg', 'English singer-songwriter', 52100000, 82300000),
      ('Billie Eilish', 'https://picsum.photos/seed/billie-eilish/300/300.jpg', 'American singer and songwriter', 68900000, 78400000),
      ('Lewis Capaldi', 'https://picsum.photos/seed/lewis-capaldi/300/300.jpg', 'Scottish singer-songwriter', 12300000, 45600000),
      ('Tones and I', 'https://picsum.photos/seed/tones-and-i/300/300.jpg', 'Australian singer-songwriter', 8900000, 34500000),
      ('Post Malone', 'https://picsum.photos/seed/post-malone/300/300.jpg', 'American rapper, singer, and songwriter', 45600000, 67800000),
      ('Maroon 5', 'https://picsum.photos/seed/maroon-5/300/300.jpg', 'American pop rock band', 34500000, 56700000),
      ('Shawn Mendes', 'https://picsum.photos/seed/shawn-mendes/300/300.jpg', 'Canadian singer-songwriter', 28900000, 54300000)
    `);

    // Insert sample albums
    await connection.execute(`
      INSERT IGNORE INTO albums (title, artist_id, release_year, cover_image) VALUES 
      ('After Hours', 1, 2020, 'https://picsum.photos/seed/after-hours/300/300.jpg'),
      ('÷ (Divide)', 2, 2017, 'https://picsum.photos/seed/divide/300/300.jpg'),
      ('When We All Fall Asleep', 3, 2019, 'https://picsum.photos/seed/when-we-all-fall/300/300.jpg'),
      ('Divinely Uninspired', 4, 2019, 'https://picsum.photos/seed/divinely-uninspired/300/300.jpg'),
      ('The Kids Are Coming', 5, 2019, 'https://picsum.photos/seed/the-kids-are-coming/300/300.jpg'),
      ('Hollywoods Bleeding', 6, 2019, 'https://picsum.photos/seed/hollywoods-bleeding/300/300.jpg'),
      ('Memories', 7, 2019, 'https://picsum.photos/seed/memories-album/300/300.jpg'),
      ('Señorita', 8, 2019, 'https://picsum.photos/seed/senorita-album/300/300.jpg')
    `);

    // Insert sample songs
    await connection.execute(`
      INSERT IGNORE INTO songs (title, artist_id, album_id, duration_seconds, cover_image) VALUES 
      ('Blinding Lights', 1, 1, 200, 'https://picsum.photos/seed/blinding-lights/300/300.jpg'),
      ('Shape of You', 2, 2, 233, 'https://picsum.photos/seed/shape-of-you/300/300.jpg'),
      ('Someone You Loved', 4, 4, 182, 'https://picsum.photos/seed/someone-you-loved/300/300.jpg'),
      ('Dance Monkey', 5, 5, 209, 'https://picsum.photos/seed/dance-monkey/300/300.jpg'),
      ('Circles', 6, 6, 215, 'https://picsum.photos/seed/circles/300/300.jpg'),
      ('Memories', 7, 7, 189, 'https://picsum.photos/seed/memories-song/300/300.jpg'),
      ('Señorita', 8, 8, 191, 'https://picsum.photos/seed/senorita-song/300/300.jpg'),
      ('Bad Guy', 3, 3, 194, 'https://picsum.photos/seed/bad-guy/300/300.jpg')
    `);

    // Insert sample user
    await connection.execute(`
      INSERT IGNORE INTO users (username, email, password_hash, display_name) VALUES 
      ('testuser', 'test@example.com', '$2a$10$example_hash', 'Test User')
    `);

    // Insert sample playlists
    await connection.execute(`
      INSERT IGNORE INTO playlists (name, description, user_id, cover_image, is_public) VALUES 
      ('Liked Songs', 'Your favorite songs', 1, 'https://picsum.photos/seed/liked-songs/300/300.jpg', FALSE),
      ('Chill Vibes', 'Relax and unwind', 1, 'https://picsum.photos/seed/chill-vibes/300/300.jpg', TRUE),
      ('Workout Mix', 'High energy tracks', 1, 'https://picsum.photos/seed/workout-mix/300/300.jpg', TRUE),
      ('Party Hits', 'Dance floor favorites', 1, 'https://picsum.photos/seed/party-hits/300/300.jpg', TRUE)
    `);

    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
}

// Run the initialization
initDatabase();
