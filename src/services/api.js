const API_BASE_URL = 'http://localhost:5001/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('spotify_token');
    this.user = JSON.parse(localStorage.getItem('spotify_user') || 'null');
  }

  setAuth(token, user) {
    this.token = token;
    this.user = user;
    localStorage.setItem('spotify_token', token);
    localStorage.setItem('spotify_user', JSON.stringify(user));
  }

  clearAuth() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('spotify_token');
    localStorage.removeItem('spotify_user');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Songs
  async getAllSongs() {
    return this.request('/songs');
  }

  async getSongById(id) {
    return this.request(`/songs/${id}`);
  }

  async searchSongs(query, filters = {}) {
    const params = new URLSearchParams({ q: query, ...filters });
    return this.request(`/songs/search?${params}`);
  }

  async getPopularSongs(limit = 10) {
    return this.request(`/songs/popular?limit=${limit}`);
  }

  async playSong(id) {
    return this.request(`/songs/${id}/play`, { method: 'POST' });
  }

  async toggleLikeSong(id) {
    return this.request(`/users/liked-songs/${id}`, { method: 'POST' });
  }

  async likeSong(id) {
    return this.request(`/users/liked-songs/${id}`, { method: 'POST' });
  }

  async getLikedSongs() {
    return this.request('/users/liked-songs');
  }

  async getRecentlyPlayed(limit = 50) {
    return this.request(`/songs/recently-played?limit=${limit}`);
  }

  // Playlists
  async getAllPlaylists() {
    return this.request('/playlists');
  }

  async getPlaylistById(id) {
    return this.request(`/playlists/${id}`);
  }

  async createPlaylist(playlistData) {
    return this.request('/playlists', {
      method: 'POST',
      body: JSON.stringify(playlistData),
    });
  }

  async updatePlaylist(id, playlistData) {
    return this.request(`/playlists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(playlistData),
    });
  }

  async deletePlaylist(id) {
    return this.request(`/playlists/${id}`, { method: 'DELETE' });
  }

  async getPlaylistSongs(id) {
    return this.request(`/playlists/${id}/songs`);
  }

  async addSongToPlaylist(playlistId, songId) {
    return this.request(`/playlists/${playlistId}/songs`, {
      method: 'POST',
      body: JSON.stringify({ song_id: songId }),
    });
  }

  async removeSongFromPlaylist(playlistId, songId) {
    return this.request(`/playlists/${playlistId}/songs/${songId}`, {
      method: 'DELETE',
    });
  }

  // Users
  async register(userData) {
    return this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(email, password) {
    return this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getCurrentUser() {
    return this.request('/users/me');
  }

  async getUserLibrary(type = null) {
    const params = type ? `?type=${type}` : '';
    return this.request(`/users/library${params}`);
  }

  async addToLibrary(itemType, itemId) {
    return this.request('/users/library', {
      method: 'POST',
      body: JSON.stringify({ item_type: itemType, item_id: itemId }),
    });
  }

  async removeFromLibrary(itemType, itemId) {
    return this.request('/users/library', {
      method: 'DELETE',
      body: JSON.stringify({ item_type: itemType, item_id: itemId }),
    });
  }

  async checkLibraryStatus(itemType, itemId) {
    const params = `?item_type=${itemType}&item_id=${itemId}`;
    return this.request(`/users/library/check${params}`);
  }
}

export default new ApiService();
