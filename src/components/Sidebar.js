import React from 'react';
import { Home, Search, Library, Plus, Heart, Rss } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-black h-full flex flex-col p-6">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="text-white font-bold text-xl">Spotify</span>
        </div>
        
        <nav className="space-y-4">
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full">
            <Home size={24} />
            <span className="font-medium">Home</span>
          </button>
          
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full">
            <Search size={24} />
            <span className="font-medium">Search</span>
          </button>
          
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full">
            <Library size={24} />
            <span className="font-medium">Your Library</span>
          </button>
        </nav>
        
        <div className="pt-4 border-t border-gray-800">
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full mb-4">
            <Plus size={24} />
            <span className="font-medium">Create Playlist</span>
          </button>
          
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full">
            <Heart size={24} />
            <span className="font-medium">Liked Songs</span>
          </button>
          
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full">
            <Rss size={24} />
            <span className="font-medium">Your Episodes</span>
          </button>
        </div>
      </div>
      
      <div className="mt-auto">
        <div className="bg-spotify-highlight rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
            <img 
              src="https://picsum.photos/seed/playlist-cover/50/50.jpg" 
              alt="Playlist" 
              className="w-12 h-12 rounded"
            />
            <div>
              <p className="text-white font-semibold text-sm">Create your first playlist</p>
              <p className="text-spotify-text text-xs">It's easy, we'll help you</p>
            </div>
          </div>
          <button className="bg-white text-black px-4 py-1 rounded-full text-sm font-bold hover:scale-105 transition-transform">
            Create playlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
