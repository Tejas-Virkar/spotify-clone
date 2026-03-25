import React, { useState, useEffect } from 'react';
import { Rss, Play, MoreHorizontal, Headphones } from 'lucide-react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

const EpisodesPage = () => {
  const { playSong } = useMusicPlayer();
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEpisodes();
  }, []);

  const loadEpisodes = async () => {
    try {
      setLoading(true);
      // For now, we'll create mock episodes data
      // In a real app, this would come from the API
      const mockEpisodes = [
        {
          id: 1,
          title: "The Joe Rogan Experience #1945 - Neil deGrasse Tyson",
          description: "Neil deGrasse Tyson is an astrophysicist, author, and science communicator.",
          show_name: "The Joe Rogan Experience",
          duration_seconds: 7200,
          release_date: "2024-03-20T10:00:00Z",
          cover_image: "https://picsum.photos/seed/jre-1945/300/300.jpg",
          play_count: 1542000
        },
        {
          id: 2,
          title: "Huberman Lab: Science-Based Tools for Optimizing Sleep",
          description: "Dr. Andrew Huberman discusses the science of sleep and practical tools for better rest.",
          show_name: "Huberman Lab",
          duration_seconds: 5400,
          release_date: "2024-03-19T08:00:00Z",
          cover_image: "https://picsum.photos/seed/huberman-sleep/300/300.jpg",
          play_count: 892000
        },
        {
          id: 3,
          title: "Lex Fridman Podcast #418 - Sam Altman on GPT-5 and Beyond",
          description: "Sam Altman discusses the future of AI, GPT-5, and artificial general intelligence.",
          show_name: "Lex Fridman Podcast",
          duration_seconds: 9600,
          release_date: "2024-03-18T12:00:00Z",
          cover_image: "https://picsum.photos/seed/lex-sam/300/300.jpg",
          play_count: 2100000
        },
        {
          id: 4,
          title: "Call Her Daddy: Dating in the Digital Age",
          description: "Alex Cooper and guests discuss modern dating challenges and strategies.",
          show_name: "Call Her Daddy",
          duration_seconds: 3600,
          release_date: "2024-03-17T15:00:00Z",
          cover_image: "https://picsum.photos/seed/chd-dating/300/300.jpg",
          play_count: 1250000
        },
        {
          id: 5,
          title: "The Tim Ferriss Show: Deconstructing World-Class Performers",
          description: "Tim interviews experts in various fields to extract tactics and tools you can use.",
          show_name: "The Tim Ferriss Show",
          duration_seconds: 4800,
          release_date: "2024-03-16T09:00:00Z",
          cover_image: "https://picsum.photos/seed/tim-ferriss/300/300.jpg",
          play_count: 756000
        }
      ];
      
      setEpisodes(mockEpisodes);
      setError('');
    } catch (error) {
      setError('Failed to load episodes');
      console.error('Error loading episodes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayEpisode = (episode) => {
    // Convert episode to song format for the music player
    const songFormat = {
      id: episode.id,
      title: episode.title,
      artist_id: 1,
      album_id: 1,
      duration_seconds: episode.duration_seconds,
      cover_image: episode.cover_image,
      artist_name: episode.show_name,
      album_title: "Podcast Episode"
    };
    
    playSong(songFormat);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatPlayCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  if (loading) {
    return (
      <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
        <div className="p-8">
          <div className="animate-pulse">
            <div className="w-32 h-32 bg-spotify-highlight rounded-lg mb-6"></div>
            <div className="h-8 bg-spotify-highlight rounded w-48 mb-4"></div>
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-24 bg-spotify-highlight rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-black overflow-y-auto pb-24">
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center shadow-2xl">
            <Rss size={48} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Your Episodes</h1>
            <p className="text-spotify-text">
              {episodes.length} {episodes.length === 1 ? 'episode' : 'episodes'}
            </p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {/* No Episodes Message */}
        {!loading && episodes.length === 0 && !error && (
          <div className="text-center py-12">
            <Rss size={64} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No episodes yet</h3>
            <p className="text-spotify-text mb-6">
              Episodes you save will appear here
            </p>
            <button className="text-spotify-green hover:text-white transition-colors">
              Browse podcasts
            </button>
          </div>
        )}

        {/* Episodes List */}
        {episodes.length > 0 && (
          <div className="space-y-4">
            {episodes.map((episode) => (
              <div
                key={episode.id}
                className="bg-spotify-highlight rounded-lg p-4 hover:bg-opacity-80 transition-all cursor-pointer group"
                onClick={() => handlePlayEpisode(episode)}
              >
                <div className="flex items-start space-x-4">
                  {/* Episode Cover */}
                  <div className="relative">
                    <img 
                      src={episode.cover_image} 
                      alt={episode.title} 
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition-all flex items-center justify-center">
                      <Play 
                        size={24} 
                        className="text-white opacity-0 group-hover:opacity-100 transition-all transform scale-0 group-hover:scale-100"
                        fill="white"
                      />
                    </div>
                  </div>

                  {/* Episode Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold text-lg mb-1 truncate group-hover:text-spotify-green transition-colors">
                          {episode.title}
                        </h3>
                        <p className="text-spotify-text text-sm mb-2 line-clamp-2">
                          {episode.description}
                        </p>
                        <div className="flex items-center space-x-4 text-spotify-text text-sm">
                          <span className="font-medium">{episode.show_name}</span>
                          <span>•</span>
                          <span>{formatDate(episode.release_date)}</span>
                          <span>•</span>
                          <span>{formatDuration(episode.duration_seconds)}</span>
                        </div>
                      </div>
                      
                      {/* Stats and Actions */}
                      <div className="flex flex-col items-end space-y-2 ml-4">
                        <div className="flex items-center space-x-1 text-spotify-text text-sm">
                          <Headphones size={14} />
                          <span>{formatPlayCount(episode.play_count)}</span>
                        </div>
                        <button className="text-spotify-text hover:text-white transition-colors">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EpisodesPage;
