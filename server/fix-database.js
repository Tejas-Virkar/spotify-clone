const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'spotify_clone'
    });

    console.log('Connected to database');

    // Fix the item_type column
    console.log('Fixing item_type column...');
    await connection.execute('ALTER TABLE user_library MODIFY COLUMN item_type VARCHAR(50) NOT NULL');
    console.log('✅ item_type column fixed');

    // Update existing records to use 'song' instead of 's'
    console.log('Updating existing records...');
    await connection.execute("UPDATE user_library SET item_type = 'song' WHERE item_type = 's'");
    console.log('✅ Existing records updated');

    // Add some sample liked songs if none exist
    const [existing] = await connection.execute('SELECT COUNT(*) as count FROM user_library WHERE user_id = 1 AND item_type = "song"');
    
    if (existing[0].count === 0) {
      console.log('Adding sample liked songs...');
      await connection.execute(`
        INSERT INTO user_library (user_id, item_type, item_id, saved_at) VALUES 
        (1, 'song', 1, NOW()),
        (1, 'song', 2, NOW()),
        (1, 'song', 3, NOW())
      `);
      console.log('✅ Sample liked songs added');
    }

    await connection.end();
    console.log('🎉 Database fix completed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing database:', error.message);
    process.exit(1);
  }
}

fixDatabase();
