import React, { useState } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { 
  Play, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Repeat, 
  Shuffle, 
  Heart,
  Maximize2,
  Mic2,
  List,
  Monitor,
  Speaker,
  Pause
} from 'lucide-react';

const EnhancedMusicPlayer = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    progress,
    duration,
    queue,
    isShuffled,
    repeatMode,
    isLoading,
    togglePlay,
    setVolume,
    setProgress,
    nextSong,
    previousSong,
    toggleShuffle,
    setRepeatMode,
    toggleLike,
    formatTime,
    audioRef
  } = useMusicPlayer();

  const [showQueue, setShowQueue] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  const handleProgressChange = (e) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'one':
        return <Repeat size={18} className="text-spotify-green" />;
      case 'all':
        return <Repeat size={18} className="text-spotify-green" />;
      default:
        return <Repeat size={18} />;
    }
  };

  const cycleRepeatMode = () => {
    const modes = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-spotify-highlight border-t border-gray-800 px-4 py-2">
        <div className="flex items-center justify-center">
          <p className="text-spotify-text text-sm">No song selected</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-spotify-highlight border-t border-gray-800 px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Currently Playing */}
          <div className="flex items-center space-x-4 w-1/4">
            <img 
              src={currentSong.cover_image} 
              alt="Now playing" 
              className="w-14 h-14 rounded"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium hover:underline cursor-pointer truncate">
                {currentSong.title}
              </p>
              <p className="text-spotify-text text-xs hover:underline cursor-pointer truncate">
                {currentSong.artist_name}
              </p>
            </div>
            <button 
              onClick={toggleLike}
              className="text-spotify-text hover:text-white transition-colors flex-shrink-0"
            >
              <Heart 
                size={16} 
                fill={currentSong.is_liked ? 'white' : 'none'} 
                className={currentSong.is_liked ? 'text-spotify-green' : ''}
              />
            </button>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center max-w-2xl flex-1">
            <div className="flex items-center space-x-4 mb-2">
              <button 
                onClick={toggleShuffle}
                className={`text-spotify-text hover:text-white transition-colors ${
                  isShuffled ? 'text-spotify-green' : ''
                }`}
              >
                <Shuffle size={18} />
              </button>
              <button 
                onClick={previousSong}
                className="text-spotify-text hover:text-white transition-colors"
              >
                <SkipBack size={20} />
              </button>
              <button 
                onClick={togglePlay}
                disabled={isLoading}
                className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : isPlaying ? (
                  <Pause size={20} />
                ) : (
                  <Play size={20} />
                )}
              </button>
              <button 
                onClick={nextSong}
                className="text-spotify-text hover:text-white transition-colors"
              >
                <SkipForward size={20} />
              </button>
              <button 
                onClick={cycleRepeatMode}
                className="text-spotify-text hover:text-white transition-colors"
              >
                {getRepeatIcon()}
              </button>
            </div>
            
            <div className="flex items-center space-x-2 w-full">
              <span className="text-xs text-spotify-text w-10 text-right">
                {formatTime((progress / 100) * duration)}
              </span>
              <div className="flex-1 relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleProgressChange}
                  className="w-full h-1 bg-gray-600 rounded-full appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, white ${progress}%, #4B5563 ${progress}%)`
                  }}
                />
              </div>
              <span className="text-xs text-spotify-text w-10">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Extra Controls */}
          <div className="flex items-center space-x-4 w-1/4 justify-end">
            <button className="text-spotify-text hover:text-white transition-colors">
              <Mic2 size={18} />
            </button>
            <button 
              onClick={() => setShowQueue(!showQueue)}
              className={`text-spotify-text hover:text-white transition-colors ${
                showQueue ? 'text-white' : ''
              }`}
            >
              <List size={18} />
            </button>
            <button className="text-spotify-text hover:text-white transition-colors">
              <Monitor size={18} />
            </button>
            <button className="text-spotify-text hover:text-white transition-colors">
              <Speaker size={18} />
            </button>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setShowVolumeSlider(!showVolumeSlider)}
                className="text-spotify-text hover:text-white transition-colors"
              >
                <Volume2 size={18} />
              </button>
              {showVolumeSlider && (
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, white ${volume * 100}%, #4B5563 ${volume * 100}%)`
                    }}
                  />
                  <span className="text-xs text-spotify-text w-8">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              )}
            </div>
            <button className="text-spotify-text hover:text-white transition-colors">
              <Maximize2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Queue Panel */}
      {showQueue && (
        <div className="fixed bottom-20 right-4 w-80 bg-spotify-highlight rounded-lg shadow-2xl border border-gray-800 max-h-96 overflow-hidden">
          <div className="p-4 border-b border-gray-800">
            <h3 className="text-white font-semibold">Queue</h3>
            <p className="text-spotify-text text-sm">{queue.length} songs</p>
          </div>
          <div className="overflow-y-auto max-h-80">
            {queue.length === 0 ? (
              <div className="p-4 text-center text-spotify-text">
                No songs in queue
              </div>
            ) : (
              queue.map((song, index) => (
                <div key={`${song.id}-${index}`} className="flex items-center space-x-3 p-3 hover:bg-spotify-highlight/80 transition-colors">
                  <span className="text-spotify-text text-sm w-6">{index + 1}</span>
                  <img 
                    src={song.cover_image} 
                    alt={song.title}
                    className="w-10 h-10 rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm truncate">{song.title}</p>
                    <p className="text-spotify-text text-xs truncate">{song.artist_name}</p>
                  </div>
                  <span className="text-spotify-text text-xs">{formatTime(song.duration_seconds)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      </>
  );
};

export default EnhancedMusicPlayer;
