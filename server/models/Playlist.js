const pool = require('../config/database');

class Playlist {
  static async getAll(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT p.*, 
               (SELECT COUNT(*) FROM playlist_songs ps WHERE ps.playlist_id = p.id) as song_count
        FROM playlists p
        WHERE p.user_id = ? OR p.is_public = TRUE
        ORDER BY p.updated_at DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw new Error('Error fetching playlists: ' + error.message);
    }
  }

  static async getById(id, userId = null) {
    try {
      let sql = `
        SELECT p.*, u.username as creator_username,
               (SELECT COUNT(*) FROM playlist_songs ps WHERE ps.playlist_id = p.id) as song_count
        FROM playlists p
        LEFT JOIN users u ON p.user_id = u.id
        WHERE p.id = ?
      `;
      
      if (userId) {
        sql += ` AND (p.user_id = ? OR p.is_public = TRUE)`;
      }

      const [rows] = await pool.execute(sql, userId ? [id, userId] : [id]);
      return rows[0];
    } catch (error) {
      throw new Error('Error fetching playlist: ' + error.message);
    }
  }

  static async create(playlistData) {
    try {
      const { name, description, user_id, cover_image, is_public } = playlistData;
      const [result] = await pool.execute(`
        INSERT INTO playlists (name, description, user_id, cover_image, is_public)
        VALUES (?, ?, ?, ?, ?)
      `, [name, description, user_id, cover_image, is_public || false]);
      
      return await this.getById(result.insertId);
    } catch (error) {
      throw new Error('Error creating playlist: ' + error.message);
    }
  }

  static async update(id, playlistData, userId) {
    try {
      const { name, description, cover_image, is_public } = playlistData;
      await pool.execute(`
        UPDATE playlists 
        SET name = ?, description = ?, cover_image = ?, is_public = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND user_id = ?
      `, [name, description, cover_image, is_public, id, userId]);
      
      return await this.getById(id);
    } catch (error) {
      throw new Error('Error updating playlist: ' + error.message);
    }
  }

  static async delete(id, userId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM playlists WHERE id = ? AND user_id = ?',
        [id, userId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Error deleting playlist: ' + error.message);
    }
  }

  static async getSongs(id, userId = null) {
    try {
      let sql = `
        SELECT ps.position, s.*, a.name as artist_name, al.title as album_title
        FROM playlist_songs ps
        JOIN songs s ON ps.song_id = s.id
        LEFT JOIN artists a ON s.artist_id = a.id
        LEFT JOIN albums al ON s.album_id = al.id
        WHERE ps.playlist_id = ?
        ORDER BY ps.position ASC
      `;
      
      if (userId) {
        sql = `
          SELECT ps.position, s.*, a.name as artist_name, al.title as album_title
          FROM playlist_songs ps
          JOIN songs s ON ps.song_id = s.id
          LEFT JOIN artists a ON s.artist_id = a.id
          LEFT JOIN albums al ON s.album_id = al.id
          JOIN playlists p ON ps.playlist_id = p.id
          WHERE ps.playlist_id = ? AND (p.user_id = ? OR p.is_public = TRUE)
          ORDER BY ps.position ASC
        `;
      }

      const [rows] = await pool.execute(sql, userId ? [id, userId] : [id]);
      return rows;
    } catch (error) {
      throw new Error('Error fetching playlist songs: ' + error.message);
    }
  }

  static async addSong(playlistId, songId, userId) {
    try {
      // Get current max position
      const [positionResult] = await pool.execute(
        'SELECT MAX(position) as max_position FROM playlist_songs WHERE playlist_id = ?',
        [playlistId]
      );
      
      const nextPosition = (positionResult[0].max_position || 0) + 1;
      
      // Verify user owns the playlist
      const playlist = await this.getById(playlistId, userId);
      if (!playlist || playlist.user_id !== userId) {
        throw new Error('Playlist not found or access denied');
      }
      
      // Add song to playlist
      await pool.execute(
        'INSERT IGNORE INTO playlist_songs (playlist_id, song_id, position) VALUES (?, ?, ?)',
        [playlistId, songId, nextPosition]
      );
      
      return await this.getSongs(playlistId);
    } catch (error) {
      throw new Error('Error adding song to playlist: ' + error.message);
    }
  }

  static async removeSong(playlistId, songId, userId) {
    try {
      // Verify user owns the playlist
      const playlist = await this.getById(playlistId, userId);
      if (!playlist || playlist.user_id !== userId) {
        throw new Error('Playlist not found or access denied');
      }
      
      // Remove song from playlist
      await pool.execute(
        'DELETE FROM playlist_songs WHERE playlist_id = ? AND song_id = ?',
        [playlistId, songId]
      );
      
      // Reorder remaining songs
      await pool.execute(`
        UPDATE playlist_songs 
        SET position = position - 1
        WHERE playlist_id = ? AND position > (
          SELECT position FROM (
            SELECT position FROM playlist_songs 
            WHERE playlist_id = ? AND song_id = ?
          ) AS temp
        )
      `, [playlistId, playlistId, songId]);
      
      return await this.getSongs(playlistId);
    } catch (error) {
      throw new Error('Error removing song from playlist: ' + error.message);
    }
  }

  static async reorderSongs(playlistId, songOrders, userId) {
    try {
      // Verify user owns the playlist
      const playlist = await this.getById(playlistId, userId);
      if (!playlist || playlist.user_id !== userId) {
        throw new Error('Playlist not found or access denied');
      }
      
      // Update song positions
      for (const { song_id, position } of songOrders) {
        await pool.execute(
          'UPDATE playlist_songs SET position = ? WHERE playlist_id = ? AND song_id = ?',
          [position, playlistId, song_id]
        );
      }
      
      return await this.getSongs(playlistId);
    } catch (error) {
      throw new Error('Error reordering playlist songs: ' + error.message);
    }
  }
}

module.exports = Playlist;
