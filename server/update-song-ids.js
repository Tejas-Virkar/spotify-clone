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

// Song updates with correct artist and album IDs
const songUpdates = [
  { title: 'Tum Hi Ho', artist_id: 33, album_id: 25 },
  { title: 'Dil Meri Na Sune', artist_id: 34, album_id: 26 },
  { title: 'Mere Rashke Qamar', artist_id: 35, album_id: 27 },
  { title: 'Chaiyya Chaiyya', artist_id: 36, album_id: 28 },
  { title: 'Kun Faya Kun', artist_id: 37, album_id: 29 }
];

async function updateSongIds() {
  try {
    console.log('Updating songs with correct artist and album IDs...');
    
    for (const update of songUpdates) {
      const [result] = await pool.execute(`
        UPDATE songs SET artist_id = ?, album_id = ?
        WHERE title = ?
      `, [
        update.artist_id,
        update.album_id,
        update.title
      ]);
      
      console.log(`Updated song: ${update.title} (Artist ID: ${update.artist_id}, Album ID: ${update.album_id})`);
    }
    
    console.log('Successfully updated all songs!');
    
    // Show final state
    const [songs] = await pool.execute(`
      SELECT s.id, s.title, a.name as artist_name, al.title as album_name 
      FROM songs s 
      LEFT JOIN artists a ON s.artist_id = a.id 
      LEFT JOIN albums al ON s.album_id = al.id 
      WHERE s.id >= 49 
      ORDER BY s.id
    `);
    
    console.log('\\nUpdated songs:');
    songs.forEach(song => {
      console.log(`ID: ${song.id}, Title: ${song.title}, Artist: ${song.artist_name}, Album: ${song.album_name}`);
    });
    
  } catch (error) {
    console.error('Error updating songs:', error);
  } finally {
    await pool.end();
  }
}

updateSongIds();
