import React from 'react';
import { mockPlaylists, mockSongs, mockAlbums } from '../data/mockData';

const ContentArea = () => {
  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-spotify-gray bg-opacity-95 backdrop-blur-md z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button className="bg-black bg-opacity-50 rounded-full p-1 hover:bg-opacity-80 transition-all">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" />
              </svg>
            </button>
            <button className="bg-black bg-opacity-50 rounded-full p-1 hover:bg-opacity-80 transition-all">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
              </svg>
            </button>
          </div>
          
          <button className="bg-white text-black px-8 py-2 rounded-full font-bold hover:scale-105 transition-transform">
            Upgrade
          </button>
          
          <div className="flex items-center space-x-4">
            <button className="text-white hover:text-spotify-green transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 7a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm1 4a1 1 0 100 2v3a1 1 0 11-2 0v-3a1 1 0 011-1z" />
              </svg>
            </button>
            <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">U</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Recently Played */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Recently played</h2>
          <div className="grid grid-cols-5 gap-4">
            {mockPlaylists.slice(0, 5).map((playlist) => (
              <div key={playlist.id} className="bg-spotify-highlight p-4 rounded-lg hover:bg-spotify-highlight/80 transition-colors cursor-pointer group">
                <img 
                  src={playlist.cover} 
                  alt={playlist.name}
                  className="w-full aspect-square rounded mb-4 object-cover"
                />
                <h3 className="text-white font-semibold truncate mb-1">{playlist.name}</h3>
                <p className="text-spotify-text text-sm truncate">{playlist.description}</p>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-spotify-green text-black rounded-full p-3 absolute bottom-4 right-4 hover:scale-105 transform">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Made For You */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Made for you</h2>
          <div className="grid grid-cols-3 gap-4">
            {mockAlbums.map((album) => (
              <div key={album.id} className="bg-spotify-highlight p-4 rounded-lg hover:bg-spotify-highlight/80 transition-colors cursor-pointer flex items-center space-x-4">
                <img 
                  src={album.cover} 
                  alt={album.title}
                  className="w-20 h-20 rounded object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-white font-semibold truncate">{album.title}</h3>
                  <p className="text-spotify-text text-sm">{album.artist} • {album.year}</p>
                  <p className="text-spotify-text text-xs mt-1">{album.songs.length} songs</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Songs */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Popular songs</h2>
          <div className="bg-spotify-highlight rounded-lg">
            <table className="w-full">
              <thead>
                <tr className="text-spotify-text text-sm border-b border-gray-800">
                  <th className="text-left p-4">#</th>
                  <th className="text-left p-4">TITLE</th>
                  <th className="text-left p-4">ALBUM</th>
                  <th className="text-left p-4">DURATION</th>
                  <th className="text-left p-4"></th>
                </tr>
              </thead>
              <tbody>
                {mockSongs.map((song, index) => (
                  <tr key={song.id} className="hover:bg-spotify-highlight/80 transition-colors group">
                    <td className="p-4 text-spotify-text">{index + 1}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={song.cover} 
                          alt={song.title}
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div>
                          <p className="text-white font-medium">{song.title}</p>
                          <p className="text-spotify-text text-sm">{song.artist}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-spotify-text">{song.album}</td>
                    <td className="p-4 text-spotify-text">{song.duration}</td>
                    <td className="p-4">
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-spotify-text hover:text-white">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContentArea;
