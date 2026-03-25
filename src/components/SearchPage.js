import React, { useState, useEffect } from 'react';
import { Search, Filter, X, Heart } from 'lucide-react';
import apiService from '../services/api';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

const SearchPage = ({ setCurrentPage }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ songs: [], playlists: [] });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ artist_id: '', album_id: '', genre: '' });
  const [showFilters, setShowFilters] = useState(false);
  const { playSong, addToQueue, toggleLike } = useMusicPlayer();

  useEffect(() => {
    if (query.trim()) {
      const debounceTimer = setTimeout(() => {
        performSearch();
      }, 300);

      return () => clearTimeout(debounceTimer);
    } else {
      setResults({ songs: [], playlists: [] });
    }
  }, [query, filters]);

  const performSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      const songs = await apiService.searchSongs(query, filters);
      setResults({ songs, playlists: [] }); // Playlist search can be added later
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const clearFilters = () => {
    setFilters({ artist_id: '', album_id: '', genre: '' });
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
      // Update local results
      setResults(prev => ({
        ...prev,
        songs: prev.songs.map(s => s.id === song.id ? { ...s, is_liked: !s.is_liked } : s)
      }));
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      <div className="px-6 py-6">
        {/* Search Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-6">Search</h1>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What do you want to listen to?"
              className="w-full pl-10 pr-10 py-3 bg-white rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              autoFocus
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Filter className="h-5 w-5" />
              </button>
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-spotify-highlight rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-spotify-text hover:text-white text-sm transition-colors"
                >
                  Clear all
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-spotify-text text-sm mb-2">Artist</label>
                  <input
                    type="text"
                    value={filters.artist_id}
                    onChange={(e) => handleFilterChange('artist_id', e.target.value)}
                    placeholder="Artist ID"
                    className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white focus:outline-none focus:border-spotify-green"
                  />
                </div>
                <div>
                  <label className="block text-spotify-text text-sm mb-2">Album</label>
                  <input
                    type="text"
                    value={filters.album_id}
                    onChange={(e) => handleFilterChange('album_id', e.target.value)}
                    placeholder="Album ID"
                    className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white focus:outline-none focus:border-spotify-green"
                  />
                </div>
                <div>
                  <label className="block text-spotify-text text-sm mb-2">Genre</label>
                  <input
                    type="text"
                    value={filters.genre}
                    onChange={(e) => handleFilterChange('genre', e.target.value)}
                    placeholder="Genre"
                    className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white focus:outline-none focus:border-spotify-green"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}

        {/* Search Results */}
        {!loading && query && (
          <div>
            {results.songs.length > 0 ? (
              <>
                <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
                <div className="space-y-2">
                  {results.songs.map((song, index) => (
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
                        {Math.floor(song.duration_seconds / 60)}:
                        {(song.duration_seconds % 60).toString().padStart(2, '0')}
                      </span>
                      
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={(e) => handleToggleLike(e, song)}
                          className={`text-spotify-text hover:text-white transition-opacity ${song.is_liked ? 'text-spotify-green opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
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
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-spotify-text text-lg">No results found for "{query}"</p>
                <p className="text-spotify-text text-sm mt-2">
                  Try checking the spelling or searching for something else
                </p>
              </div>
            )}
          </div>
        )}

        {/* Default State */}
        {!query && !loading && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-spotify-text mx-auto mb-4" />
            <p className="text-spotify-text text-lg">Find your favorite songs, artists, and playlists</p>
            <p className="text-spotify-text text-sm mt-2">
              Search for anything you want to listen to
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
