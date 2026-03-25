import React, { useEffect } from 'react';
import { Home, Search, Library, Plus, Heart, Rss, LogIn, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const EnhancedSidebar = ({ currentPage, setCurrentPage, onCreatePlaylist }) => {
  const { isAuthenticated, user, logout } = useAuth();

  // Add keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Only handle shortcuts when not typing in input fields
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      switch (e.key.toLowerCase()) {
        case 'h':
          handleNavigation('home');
          break;
        case 's':
          handleNavigation('search');
          break;
        case 'l':
          handleNavigation('library');
          break;
        case 'f':
          handleNavigation('liked');
          break;
        case 'e':
          handleNavigation('episodes');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage]);

  const handleNavigation = (page) => {
    // Add visual feedback
    const button = document.querySelector(`[data-page="${page}"]`);
    if (button) {
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 100);
    }
    
    setCurrentPage(page);
  };

  const handleCreatePlaylist = () => {
    // Add visual feedback
    const button = document.querySelector('[data-action="create-playlist"]');
    if (button) {
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 100);
    }
    
    // Call the parent handler
    onCreatePlaylist();
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  const NavButton = ({ page, icon: Icon, label, shortcut }) => (
    <button 
      data-page={page}
      onClick={() => handleNavigation(page)}
      className={`flex items-center space-x-3 w-full transition-all duration-200 rounded p-3 group ${
        currentPage === page 
          ? 'text-white bg-spotify-highlight' 
          : 'text-gray-300 hover:text-white hover:bg-spotify-highlight'
      }`}
      title={`${label} (Press ${shortcut})`}
    >
      <Icon size={24} />
      <span className="font-medium">{label}</span>
      {shortcut && (
        <span className="ml-auto text-xs text-spotify-text opacity-0 group-hover:opacity-100 transition-opacity">
          {shortcut}
        </span>
      )}
    </button>
  );

  return (
    <div className="w-64 bg-black h-full flex flex-col">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="text-white font-bold text-xl">Spotify</span>
        </div>
        
        {/* Main Navigation */}
        <nav className="space-y-2 mb-8">
          <NavButton page="home" icon={Home} label="Home" shortcut="H" />
          <NavButton page="search" icon={Search} label="Search" shortcut="S" />
          <NavButton page="library" icon={Library} label="Your Library" shortcut="L" />
        </nav>
        
        {/* Secondary Navigation */}
        <div className="space-y-2 mb-8">
          <button 
            data-action="create-playlist"
            onClick={handleCreatePlaylist}
            className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-spotify-highlight transition-all duration-200 rounded w-full p-3"
            title="Create Playlist"
          >
            <Plus size={24} />
            <span className="font-medium">Create Playlist</span>
          </button>
          
          <NavButton page="liked" icon={Heart} label="Liked Songs" shortcut="F" />
          
          <NavButton page="episodes" icon={Rss} label="Your Episodes" shortcut="E" />
        </div>

        {/* User Section */}
        <div className="border-t border-gray-800 pt-4">
          {isAuthenticated ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
                  <User size={16} className="text-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {user?.display_name || user?.username}
                  </p>
                  <p className="text-spotify-text text-xs truncate">Online</p>
                </div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full"
              >
                <LogOut size={20} />
                <span className="font-medium text-sm">Log out</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => handleNavigation('login')}
              className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors w-full"
            >
              <LogIn size={20} />
              <span className="font-medium text-sm">Log In</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="mt-auto p-6">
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

export default EnhancedSidebar;
