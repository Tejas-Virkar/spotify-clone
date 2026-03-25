const pool = require('../config/database');

class Song {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT s.*, a.name as artist_name, al.title as album_title 
        FROM songs s
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        ORDER BY s.play_count DESC
      `);
      return rows;
    } catch (error) {
      throw new Error('Error fetching songs: ' + error.message);
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT s.*, a.name as artist_name, al.title as album_title 
        FROM songs s
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE s.id = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching song: ' + error.message);
    }
  }

  static async search(query, filters = {}) {
    try {
      let sql = `
        SELECT s.*, a.name as artist_name, al.title as album_title 
        FROM songs s
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE 1=1
      `;
      const params = [];

      if (query) {
        sql += ` AND (s.title LIKE ? OR a.name LIKE ? OR al.title LIKE ?)`;
        const searchTerm = `%${query}%`;
        params.push(searchTerm, searchTerm, searchTerm);
      }

      if (filters.artist_id) {
        sql += ` AND s.artist_id = ?`;
        params.push(filters.artist_id);
      }

      if (filters.album_id) {
        sql += ` AND s.album_id = ?`;
        params.push(filters.album_id);
      }

      if (filters.genre) {
        sql += ` AND s.genre = ?`;
        params.push(filters.genre);
      }

      sql += ` ORDER BY s.play_count DESC LIMIT 50`;

      const [rows] = await pool.execute(sql, params);
      return rows;
    } catch (error) {
      throw new Error('Error searching songs: ' + error.message);
    }
  }

  static async incrementPlayCount(songId) {
    try {
      await pool.execute(
        'UPDATE songs SET play_count = play_count + 1 WHERE id = ?',
        [songId]
      );
    } catch (error) {
      throw new Error('Error updating play count: ' + error.message);
    }
  }

  static async getPopular(limit = 10) {
    try {
      const [rows] = await pool.query(`
        SELECT s.*, a.name as artist_name, al.title as album_title 
        FROM songs s
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        ORDER BY s.play_count DESC
        LIMIT ${parseInt(limit)}
      `);
      return rows;
    } catch (error) {
      throw new Error('Error fetching popular songs: ' + error.message);
    }
  }

  static async getByArtist(artistId) {
    try {
      const [rows] = await pool.execute(`
        SELECT s.*, al.title as album_title 
        FROM songs s
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE s.artist_id = ?
        ORDER BY al.release_year DESC, s.title ASC
      `, [artistId]);
      return rows;
    } catch (error) {
      throw new Error('Error fetching artist songs: ' + error.message);
    }
  }

  static async getByAlbum(albumId) {
    try {
      const [rows] = await pool.execute(`
        SELECT s.*, a.name as artist_name 
        FROM songs s
        LEFT JOIN artists a ON s.artist_id = a.id
        WHERE s.album_id = ?
        ORDER BY s.id ASC
      `, [albumId]);
      return rows;
    } catch (error) {
      throw new Error('Error fetching album songs: ' + error.message);
    }
  }
}

module.exports = Song;
