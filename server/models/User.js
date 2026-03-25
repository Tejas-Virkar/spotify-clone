const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    try {
      const { username, email, password, display_name } = userData;
      
      // Hash password
      const saltRounds = 10;
      const password_hash = await bcrypt.hash(password, saltRounds);
      
      const [result] = await pool.execute(`
        INSERT INTO users (username, email, password_hash, display_name)
        VALUES (?, ?, ?, ?)
      `, [username, email, password_hash, display_name || username]);
      
      return await this.getById(result.insertId);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Username or email already exists');
      }
      throw new Error('Error creating user: ' + error.message);
    }
  }

  static async findByEmail(email) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      throw new Error('Error finding user by email: ' + error.message);
    }
  }

  static async findByUsername(username) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM users WHERE username = ?',
        [username]
      );
      return rows[0];
    } catch (error) {
      throw new Error('Error finding user by username: ' + error.message);
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, username, email, display_name, profile_image, created_at FROM users WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching user: ' + error.message);
    }
  }

  static async validatePassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      throw new Error('Error validating password: ' + error.message);
    }
  }

  static async getLikedSongs(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT s.*, a.name as artist_name, al.title as album_title, ls.liked_at
        FROM liked_songs ls
        JOIN songs s ON ls.song_id = s.id
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE ls.user_id = ?
        ORDER BY ls.liked_at DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw new Error('Error fetching liked songs: ' + error.message);
    }
  }

  static async likeSong(userId, songId) {
    try {
      await pool.execute(
        'INSERT IGNORE INTO liked_songs (user_id, song_id) VALUES (?, ?)',
        [userId, songId]
      );
      return true;
    } catch (error) {
      throw new Error('Error liking song: ' + error.message);
    }
  }

  static async unlikeSong(userId, songId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM liked_songs WHERE user_id = ? AND song_id = ?',
        [userId, songId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error unliking song: ' + error.message);
    }
  }

  static async isSongLiked(userId, songId) {
    try {
      const [rows] = await pool.execute(
        'SELECT id FROM liked_songs WHERE user_id = ? AND song_id = ?',
        [userId, songId]
      );
      return rows.length > 0;
    } catch (error) {
      throw new Error('Error checking if song is liked: ' + error.message);
    }
  }

  static async getRecentlyPlayed(userId, limit = 50) {
    try {
      const [rows] = await pool.query(`
        SELECT DISTINCT s.*, a.name as artist_name, al.title as album_title, 
               MAX(rp.played_at) as last_played_at
        FROM recently_played rp
        JOIN songs s ON rp.song_id = s.id
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE rp.user_id = ${parseInt(userId)}
        GROUP BY s.id
        ORDER BY last_played_at DESC
        LIMIT ${parseInt(limit)}
      `);
      
      return rows || [];
    } catch (error) {
      throw new Error('Error fetching recently played: ' + error.message);
    }
  }

  static async addToRecentlyPlayed(userId, songId) {
    try {
      await pool.execute(
        'INSERT INTO recently_played (user_id, song_id) VALUES (?, ?)',
        [userId, songId]
      );
      
      // Keep only last 100 entries per user
      await pool.execute(`
        DELETE rp1 FROM recently_played rp1
        JOIN (
          SELECT id FROM recently_played 
          WHERE user_id = ? 
          ORDER BY played_at DESC 
          LIMIT 1 OFFSET 100
        ) rp2 ON rp1.id = rp2.id
      `, [userId]);
      
      return true;
    } catch (error) {
      throw new Error('Error adding to recently played: ' + error.message);
    }
  }

  static async getLibrary(userId, type = null) {
    try {
      let sql = `
        SELECT ul.item_type, ul.item_id, ul.saved_at,
               CASE 
                 WHEN ul.item_type = 'album' THEN al.title
                 WHEN ul.item_type = 'artist' THEN ar.name
               END as title,
               CASE 
                 WHEN ul.item_type = 'album' THEN ar.name
                 WHEN ul.item_type = 'artist' THEN NULL
               END as subtitle,
               CASE 
                 WHEN ul.item_type = 'album' THEN al.cover_image
                 WHEN ul.item_type = 'artist' THEN ar.image_url
               END as image_url
        FROM user_library ul
        LEFT JOIN albums al ON ul.item_type = 'album' AND ul.item_id = al.id
        LEFT JOIN artists ar ON ul.item_type = 'artist' AND ul.item_id = ar.id
        WHERE ul.user_id = ?
      `;
      
      const params = [userId];
      
      if (type) {
        sql += ' AND ul.item_type = ?';
        params.push(type);
      }
      
      sql += ' ORDER BY ul.saved_at DESC';
      
      const [rows] = await pool.execute(sql, params);
      return rows;
    } catch (error) {
      throw new Error('Error fetching library: ' + error.message);
    }
  }

  static async addToLibrary(userId, itemType, itemId) {
    try {
      await pool.execute(
        'INSERT IGNORE INTO user_library (user_id, item_type, item_id) VALUES (?, ?, ?)',
        [userId, itemType, itemId]
      );
      return true;
    } catch (error) {
      throw new Error('Error adding to library: ' + error.message);
    }
  }

  static async removeFromLibrary(userId, itemType, itemId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM user_library WHERE user_id = ? AND item_type = ? AND item_id = ?',
        [userId, itemType, itemId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error removing from library: ' + error.message);
    }
  }

  static async isInLibrary(userId, itemType, itemId) {
    try {
      const [rows] = await pool.execute(
        'SELECT id FROM user_library WHERE user_id = ? AND item_type = ? AND item_id = ?',
        [userId, itemType, itemId]
      );
      return rows.length > 0;
    } catch (error) {
      throw new Error('Error checking library: ' + error.message);
    }
  }


  static async toggleLikeSong(userId, songId) {
    try {
      // Check if song is already liked
      const isLiked = await this.isSongLiked(userId, songId);

      if (isLiked) {
        // Remove from liked songs
        await this.unlikeSong(userId, songId);
        return { message: 'Song removed from liked songs', liked: false };
      } else {
        // Add to liked songs
        await this.likeSong(userId, songId);
        return { message: 'Song added to liked songs', liked: true };
      }
    } catch (error) {
      throw new Error('Error toggling like: ' + error.message);
    }
  }
}

module.exports = User;
