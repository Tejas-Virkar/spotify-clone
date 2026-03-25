import React, { useState } from 'react';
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
  Speaker
} from 'lucide-react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [volume, setVolume] = useState(70);
  const [progress, setProgress] = useState(30);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-spotify-highlight border-t border-gray-800 px-4 py-2">
      <div className="flex items-center justify-between">
        {/* Currently Playing */}
        <div className="flex items-center space-x-4 w-1/4">
          <img 
            src="https://picsum.photos/seed/current-song/56/56.jpg" 
            alt="Now playing" 
            className="w-14 h-14 rounded"
          />
          <div>
            <p className="text-white text-sm font-medium hover:underline cursor-pointer">
              Blinding Lights
            </p>
            <p className="text-spotify-text text-xs hover:underline cursor-pointer">
              The Weeknd
            </p>
          </div>
          <button 
            onClick={toggleLike}
            className="text-spotify-text hover:text-white transition-colors"
          >
            <Heart size={16} fill={isLiked ? 'white' : 'none'} />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center max-w-2xl flex-1">
          <div className="flex items-center space-x-4 mb-2">
            <button className="text-spotify-text hover:text-white transition-colors">
              <Shuffle size={18} />
            </button>
            <button className="text-spotify-text hover:text-white transition-colors">
              <SkipBack size={20} />
            </button>
            <button 
              onClick={togglePlay}
              className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <rect x="6" y="4" width="3" height="12" />
                  <rect x="11" y="4" width="3" height="12" />
                </svg>
              ) : (
                <Play size={20} fill="black" />
              )}
            </button>
            <button className="text-spotify-text hover:text-white transition-colors">
              <SkipForward size={20} />
            </button>
            <button className="text-spotify-text hover:text-white transition-colors">
              <Repeat size={18} />
            </button>
          </div>
          
          <div className="flex items-center space-x-2 w-full">
            <span className="text-xs text-spotify-text w-10 text-right">1:23</span>
            <div className="flex-1 relative">
              <div className="h-1 bg-gray-600 rounded-full">
                <div 
                  className="h-1 bg-white rounded-full relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
            <span className="text-xs text-spotify-text w-10">3:20</span>
          </div>
        </div>

        {/* Extra Controls */}
        <div className="flex items-center space-x-4 w-1/4 justify-end">
          <button className="text-spotify-text hover:text-white transition-colors">
            <Mic2 size={18} />
          </button>
          <button className="text-spotify-text hover:text-white transition-colors">
            <List size={18} />
          </button>
          <button className="text-spotify-text hover:text-white transition-colors">
            <Monitor size={18} />
          </button>
          <button className="text-spotify-text hover:text-white transition-colors">
            <Speaker size={18} />
          </button>
          <div className="flex items-center space-x-2">
            <Volume2 size={18} className="text-spotify-text" />
            <div className="w-20 relative">
              <div className="h-1 bg-gray-600 rounded-full">
                <div 
                  className="h-1 bg-white rounded-full"
                  style={{ width: `${volume}%` }}
                />
              </div>
            </div>
          </div>
          <button className="text-spotify-text hover:text-white transition-colors">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
