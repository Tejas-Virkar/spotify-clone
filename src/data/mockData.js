export const mockSongs = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    cover: "https://picsum.photos/seed/blinding-lights/300/300.jpg"
  },
  {
    id: 2,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    duration: "3:53",
    cover: "https://picsum.photos/seed/shape-of-you/300/300.jpg"
  },
  {
    id: 3,
    title: "Someone You Loved",
    artist: "Lewis Capaldi",
    album: "Divinely Uninspired",
    duration: "3:02",
    cover: "https://picsum.photos/seed/someone-you-loved/300/300.jpg"
  },
  {
    id: 4,
    title: "Dance Monkey",
    artist: "Tones and I",
    album: "The Kids Are Coming",
    duration: "3:29",
    cover: "https://picsum.photos/seed/dance-monkey/300/300.jpg"
  },
  {
    id: 5,
    title: "Circles",
    artist: "Post Malone",
    album: "Hollywood's Bleeding",
    duration: "3:35",
    cover: "https://picsum.photos/seed/circles/300/300.jpg"
  },
  {
    id: 6,
    title: "Memories",
    artist: "Maroon 5",
    album: "Memories",
    duration: "3:09",
    cover: "https://picsum.photos/seed/memories/300/300.jpg"
  },
  {
    id: 7,
    title: "Señorita",
    artist: "Shawn Mendes & Camila Cabello",
    album: "Señorita",
    duration: "3:11",
    cover: "https://picsum.photos/seed/senorita/300/300.jpg"
  },
  {
    id: 8,
    title: "Bad Guy",
    artist: "Billie Eilish",
    album: "When We All Fall Asleep",
    duration: "3:14",
    cover: "https://picsum.photos/seed/bad-guy/300/300.jpg"
  }
];

export const mockPlaylists = [
  {
    id: 1,
    name: "Liked Songs",
    description: "Your favorite songs",
    cover: "https://picsum.photos/seed/liked-songs/300/300.jpg",
    songs: mockSongs
  },
  {
    id: 2,
    name: "Chill Vibes",
    description: "Relax and unwind",
    cover: "https://picsum.photos/seed/chill-vibes/300/300.jpg",
    songs: mockSongs.slice(0, 4)
  },
  {
    id: 3,
    name: "Workout Mix",
    description: "High energy tracks",
    cover: "https://picsum.photos/seed/workout-mix/300/300.jpg",
    songs: mockSongs.slice(2, 6)
  },
  {
    id: 4,
    name: "Party Hits",
    description: "Dance floor favorites",
    cover: "https://picsum.photos/seed/party-hits/300/300.jpg",
    songs: mockSongs.slice(1, 5)
  }
];

export const mockAlbums = [
  {
    id: 1,
    title: "After Hours",
    artist: "The Weeknd",
    year: "2020",
    cover: "https://picsum.photos/seed/after-hours/300/300.jpg",
    songs: mockSongs.filter(s => s.artist === "The Weeknd")
  },
  {
    id: 2,
    title: "÷ (Divide)",
    artist: "Ed Sheeran",
    year: "2017",
    cover: "https://picsum.photos/seed/divide/300/300.jpg",
    songs: mockSongs.filter(s => s.artist === "Ed Sheeran")
  }
];

export const mockArtists = [
  {
    id: 1,
    name: "The Weeknd",
    image: "https://picsum.photos/seed/the-weeknd/300/300.jpg",
    followers: "75.2M",
    monthlyListeners: "91.5M"
  },
  {
    id: 2,
    name: "Ed Sheeran",
    image: "https://picsum.photos/seed/ed-sheeran/300/300.jpg",
    followers: "52.1M",
    monthlyListeners: "82.3M"
  },
  {
    id: 3,
    name: "Billie Eilish",
    image: "https://picsum.photos/seed/billie-eilish/300/300.jpg",
    followers: "68.9M",
    monthlyListeners: "78.4M"
  }
];
