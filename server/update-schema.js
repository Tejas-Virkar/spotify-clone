const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateSchema() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'spotify_clone'
    });

    console.log('Connected to database');

    // Add missing columns to songs table
    console.log('Adding explicit column...');
    try {
      await connection.execute('ALTER TABLE songs ADD COLUMN explicit BOOLEAN DEFAULT FALSE');
      console.log('✅ explicit column added');
    } catch (error) {
      if (!error.message.includes('Duplicate column name')) {
        throw error;
      }
      console.log('⚠️ explicit column already exists');
    }

    console.log('Adding preview_url column...');
    try {
      await connection.execute('ALTER TABLE songs ADD COLUMN preview_url VARCHAR(500)');
      console.log('✅ preview_url column added');
    } catch (error) {
      if (!error.message.includes('Duplicate column name')) {
        throw error;
      }
      console.log('⚠️ preview_url column already exists');
    }

    console.log('Adding spotify_id column...');
    try {
      await connection.execute('ALTER TABLE songs ADD COLUMN spotify_id VARCHAR(100)');
      console.log('✅ spotify_id column added');
    } catch (error) {
      if (!error.message.includes('Duplicate column name')) {
        throw error;
      }
      console.log('⚠️ spotify_id column already exists');
    }

    console.log('Adding popularity column...');
    try {
      await connection.execute('ALTER TABLE songs ADD COLUMN popularity INT DEFAULT 0');
      console.log('✅ popularity column added');
    } catch (error) {
      if (!error.message.includes('Duplicate column name')) {
        throw error;
      }
      console.log('⚠️ popularity column already exists');
    }

    // Create song_features table
    console.log('Creating song_features table...');
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS song_features (
          id INT AUTO_INCREMENT PRIMARY KEY,
          song_id INT NOT NULL,
          danceability DECIMAL(3,2),
          energy DECIMAL(3,2),
          valence DECIMAL(3,2),
          tempo DECIMAL(6,1),
          acousticness DECIMAL(3,2),
          instrumentalness DECIMAL(3,2),
          liveness DECIMAL(3,2),
          speechiness DECIMAL(3,2),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
          INDEX idx_song_id (song_id)
        )
      `);
      console.log('✅ song_features table created');
    } catch (error) {
      console.log('⚠️ song_features table already exists');
    }

    await connection.end();
    console.log('🎉 Schema updated successfully!');
    
  } catch (error) {
    console.error('❌ Error updating schema:', error.message);
    process.exit(1);
  }
}

updateSchema();
