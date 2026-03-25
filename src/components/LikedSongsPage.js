import React, { useState, useEffect } from 'react';
import { Heart, Clock, Play, MoreHorizontal } from 'lucide-react';
import apiService from '../services/api';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

const LikedSongsPage = () => {
  const { playSong, addToQueue, toggleLike } = useMusicPlayer();
  const [likedSongs, setLikedSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadLikedSongs();
  }, []);

  const loadLikedSongs = async () => {
    try {
      setLoading(true);
      const songs = await apiService.getLikedSongs();
      setLikedSongs(songs);
      setError('');
    } catch (error) {
      setError('Failed to load liked songs');
      console.error('Error loading liked songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = (song) => {
    playSong(song);
  };

  const handlePlayAll = () => {
    if (likedSongs.length > 0) {
      playSong(likedSongs[0]);
      // Add rest of songs to queue
      likedSongs.slice(1).forEach(song => addToQueue(song));
    }
  };

  const handleToggleLike = async (e, song) => {
    e.stopPropagation();
    try {
      await toggleLike(song.id);
      // Refresh the liked songs list
      await loadLikedSongs();
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
        <div className="p-8">
          <div className="animate-pulse">
            <div className="w-32 h-32 bg-spotify-highlight rounded-lg mb-6"></div>
            <div className="h-8 bg-spotify-highlight rounded w-48 mb-4"></div>
            <div className="h-4 bg-spotify-highlight rounded w-32 mb-8"></div>
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-16 bg-spotify-highlight rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center shadow-2xl">
            <Heart size={48} className="text-white" fill="white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Liked Songs</h1>
            <p className="text-spotify-text">
              {likedSongs.length} {likedSongs.length === 1 ? 'song' : 'songs'}
            </p>
          </div>
        </div>

        {/* Play Button */}
        {likedSongs.length > 0 && (
          <div className="mb-8">
            <button
              onClick={handlePlayAll}
              className="bg-spotify-green text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center space-x-2"
            >
              <Play size={20} fill="black" />
              <span>Play All</span>
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {/* No Songs Message */}
        {!loading && likedSongs.length === 0 && !error && (
          <div className="text-center py-12">
            <Heart size={64} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No liked songs yet</h3>
            <p className="text-spotify-text mb-6">
              Songs you like will appear here
            </p>
            <button
              onClick={() => window.history.back()}
              className="text-spotify-green hover:text-white transition-colors"
            >
              Discover music
            </button>
          </div>
        )}

        {/* Songs List */}
        {likedSongs.length > 0 && (
          <div className="space-y-2">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-4 px-4 py-2 text-spotify-text text-sm border-b border-gray-800">
              <div className="col-span-1">#</div>
              <div className="col-span-5">TITLE</div>
              <div className="col-span-3">ALBUM</div>
              <div className="col-span-2">DATE ADDED</div>
              <div className="col-span-1">DURATION</div>
            </div>

            {/* Songs */}
            {likedSongs.map((song, index) => (
              <div
                key={song.id}
                className="grid grid-cols-12 gap-4 px-4 py-3 rounded hover:bg-spotify-highlight group cursor-pointer transition-colors"
                onClick={() => handlePlaySong(song)}
              >
                <div className="col-span-1 flex items-center text-spotify-text">
                  <span className="group-hover:hidden">{index + 1}</span>
                  <Play size={16} className="hidden group-hover:block text-white" fill="white" />
                </div>

                <div className="col-span-5 flex items-center space-x-3">
                  <img
                    src={song.cover_image}
                    alt={song.title}
                    className="w-10 h-10 rounded"
                  />
                  <div className="min-w-0">
                    <p className="text-white font-medium truncate">{song.title}</p>
                    <p className="text-spotify-text text-sm truncate">{song.artist_name}</p>
                  </div>
                </div>

                <div className="col-span-3 flex items-center text-spotify-text text-sm truncate">
                  {song.album_title}
                </div>

                <div className="col-span-2 flex items-center text-spotify-text text-sm">
                  <Clock size={14} className="mr-1" />
                  {formatDate(song.created_at)}
                </div>

                <div className="col-span-1 flex items-center justify-between">
                  <span className="text-spotify-text text-sm">
                    {formatDuration(song.duration_seconds)}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => handleToggleLike(e, song)}
                      className="text-spotify-green hover:text-white transition-colors"
                    >
                      <Heart size={16} fill="white" />
                    </button>
                    <button className="text-spotify-text hover:text-white transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedSongsPage;
