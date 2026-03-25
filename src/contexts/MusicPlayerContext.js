import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import apiService from '../services/api';

const MusicPlayerContext = createContext();

const musicPlayerReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_SONG':
      return {
        ...state,
        currentSong: action.payload,
        isPlaying: true,
        isLoading: false,
      };
    case 'TOGGLE_PLAY':
      return {
        ...state,
        isPlaying: !state.isPlaying,
      };
    case 'SET_PLAYING':
      return {
        ...state,
        isPlaying: action.payload,
      };
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload,
      };
    case 'SET_PROGRESS':
      return {
        ...state,
        progress: action.payload,
      };
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload,
      };
    case 'SET_QUEUE':
      return {
        ...state,
        queue: action.payload,
      };
    case 'ADD_TO_QUEUE':
      return {
        ...state,
        queue: [...state.queue, action.payload],
      };
    case 'REMOVE_FROM_QUEUE':
      return {
        ...state,
        queue: state.queue.filter((song, index) => index !== action.payload),
      };
    case 'CLEAR_QUEUE':
      return {
        ...state,
        queue: [],
      };
    case 'SET_SHUFFLE':
      return {
        ...state,
        isShuffled: action.payload,
      };
    case 'SET_REPEAT':
      return {
        ...state,
        repeatMode: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'NEXT_SONG':
      return {
        ...state,
        currentSong: state.queue[0] || null,
        queue: state.queue.slice(1),
        isPlaying: state.queue.length > 0,
      };
    case 'PREVIOUS_SONG':
      // For simplicity, just restart current song
      return {
        ...state,
        progress: 0,
      };
    case 'TOGGLE_LIKE':
      return {
        ...state,
        currentSong: state.currentSong
          ? { ...state.currentSong, is_liked: !state.currentSong.is_liked }
          : null,
      };
    default:
      return state;
  }
};

const initialState = {
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  progress: 0,
  duration: 0,
  queue: [],
  isShuffled: false,
  repeatMode: 'none', // 'none', 'one', 'all'
  isLoading: false,
};

export const MusicPlayerProvider = ({ children }) => {
  const [state, dispatch] = useReducer(musicPlayerReducer, initialState);
  const audioRef = useRef(null);
  const progressIntervalRef = useRef(null);

  // Initialize audio element
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const audio = new Audio();
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      dispatch({ type: 'SET_DURATION', payload: audio.duration });
    };

    const handleTimeUpdate = () => {
      if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        dispatch({ type: 'SET_PROGRESS', payload: progress });
      }
    };

    const handleEnded = () => {
      handleSongEnd();
    };

    const handleError = (e) => {
      console.error('Audio error:', e);
      dispatch({ type: 'SET_LOADING', payload: false });
    };

    // Audio event listeners
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  // Handle play/pause
  useEffect(() => {
    if (audioRef.current) {
      if (state.isPlaying && state.currentSong) {
        audioRef.current.play().catch(error => {
          console.error('Play error:', error);
          dispatch({ type: 'SET_PLAYING', payload: false });
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [state.isPlaying, state.currentSong]);

  // Handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume;
    }
  }, [state.volume]);

  const playSong = async (song) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Set audio source with fallback URLs
      if (audioRef.current) {
        // Try the file path first, then fallback to demo URLs
        const audioSrc = song.file_path || 
          song.preview_url || 
          `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(song.id % 10) + 1}.mp3`;
        
        audioRef.current.src = audioSrc;
        audioRef.current.load();
        
        // Handle audio loading errors gracefully
        audioRef.current.onerror = () => {
          console.log('Audio file not found, using fallback');
          // Try a different fallback
          audioRef.current.src = `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(song.id % 5) + 1}.mp3`;
          audioRef.current.load();
        };
      }
      
      dispatch({ type: 'SET_CURRENT_SONG', payload: song });
      
      // Track play count and recently played
      try {
        await apiService.playSong(song.id);
      } catch (error) {
        console.error('Error tracking play:', error);
      }
    } catch (error) {
      console.error('Error playing song:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const togglePlay = () => {
    dispatch({ type: 'TOGGLE_PLAY' });
  };

  const setVolume = (volume) => {
    dispatch({ type: 'SET_VOLUME', payload: volume });
  };

  const setProgress = (progress) => {
    if (audioRef.current && audioRef.current.duration) {
      const time = (progress / 100) * audioRef.current.duration;
      audioRef.current.currentTime = time;
      dispatch({ type: 'SET_PROGRESS', payload: progress });
    }
  };

  const nextSong = () => {
    if (state.queue.length > 0) {
      dispatch({ type: 'NEXT_SONG' });
    } else if (state.repeatMode === 'all' && state.currentSong) {
      // Restart current song if repeat all
      dispatch({ type: 'SET_PROGRESS', payload: 0 });
      playSong(state.currentSong);
    } else {
      dispatch({ type: 'SET_PLAYING', payload: false });
    }
  };

  const previousSong = () => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      // Restart song if more than 3 seconds have passed
      audioRef.current.currentTime = 0;
      dispatch({ type: 'SET_PROGRESS', payload: 0 });
      playSong(state.currentSong);
    } else if (state.queue.length > 1) {
      // Go to previous song in queue
      const newQueue = [state.queue[state.queue.length - 1], ...state.queue.slice(0, state.queue.length - 1)];
      dispatch({ type: 'SET_QUEUE', payload: newQueue });
      dispatch({ type: 'SET_CURRENT_SONG', payload: newQueue[0] });
      dispatch({ type: 'SET_PLAYING', payload: true });
    } else {
      // For simplicity, just restart current song
      dispatch({ type: 'SET_PLAYING', payload: false });
    }
  };

  const handleSongEnd = () => {
    if (state.repeatMode === 'one') {
      // Repeat current song
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      // Go to next song
      nextSong();
    }
  };

  const addToQueue = (song) => {
    dispatch({ type: 'ADD_TO_QUEUE', payload: song });
  };

  const removeFromQueue = (index) => {
    dispatch({ type: 'REMOVE_FROM_QUEUE', payload: index });
  };

  const clearQueue = () => {
    dispatch({ type: 'CLEAR_QUEUE' });
  };

  const toggleShuffle = () => {
    dispatch({ type: 'SET_SHUFFLE', payload: !state.isShuffled });
  };

  const setRepeatMode = (mode) => {
    dispatch({ type: 'SET_REPEAT', payload: mode });
  };

  const toggleLike = async (songId) => {
    const id = songId || (state.currentSong ? state.currentSong.id : null);
    if (id) {
      try {
        const response = await apiService.toggleLikeSong(id);
        
        // If we toggled the current song, update its state in context
        if (state.currentSong && state.currentSong.id === id) {
          dispatch({ type: 'TOGGLE_LIKE' });
        }
        
        return response;
      } catch (error) {
        console.error('Error toggling like:', error);
        throw error;
      }
    }
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const value = {
    ...state,
    audioRef,
    playSong,
    togglePlay,
    setVolume,
    setProgress,
    nextSong,
    previousSong,
    addToQueue,
    removeFromQueue,
    clearQueue,
    toggleShuffle,
    setRepeatMode,
    toggleLike,
    formatTime,
  };

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
    </MusicPlayerContext.Provider>
  );
};

export const useMusicPlayer = () => {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error('useMusicPlayer must be used within a MusicPlayerProvider');
  }
  return context;
};
