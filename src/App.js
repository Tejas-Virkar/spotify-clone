import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MusicPlayerProvider } from './contexts/MusicPlayerContext';
import { NotificationProvider } from './components/NotificationSystem';
import EnhancedSidebar from './components/EnhancedSidebar';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import LibraryPage from './components/LibraryPage';
import LoginPage from './components/LoginPage';
import EnhancedMusicPlayer from './components/EnhancedMusicPlayer';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import CreatePlaylistModal from './components/CreatePlaylistModal';
import LikedSongsPage from './components/LikedSongsPage';
import PlaylistPage from './components/PlaylistPage';
import EpisodesPage from './components/EpisodesPage';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [showCreatePlaylistModal, setShowCreatePlaylistModal] = useState(false);

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-spotify-green rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <div className="w-8 h-8 bg-black rounded-full"></div>
          </div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if user is not authenticated
  if (!user) {
    return <LoginPage />;
  }

  // Show main app if user is authenticated
  const renderContent = () => {
    const props = { setCurrentPage };
    if (currentPage.startsWith('playlist')) {
      return <PlaylistPage playlistId={currentPage} {...props} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage {...props} />;
      case 'search':
        return <SearchPage {...props} />;
      case 'library':
        return <LibraryPage {...props} />;
      case 'liked':
        return <LikedSongsPage {...props} />;
      case 'episodes':
        return <EpisodesPage {...props} />;
      default:
        return <HomePage {...props} />;
    }
  };

  const handlePlaylistCreated = (playlist) => {
    console.log('Playlist created:', playlist);
    // You could show a success notification here
    // or navigate to the new playlist
  };

  return (
    <div className="h-screen bg-black flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <EnhancedSidebar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          onCreatePlaylist={() => setShowCreatePlaylistModal(true)}
        />
        <div className="flex-1 overflow-hidden relative">
          {renderContent()}
        </div>
      </div>
      <EnhancedMusicPlayer />
      <KeyboardShortcuts />
      <CreatePlaylistModal
        isOpen={showCreatePlaylistModal}
        onClose={() => setShowCreatePlaylistModal(false)}
        onPlaylistCreated={handlePlaylistCreated}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MusicPlayerProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </MusicPlayerProvider>
    </AuthProvider>
  );
}

export default App;
