const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function updatePassword() {
  let connection;
  
  try {
    // Connect to database
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('Connected to database');

    // Hash the new password
    const saltRounds = 10;
    const newPassword = 'password123';
    const password_hash = await bcrypt.hash(newPassword, saltRounds);

    // Update the test user password
    await connection.execute(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [password_hash, 'test@example.com']
    );

    console.log('Password updated successfully for test@example.com');
    console.log('New password: password123');

  } catch (error) {
    console.error('Error updating password:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

updatePassword();
