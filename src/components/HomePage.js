import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from './NotificationSystem';
import { TrendingUp, Clock, Heart, User, Music, Shuffle, Play, Pause, MoreHorizontal, Download, Share2, Volume2, ChevronUp } from 'lucide-react';

const HomePage = ({ setCurrentPage }) => {
  const [popularSongs, setPopularSongs] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [recommendedSongs, setRecommendedSongs] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredSong, setHoveredSong] = useState(null);
  const [showDropdown, setShowDropdown] = useState(null);
  const [currentPlayingSong, setCurrentPlayingSong] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showPlaylistSelector, setShowPlaylistSelector] = useState(null);
  const { playSong, addToQueue, toggleLike } = useMusicPlayer();
  const { isAuthenticated, user } = useAuth();
  const { addNotification } = useNotification();

  useEffect(() => {
    loadHomeData();
  }, [isAuthenticated]);

  // Handle scroll to show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.custom-scrollbar');
      if (scrollContainer) {
        setShowScrollTop(scrollContainer.scrollTop > 400);
      }
    };

    const handleClickOutside = (event) => {
      if (showDropdown || showPlaylistSelector) {
        const isClickInside = event.target.closest('.song-card-dropdown');
        if (!isClickInside) {
          setShowDropdown(null);
          setShowPlaylistSelector(null);
        }
      }
    };

    const scrollContainer = document.querySelector('.custom-scrollbar');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
    }
    
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showDropdown, showPlaylistSelector]);

  const scrollToTop = () => {
    const scrollContainer = document.querySelector('.custom-scrollbar');
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const loadHomeData = async () => {
    try {
      setLoading(true);
      
      // Load popular songs
      const popular = await apiService.getPopularSongs(8);
      setPopularSongs(popular);
      
      // Load user-specific content if authenticated
      if (isAuthenticated && user) {
        try {
          // Load recently played
          const recent = await apiService.getRecentlyPlayed(6);
          setRecentlyPlayed(recent);

          // Load user's playlists
          const playlists = await apiService.getAllPlaylists();
          setUserPlaylists(playlists.slice(0, 3)); // Show first 3 playlists

          // Load liked songs
          const liked = await apiService.getLikedSongs();
          setLikedSongs(liked);

          // Generate recommendations based on user's listening history
          const recommendations = generateRecommendations(recent, popular);
          setRecommendedSongs(recommendations);

        } catch (error) {
          console.log('User data not available:', error.message);
          setRecentlyPlayed([]);
          setUserPlaylists([]);
          setLikedSongs([]);
          setRecommendedSongs(popular.slice(0, 4)); // Fallback to popular songs
        }
      }
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateRecommendations = (recent, popular) => {
    // Simple recommendation algorithm based on listening history
    if (recent.length === 0) return popular.slice(0, 4);
    
    // Get artists from recently played
    const recentArtists = recent.map(song => song.artist_id);
    
    // Find popular songs by those artists
    const recommendations = popular.filter(song => 
      recentArtists.includes(song.artist_id) && 
      !recent.some(r => r.id === song.id)
    );
    
    // If not enough recommendations, add some popular songs
    if (recommendations.length < 4) {
      const additional = popular.filter(song => 
        !recommendations.some(r => r.id === song.id) &&
        !recent.some(r => r.id === song.id)
      ).slice(0, 4 - recommendations.length);
      
      return [...recommendations, ...additional];
    }
    
    return recommendations.slice(0, 4);
  };

  const handlePlaySong = (song) => {
    playSong(song);
    setCurrentPlayingSong(song.id);
    
    // Show notification
    addNotification(
      `Now playing: ${song.title} by ${song.artist_name}`,
      'success',
      2000
    );
    
    // Update recently played
    if (isAuthenticated) {
      setRecentlyPlayed(prev => {
        const filtered = prev.filter(s => s.id !== song.id);
        return [song, ...filtered].slice(0, 6);
      });
    }
  };

  const handleAddToQueue = (song) => {
    addToQueue(song);
    addNotification(
      `Added to queue: ${song.title}`,
      'info',
      2000
    );
  };

  const handleDownloadSong = (song) => {
    if (!isAuthenticated) {
      addNotification('Please login to download songs', 'warning', 3000);
      return;
    }
    
    // Simulate download functionality
    addNotification(
      `Downloading: ${song.title}`,
      'success',
      3000
    );
    
    // In a real app, this would trigger an actual download
    const link = document.createElement('a');
    link.href = song.file_path || '#';
    link.download = `${song.title}.mp3`;
    link.click();
  };

  const handleShareSong = (song) => {
    const shareUrl = `${window.location.origin}/song/${song.id}`;
    
    if (navigator.share) {
      navigator.share({
        title: song.title,
        text: `Check out ${song.title} by ${song.artist_name}`,
        url: shareUrl
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(shareUrl);
      addNotification('Link copied to clipboard!', 'success', 2000);
    }
  };

  const handleAddToPlaylist = async (song, playlistId) => {
    try {
      if (playlistId === 'liked') {
        // Add to liked songs
        if (!likedSongs.some(likedSong => likedSong.id === song.id)) {
          await apiService.likeSong(song.id);
          setLikedSongs([...likedSongs, song]);
          addNotification(
            `Added "${song.title}" to liked songs`,
            'success',
            2000
          );
        } else {
          addNotification(
            `"${song.title}" is already in liked songs`,
            'info',
            2000
          );
        }
      } else {
        // Add to specific playlist
        await apiService.addSongToPlaylist(playlistId, song.id);
        addNotification(
          `Added "${song.title}" to playlist`,
          'success',
          2000
        );
        // Refresh playlists to update counts
        loadHomeData();
      }
    } catch (error) {
      console.error('Error adding to playlist:', error);
      addNotification(
        'Failed to add to playlist',
        'error',
        3000
      );
    }
    setShowDropdown(null);
    setShowPlaylistSelector(null);
  };

  const handlePlayNext = (song) => {
    addToQueue(song, true); // Add to front of queue
    addNotification(
      `Playing next: ${song.title}`,
      'info',
      2000
    );
  };

  const handleNavigate = (page) => {
    // Navigate using the prop provided by App.js
    if (setCurrentPage) {
      if (page === 'discover-weekly') {
        // Discover weekly is usually part of search or home sections
        // For now, let's navigate to home or search as a fallback
        setCurrentPage('home');
      } else if (page === 'recent') {
        // No separate recent page yet, it's on home
        setCurrentPage('home');
      } else {
        setCurrentPage(page);
      }
    } else {
      // Fallback if prop is not available
      window.location.hash = page;
    }
    
    addNotification(
      `Navigating to ${page}`,
      'info',
      1000
    );
  };

  const handleDiscoverWeekly = () => {
    // Generate discover weekly playlist based on user preferences
    if (isAuthenticated && likedSongs.length > 0) {
      // Create a mix of liked songs and similar artists
      const discoverWeekly = [
        ...likedSongs.slice(0, 3),
        ...recommendedSongs.slice(0, 2)
      ];
      
      addNotification(
        'Discover Weekly: Your personalized mix is ready!',
        'success',
        3000
      );
      
      // You could navigate to a special discover weekly page
      handleNavigate('discover-weekly');
    } else {
      addNotification(
        'Like some songs first to get your Discover Weekly mix!',
        'warning',
        3000
      );
    }
  };

  const handleLikeSong = async (song, e) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      addNotification('Please login to like songs', 'warning', 3000);
      return;
    }

    try {
      const response = await toggleLike(song.id);
      
      if (response.liked) {
        // Add to liked songs
        setLikedSongs(prev => [...prev, song]);
        addNotification(`Liked: ${song.title}`, 'success', 2000);
      } else {
        // Remove from liked songs
        setLikedSongs(prev => prev.filter(s => s.id !== song.id));
        addNotification(`Removed from liked: ${song.title}`, 'info', 2000);
      }
    } catch (error) {
      addNotification('Error toggling like', 'error', 3000);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  };

  const QuickAccessCard = ({ title, description, icon, onClick, count }) => (
    <div 
      onClick={onClick}
      className="bg-gradient-to-br from-spotify-highlight to-spotify-highlight/50 rounded-lg p-4 hover:from-spotify-highlight hover:to-spotify-highlight/70 transition-all cursor-pointer transform hover:scale-105"
    >
      <div className="text-spotify-green mb-3">{icon}</div>
      <h3 className="text-white font-semibold mb-1">{title}</h3>
      <p className="text-spotify-text text-sm">{description}</p>
      {count !== undefined && (
        <div className="mt-2 text-xs text-spotify-text">
          {count} {count === 1 ? 'item' : 'items'}
        </div>
      )}
    </div>
  );

  const SongGrid = ({ songs, onPlaySong, showDate = false }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
    {songs.map((song, index) => {
      const isLiked = likedSongs.some(likedSong => likedSong.id === song.id);
      const isCurrentlyPlaying = currentPlayingSong === song.id;
      const isHovered = hoveredSong === song.id;
      
      return (
        <div 
          key={song.id} 
          className="bg-spotify-highlight/30 rounded-lg p-4 hover:bg-spotify-highlight/50 transition-all group cursor-pointer relative"
          onMouseEnter={() => setHoveredSong(song.id)}
          onMouseLeave={() => setHoveredSong(null)}
        >
          {/* Album Cover with Play Button */}
          <div className="relative mb-4">
            <img 
              src={song.cover_image} 
              alt={song.title} 
              className={`w-full aspect-square object-cover rounded-lg shadow-lg transition-all duration-300 ${
                isHovered ? 'scale-105' : ''
              } ${isCurrentlyPlaying ? 'ring-2 ring-spotify-green' : ''}`}
            />
            
            {/* Dark overlay on hover */}
            <div className={`absolute inset-0 bg-black/40 rounded-lg transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}></div>
            
            {/* Play/Pause Button */}
            <button
              onClick={() => onPlaySong(song)}
              className={`absolute bottom-2 right-2 bg-spotify-green text-black rounded-full p-3 transition-all duration-300 transform hover:scale-110 hover-glow shadow-lg ${
                isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {isCurrentlyPlaying ? (
                <Pause size={16} fill="currentColor" />
              ) : (
                <Play size={16} fill="currentColor" className="ml-0.5" />
              )}
            </button>
            
            {/* Duration Badge */}
            <div className={`absolute top-2 left-2 bg-black/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}>
              {formatDuration(song.duration_seconds)}
            </div>
            
            {/* Explicit Content Badge (if needed) */}
            {song.explicit && (
              <div className={`absolute top-2 right-2 bg-black/80 backdrop-blur-sm rounded px-1.5 py-0.5 text-xs text-white transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}>
                E
              </div>
            )}
            
            {/* Currently Playing Indicator */}
            {isCurrentlyPlaying && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center space-x-1 text-spotify-green">
                  <Volume2 size={20} />
                  <div className="flex space-x-0.5">
                    <div className="w-1 h-4 bg-spotify-green rounded-full"></div>
                    <div className="w-1 h-6 bg-spotify-green rounded-full"></div>
                    <div className="w-1 h-8 bg-spotify-green rounded-full"></div>
                    <div className="w-1 h-6 bg-spotify-green rounded-full"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Song Info */}
          <div className="space-y-1">
            <h4 className={`text-white font-medium text-sm truncate transition-colors ${
              isHovered ? 'text-spotify-green' : ''
            } ${isCurrentlyPlaying ? 'text-spotify-green' : ''}`}>
              {song.title}
            </h4>
            <p className="text-spotify-text text-xs truncate hover:text-white transition-colors">
              {song.artist_name}
            </p>
            {showDate && song.last_played_at && (
              <p className="text-spotify-text text-xs mt-1">
                {new Date(song.last_played_at).toLocaleDateString()}
              </p>
            )}
            
            {/* Play Count for Popular Songs */}
            {song.play_count && song.play_count > 0 && (
              <p className="text-spotify-text text-xs">
                {song.play_count.toLocaleString()} plays
              </p>
            )}
          </div>
          
          {/* Action Buttons - Show on Hover */}
          <div className={`flex items-center justify-between mt-3 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            {/* Left Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLikeSong(song, e);
                }}
                className={`transition-all duration-200 p-1.5 rounded-full hover:bg-white/10 ${
                  isLiked ? 'text-red-500' : 'text-spotify-text hover:text-red-500'
                }`}
                title={isLiked ? 'Unlike' : 'Like'}
              >
                <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToQueue(song);
                }}
                className="text-spotify-text hover:text-white transition-all duration-200 p-1.5 rounded-full hover:bg-white/10"
                title="Add to queue"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>
            
            {/* More Options */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(showDropdown === song.id ? null : song.id);
                }}
                className="text-spotify-text hover:text-white transition-all duration-200 p-1.5 rounded-full hover:bg-white/10"
                title="More options"
              >
                <MoreHorizontal size={16} />
              </button>
              
              {/* Dropdown Menu */}
              {showDropdown === song.id && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-spotify-highlight/95 backdrop-blur-lg rounded-lg shadow-xl border border-white/10 z-50 song-card-dropdown">
                  <div className="py-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlayNext(song);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                    >
                      <Play size={14} />
                      <span>Play next</span>
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToQueue(song);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                      <span>Add to queue</span>
                    </button>
                    
                    <hr className="border-white/10 my-1" />
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPlaylistSelector(showPlaylistSelector === song.id ? null : song.id);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                    >
                      <Heart size={14} />
                      <span>Add to playlist</span>
                      {showPlaylistSelector === song.id && (
                        <ChevronUp size={12} className="ml-auto" />
                      )}
                    </button>
                    
                    {/* Playlist Selector */}
                    {showPlaylistSelector === song.id && (
                      <div className="ml-4 mt-1 space-y-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToPlaylist(song, 'liked');
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                        >
                          <Heart size={12} className="text-red-500" />
                          <span>Liked Songs</span>
                        </button>
                        
                        {userPlaylists.map(playlist => (
                          <button
                            key={playlist.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToPlaylist(song, playlist.id);
                            }}
                            className="w-full text-left px-4 py-2 text-xs text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                          >
                            <Music size={12} />
                            <span>{playlist.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadSong(song);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                    >
                      <Download size={14} />
                      <span>Download</span>
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShareSong(song);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center space-x-2"
                    >
                      <Share2 size={14} />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);  

  const PlaylistCard = ({ playlist }) => (
    <div className="bg-spotify-highlight/30 rounded-lg p-4 hover:bg-spotify-highlight/50 transition-all cursor-pointer group">
      <div className="relative mb-4">
        <img 
          src={playlist.cover_image || 'https://picsum.photos/seed/playlist-default/300/300.jpg'} 
          alt={playlist.name} 
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />
        <button className="absolute bottom-2 right-2 bg-spotify-green text-black rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </button>
      </div>
      <h4 className="text-white font-medium text-sm truncate mb-1">{playlist.name}</h4>
      <p className="text-spotify-text text-xs truncate">{playlist.description || 'Your playlist'}</p>
    </div>
  );

  if (loading) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto overflow-x-hidden pb-24 scroll-smooth custom-scrollbar scroll-container h-full">
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto overflow-x-hidden pb-24 scroll-smooth custom-scrollbar scroll-container h-full">
      <div className="px-6 py-6">
        {/* Personalized Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {isAuthenticated ? 
              `Good ${getGreeting()}, ${user?.display_name || user?.username || 'User'}` : 
              'Welcome to Spotify Clone'
            }
          </h1>
          <p className="text-spotify-text text-lg">
            {isAuthenticated ? 
              'Your personal music experience awaits' : 
              'Sign in to get your personalized music experience'
            }
          </p>
        </div>

        {/* User Quick Access */}
        {isAuthenticated && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <User size={24} className="mr-2" />
              Quick Access
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <QuickAccessCard 
                title="Liked Songs" 
                description="Your favorite tracks" 
                icon={<Heart size={24} />}
                onClick={() => handleNavigate('liked')}
                count={likedSongs.length}
              />
              <QuickAccessCard 
                title="Recently Played" 
                description={`${recentlyPlayed.length} tracks`} 
                icon={<Clock size={24} />}
                onClick={() => handleNavigate('recent')}
                count={recentlyPlayed.length}
              />
              <QuickAccessCard 
                title="Your Playlists" 
                description={`${userPlaylists.length} playlists`} 
                icon={<Music size={24} />}
                onClick={() => handleNavigate('library')}
                count={userPlaylists.length}
              />
              <QuickAccessCard 
                title="Discover Weekly" 
                description="Made for you" 
                icon={<Shuffle size={24} />}
                onClick={handleDiscoverWeekly}
              />
            </div>
          </div>
        )}

        {/* Personalized Recommendations */}
        {isAuthenticated && recommendedSongs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <TrendingUp size={24} className="mr-2" />
              Recommended for You
            </h2>
            <SongGrid songs={recommendedSongs} onPlaySong={handlePlaySong} />
          </div>
        )}

        {/* Recently Played */}
        {isAuthenticated && recentlyPlayed.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Clock size={24} className="mr-2" />
              Recently Played
            </h2>
            <SongGrid songs={recentlyPlayed} onPlaySong={handlePlaySong} showDate={true} />
          </div>
        )}

        {/* Your Playlists */}
        {isAuthenticated && userPlaylists.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Music size={24} className="mr-2" />
              Your Playlists
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userPlaylists.map(playlist => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </div>
        )}

        {/* Popular Songs (for non-authenticated or fallback) */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <TrendingUp size={24} className="mr-2" />
            {isAuthenticated ? 'Popular on Spotify Clone' : 'Discover Popular Music'}
          </h2>
          <SongGrid songs={popularSongs} onPlaySong={handlePlaySong} />
        </div>
      </div>
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-spotify-green text-black rounded-full p-3 shadow-lg hover:bg-spotify-green-hover transition-all duration-300 transform hover:scale-110 z-40"
          title="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}
    </div>
  );
};

export default HomePage;
