import React, { useState, useEffect } from 'react';
import { Play, MoreHorizontal, Clock, Heart, Trash2, Music } from 'lucide-react';
import apiService from '../services/api';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from './NotificationSystem';

const PlaylistPage = ({ playlistId }) => {
  const [playlist, setPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { playSong, addToQueue, toggleLike } = useMusicPlayer();
  const { user } = useAuth();
  const { addNotification } = useNotification();

  useEffect(() => {
    if (playlistId) {
      loadPlaylistData();
    }
  }, [playlistId]);

  const loadPlaylistData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const realId = playlistId.includes(':') ? playlistId.split(':')[1] : playlistId;
      
      const [playlistData, playlistSongs] = await Promise.all([
        apiService.getPlaylistById(realId),
        apiService.getPlaylistSongs(realId)
      ]);
      
      setPlaylist(playlistData);
      setSongs(playlistSongs);
    } catch (error) {
      console.error('Error loading playlist:', error);
      setError('Failed to load playlist details');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = (song) => {
    playSong(song);
  };

  const handlePlayAll = () => {
    if (songs.length > 0) {
      playSong(songs[0]);
      songs.slice(1).forEach(song => addToQueue(song));
    }
  };

  const handleRemoveSong = async (e, songId) => {
    e.stopPropagation();
    try {
      await apiService.removeSongFromPlaylist(playlist.id, songId);
      setSongs(prev => prev.filter(s => s.id !== songId));
      addNotification('Song removed from playlist', 'info', 2000);
    } catch (error) {
      addNotification('Failed to remove song', 'error', 3000);
    }
  };

  const handleToggleLike = async (e, song) => {
    e.stopPropagation();
    try {
      await toggleLike(song.id);
      // Update local state to show correct heart color
      setSongs(prev => prev.map(s => 
        s.id === song.id ? { ...s, is_liked: !s.is_liked } : s
      ));
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
        <div className="p-8 animate-pulse">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-48 h-48 bg-spotify-highlight rounded shadow-2xl"></div>
            <div className="space-y-4 flex-1">
              <div className="h-4 bg-spotify-highlight rounded w-20"></div>
              <div className="h-12 bg-spotify-highlight rounded w-64"></div>
              <div className="h-4 bg-spotify-highlight rounded w-full max-w-md"></div>
            </div>
          </div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-spotify-highlight rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !playlist) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24 flex items-center justify-center">
        <div className="text-center">
          <Music size={64} className="text-spotify-text mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">{error || 'Playlist not found'}</h2>
          <button 
            onClick={() => window.history.back()}
            className="text-spotify-green hover:underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const isOwner = user && user.id === playlist.user_id;

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      <div className="p-8">
        {/* Playlist Header */}
        <div className="flex items-end space-x-6 mb-8">
          <img 
            src={playlist.cover_image || 'https://picsum.photos/seed/playlist/300/300.jpg'} 
            alt={playlist.name} 
            className="w-48 h-48 rounded shadow-2xl object-cover"
          />
          <div className="flex-1">
            <p className="text-white text-xs font-bold uppercase mb-2">Playlist</p>
            <h1 className="text-6xl font-black text-white mb-4 line-clamp-1">{playlist.name}</h1>
            <div className="flex items-center text-sm text-spotify-text space-x-2">
              <span className="text-white font-bold">{playlist.owner_name || 'Spotify User'}</span>
              <span>•</span>
              <span>{songs.length} {songs.length === 1 ? 'song' : 'songs'}</span>
              {playlist.description && (
                <>
                  <span>•</span>
                  <span className="line-clamp-1">{playlist.description}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center space-x-6 mb-8 px-2">
          <button 
            onClick={handlePlayAll}
            disabled={songs.length === 0}
            className="w-14 h-14 bg-spotify-green rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
          >
            <Play size={24} fill="black" className="text-black ml-1" />
          </button>
          <button className="text-spotify-text hover:text-white transition-colors">
            <Heart size={32} />
          </button>
          <button className="text-spotify-text hover:text-white transition-colors">
            <MoreHorizontal size={32} />
          </button>
        </div>

        {/* Songs Table */}
        <div className="px-2">
          <div className="grid grid-cols-12 gap-4 px-4 py-2 text-spotify-text text-sm font-medium border-b border-gray-800 mb-2 uppercase tracking-wider">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Title</div>
            <div className="col-span-3">Album</div>
            <div className="col-span-2">Date Added</div>
            <div className="col-span-1 text-right pr-4"><Clock size={16} className="inline" /></div>
          </div>

          <div className="space-y-1">
            {songs.length === 0 ? (
              <div className="py-10 text-center text-spotify-text italic">
                This playlist is currently empty. Add some songs!
              </div>
            ) : (
              songs.map((song, index) => (
                <div 
                  key={song.id}
                  onClick={() => handlePlaySong(song)}
                  className="grid grid-cols-12 gap-4 px-4 py-2 rounded hover:bg-white/10 group cursor-pointer transition-colors"
                >
                  <div className="col-span-1 flex items-center text-spotify-text">
                    <span className="group-hover:hidden">{index + 1}</span>
                    <Play size={14} className="hidden group-hover:block text-white" fill="white" />
                  </div>
                  
                  <div className="col-span-5 flex items-center space-x-3">
                    <img 
                      src={song.cover_image} 
                      alt={song.title} 
                      className="w-10 h-10 rounded"
                    />
                    <div className="min-w-0">
                      <p className="text-white font-medium truncate">{song.title}</p>
                      <p className="text-spotify-text text-sm truncate hover:underline">{song.artist_name}</p>
                    </div>
                  </div>

                  <div className="col-span-3 flex items-center text-spotify-text text-sm truncate hover:underline">
                    {song.album_title}
                  </div>

                  <div className="col-span-2 flex items-center text-spotify-text text-sm">
                    {new Date(song.added_at || song.created_at).toLocaleDateString()}
                  </div>

                  <div className="col-span-1 flex items-center justify-end space-x-3 pr-2">
                    <button 
                      onClick={(e) => handleToggleLike(e, song)}
                      className={`opacity-0 group-hover:opacity-100 transition-opacity ${song.is_liked ? 'text-spotify-green' : 'text-spotify-text hover:text-white'}`}
                    >
                      <Heart size={16} fill={song.is_liked ? 'currentColor' : 'none'} />
                    </button>
                    <span className="text-spotify-text text-sm w-10 text-right">
                      {formatDuration(song.duration_seconds)}
                    </span>
                    {isOwner && (
                      <button 
                        onClick={(e) => handleRemoveSong(e, song.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-spotify-text hover:text-red-500"
                        title="Remove from playlist"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
