import React, { useState, useEffect } from 'react';
import { Music, Heart, Clock, Plus, Search, Filter } from 'lucide-react';
import apiService from '../services/api';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useAuth } from '../contexts/AuthContext';

const LibraryPage = ({ setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState('playlists');
  const [playlists, setPlaylists] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [library, setLibrary] = useState({ albums: [], artists: [] });
  const [loading, setLoading] = useState(true);
  const { playSong, addToQueue, toggleLike } = useMusicPlayer();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadLibraryData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, activeTab]);

  const loadLibraryData = async () => {
    try {
      setLoading(true);
      
      switch (activeTab) {
        case 'playlists':
          const userPlaylists = await apiService.getAllPlaylists();
          setPlaylists(userPlaylists);
          break;
        case 'liked':
          const liked = await apiService.getLikedSongs();
          setLikedSongs(liked);
          break;
        case 'recent':
          const recent = await apiService.getRecentlyPlayed();
          setRecentlyPlayed(recent);
          break;
        case 'albums':
          const albums = await apiService.getUserLibrary('album');
          setLibrary(prev => ({ ...prev, albums }));
          break;
        case 'artists':
          const artists = await apiService.getUserLibrary('artist');
          setLibrary(prev => ({ ...prev, artists }));
          break;
      }
    } catch (error) {
      console.error('Error loading library data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = (song) => {
    playSong(song);
  };

  const handleAddToQueue = (song) => {
    addToQueue(song);
  };

  const handleToggleLike = async (e, song) => {
    e.stopPropagation();
    try {
      await toggleLike(song.id);
      // Refresh the liked songs list if we are on that tab
      if (activeTab === 'liked') {
        loadLibraryData();
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const tabs = [
    { id: 'playlists', label: 'Playlists', icon: Music },
    { id: 'liked', label: 'Liked Songs', icon: Heart },
    { id: 'recent', label: 'Recently Played', icon: Clock },
    { id: 'albums', label: 'Albums', icon: Music },
    { id: 'artists', label: 'Artists', icon: Music },
  ];

  if (!isAuthenticated) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
        <div className="px-6 py-6">
          <div className="text-center py-20">
            <Music className="h-20 w-20 text-spotify-text mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Enjoy Your Library</h2>
            <p className="text-spotify-text text-lg mb-8">
              Log in to see your saved songs, playlists, and artists
            </p>
            <button className="bg-spotify-green text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              Log In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      <div className="px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-white">Your Library</h1>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-spotify-text hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-spotify-text hover:text-white transition-colors">
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mb-6 border-b border-gray-800">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 px-1 flex items-center space-x-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'text-white border-white'
                    : 'text-spotify-text border-transparent hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}

        {/* Content */}
        {!loading && (
          <>
            {/* Playlists Tab */}
            {activeTab === 'playlists' && (
              <div className="grid grid-cols-5 gap-4">
                {playlists.map((playlist) => (
                  <div
                    key={playlist.id}
                    onClick={() => setCurrentPage(`playlist:${playlist.id}`)}
                    className="bg-spotify-highlight p-4 rounded-lg hover:bg-spotify-highlight/80 transition-colors cursor-pointer group"
                  >
                    <img
                      src={playlist.cover_image || 'https://picsum.photos/seed/playlist-default/300/300.jpg'}
                      alt={playlist.name}
                      className="w-full aspect-square rounded mb-4 object-cover"
                    />
                    <h3 className="text-white font-semibold truncate mb-1">{playlist.name}</h3>
                    <p className="text-spotify-text text-sm truncate mb-2">{playlist.description}</p>
                    <p className="text-spotify-text text-xs">{playlist.song_count} songs</p>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-spotify-green text-black rounded-full p-3 absolute bottom-4 right-4 hover:scale-105 transform">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Liked Songs Tab */}
            {activeTab === 'liked' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">Liked Songs</h2>
                  <p className="text-spotify-text">{likedSongs.length} songs</p>
                </div>
                <div className="space-y-2">
                  {likedSongs.map((song, index) => (
                    <div
                      key={song.id}
                      className="flex items-center space-x-4 p-3 rounded-lg hover:bg-spotify-highlight/80 transition-colors group"
                    >
                      <span className="text-spotify-text w-8 text-center group-hover:hidden">
                        {index + 1}
                      </span>
                      <button
                        onClick={() => handlePlaySong(song)}
                        className="w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <div className="w-4 h-4 bg-spotify-green rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <div className="w-0 h-0 border-l-[6px] border-l-black border-y-[4px] border-y-transparent ml-0.5"></div>
                        </div>
                      </button>
                      
                      <img
                        src={song.cover_image}
                        alt={song.title}
                        className="w-12 h-12 rounded object-cover"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate hover:underline cursor-pointer">
                          {song.title}
                        </p>
                        <p className="text-spotify-text text-sm truncate">
                          {song.artist_name} • {song.album_title}
                        </p>
                      </div>
                      
                      <span className="text-spotify-text text-sm">
                        {formatDuration(song.duration_seconds)}
                      </span>
                      
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={(e) => handleToggleLike(e, song)}
                          className={`opacity-0 group-hover:opacity-100 transition-opacity ${song.is_liked || activeTab === 'liked' ? 'text-spotify-green' : 'text-spotify-text hover:text-white'}`}
                        >
                          <Heart size={16} fill={song.is_liked || activeTab === 'liked' ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() => handleAddToQueue(song)}
                          className="text-spotify-text hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recently Played Tab */}
            {activeTab === 'recent' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">Recently Played</h2>
                  <p className="text-spotify-text">{recentlyPlayed.length} songs</p>
                </div>
                <div className="space-y-2">
                  {recentlyPlayed.map((song, index) => (
                    <div
                      key={song.id}
                      className="flex items-center space-x-4 p-3 rounded-lg hover:bg-spotify-highlight/80 transition-colors group"
                    >
                      <span className="text-spotify-text w-8 text-center group-hover:hidden">
                        {index + 1}
                      </span>
                      <button
                        onClick={() => handlePlaySong(song)}
                        className="w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <div className="w-4 h-4 bg-spotify-green rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <div className="w-0 h-0 border-l-[6px] border-l-black border-y-[4px] border-y-transparent ml-0.5"></div>
                        </div>
                      </button>
                      
                      <img
                        src={song.cover_image}
                        alt={song.title}
                        className="w-12 h-12 rounded object-cover"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate hover:underline cursor-pointer">
                          {song.title}
                        </p>
                        <p className="text-spotify-text text-sm truncate">
                          {song.artist_name} • {song.album_title}
                        </p>
                      </div>
                      
                      <span className="text-spotify-text text-sm">
                        {song.last_played_at ? formatDate(song.last_played_at) : 'Recently'}
                      </span>
                      
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={(e) => handleToggleLike(e, song)}
                          className={`opacity-0 group-hover:opacity-100 transition-opacity ${song.is_liked ? 'text-spotify-green' : 'text-spotify-text hover:text-white'}`}
                        >
                          <Heart size={16} fill={song.is_liked ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() => handleAddToQueue(song)}
                          className="text-spotify-text hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Albums Tab */}
            {activeTab === 'albums' && (
              <div className="grid grid-cols-4 gap-4">
                {library.albums.map((album) => (
                  <div
                    key={`${album.item_type}-${album.item_id}`}
                    className="bg-spotify-highlight p-4 rounded-lg hover:bg-spotify-highlight/80 transition-colors cursor-pointer"
                  >
                    <img
                      src={album.image_url || 'https://picsum.photos/seed/album-default/300/300.jpg'}
                      alt={album.title}
                      className="w-full aspect-square rounded mb-4 object-cover"
                    />
                    <h3 className="text-white font-semibold truncate mb-1">{album.title}</h3>
                    <p className="text-spotify-text text-sm truncate">{album.subtitle}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Artists Tab */}
            {activeTab === 'artists' && (
              <div className="grid grid-cols-4 gap-4">
                {library.artists.map((artist) => (
                  <div
                    key={`${artist.item_type}-${artist.item_id}`}
                    className="bg-spotify-highlight p-4 rounded-lg hover:bg-spotify-highlight/80 transition-colors cursor-pointer"
                  >
                    <img
                      src={artist.image_url || 'https://picsum.photos/seed/artist-default/300/300.jpg'}
                      alt={artist.title}
                      className="w-full aspect-square rounded-full mb-4 object-cover"
                    />
                    <h3 className="text-white font-semibold truncate text-center">{artist.title}</h3>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LibraryPage;
