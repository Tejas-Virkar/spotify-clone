import React, { useState } from 'react';
import { X, Music } from 'lucide-react';
import apiService from '../services/api';

const CreatePlaylistModal = ({ isOpen, onClose, onPlaylistCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cover_image: 'https://picsum.photos/seed/playlist-default/300/300.jpg',
    is_public: true
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Playlist name is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await apiService.createPlaylist(formData);
      onPlaylistCreated(response);
      onClose();
      // Reset form
      setFormData({
        name: '',
        description: '',
        cover_image: 'https://picsum.photos/seed/playlist-default/300/300.jpg',
        is_public: true
      });
    } catch (error) {
      setError(error.message || 'Failed to create playlist');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
      setError('');
      setFormData({
        name: '',
        description: '',
        cover_image: 'https://picsum.photos/seed/playlist-default/300/300.jpg',
        is_public: true
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-spotify-highlight rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Create Playlist</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
            disabled={loading}
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Playlist Name */}
          <div>
            <label className="block text-spotify-text text-sm mb-2">
              Playlist Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green"
              placeholder="My Awesome Playlist"
              disabled={loading}
              maxLength="100"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-spotify-text text-sm mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green resize-none"
              placeholder="What's your playlist about?"
              disabled={loading}
              rows="3"
              maxLength="300"
            />
          </div>

          {/* Public/Private Toggle */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="is_public"
              id="is_public"
              checked={formData.is_public}
              onChange={handleChange}
              className="w-4 h-4 text-spotify-green bg-black border-gray-700 rounded focus:ring-spotify-green"
              disabled={loading}
            />
            <label htmlFor="is_public" className="text-spotify-text text-sm">
              Make playlist public
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-3">
              <p className="text-red-500 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !formData.name.trim()}
            className="w-full bg-spotify-green text-black py-3 rounded-full font-bold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                Creating...
              </div>
            ) : (
              'Create Playlist'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePlaylistModal;
