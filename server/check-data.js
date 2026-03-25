const mysql = require('mysql2/promise');
require('dotenv').config();

async function checkData() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'spotify_clone'
    });

    console.log('Connected to database');

    // Check existing artists
    const [artists] = await connection.execute('SELECT * FROM artists LIMIT 10');
    console.log('Artists:', artists);

    // Check existing albums
    const [albums] = await connection.execute('SELECT * FROM albums LIMIT 10');
    console.log('Albums:', albums);

    await connection.end();
    
  } catch (error) {
    console.error('❌ Error checking data:', error.message);
    process.exit(1);
  }
}

checkData();
