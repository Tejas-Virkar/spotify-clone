# Spotify Clone with MySQL Backend

A full-featured Spotify clone built with React.js, Express.js, and MySQL database.

## Features

### 🎵 Music Player
- **Full Audio Playback**: Real music streaming with HTML5 Audio API
- **Advanced Controls**: Play/pause, skip, shuffle, repeat modes
- **Volume & Progress Control**: Interactive sliders for volume and playback progress
- **Queue Management**: Add, remove, and reorder songs in queue
- **Visual Feedback**: Loading states, hover effects, and smooth transitions

### 📚 Playlist System
- **CRUD Operations**: Create, read, update, and delete playlists
- **Song Management**: Add/remove songs from playlists
- **Drag & Drop Reordering**: Reorder songs within playlists
- **Public/Private Playlists**: Control playlist visibility
- **Playlist Statistics**: Track song count and creation dates

### 🔍 Search & Discovery
- **Real-time Search**: Instant search with debouncing
- **Advanced Filters**: Filter by artist, album, genre
- **Search Results**: Songs, playlists, albums, and artists
- **Search History**: Recent search suggestions

### 📚 Library Management
- **Personal Library**: Save albums and artists to your library
- **Recently Played**: Automatic tracking of played songs
- **Liked Songs**: Save favorite tracks with one click
- **Library Organization**: Categorize and manage saved content

### 👤 User System
- **Authentication**: Secure login/registration with JWT
- **User Profiles**: Personalized experience for each user
- **Session Management**: Persistent login state
- **Demo Account**: Pre-configured demo for testing

### 🎨 Modern UI/UX
- **Spotify-inspired Design**: Authentic look and feel
- **Responsive Layout**: Works on desktop and mobile
- **Dark Theme**: Easy on the eyes with proper contrast
- **Micro-interactions**: Hover effects, transitions, and animations

## Tech Stack

### Frontend
- **React.js** - Modern React with hooks and context
- **Tailwind CSS** - Utility-first styling with custom Spotify colors
- **Lucide React** - Beautiful icon library
- **Context API** - State management for auth and music player

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

### Database Schema
- **Users** - User accounts and authentication
- **Artists** - Artist information and metadata
- **Albums** - Album details and releases
- **Songs** - Track information and audio files
- **Playlists** - User-created playlists
- **Liked Songs** - User favorites
- **Recently Played** - Play history tracking
- **User Library** - Saved albums and artists

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd spotify-clone
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
npm run server
```

4. **Configure Database**
   - Create a MySQL database named `spotify_clone`
   - Update `.env` file in `/server` directory with your database credentials

5. **Initialize Database**
```bash
npm run init-db
```

6. **Start Backend Server**
```bash
cd server
npm run dev
```

7. **Start Frontend Development Server**
```bash
npm start
```

8. **Open your browser** and navigate to `http://localhost:3000`

## Environment Variables

Create a `.env` file in the `/server` directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spotify_clone

# Server Configuration
PORT=5000
JWT_SECRET=your_jwt_secret_key_here

# File Upload Configuration
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=10485760
```

## Database Schema

### Users Table
- User authentication and profile information
- JWT token management
- Display preferences

### Music Tables
- **Artists**: Artist profiles and metadata
- **Albums**: Album releases and artwork
- **Songs**: Track information, duration, and file paths

### User Content Tables
- **Playlists**: User-created playlists with metadata
- **Playlist Songs**: Junction table for playlist-song relationships
- **Liked Songs**: User favorite tracks
- **Recently Played**: Playback history
- **User Library**: Saved albums and artists

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/me` - Get current user

### Songs
- `GET /api/songs` - Get all songs
- `GET /api/songs/search` - Search songs
- `GET /api/songs/popular` - Get popular songs
- `POST /api/songs/:id/play` - Play song (track play count)
- `POST /api/songs/:id/like` - Like/unlike song
- `GET /api/songs/liked` - Get liked songs
- `GET /api/songs/recently-played` - Get recently played

### Playlists
- `GET /api/playlists` - Get user playlists
- `POST /api/playlists` - Create playlist
- `GET /api/playlists/:id` - Get playlist details
- `PUT /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs/:songId` - Remove song from playlist

### Library
- `GET /api/users/library` - Get user library
- `POST /api/users/library` - Add item to library
- `DELETE /api/users/library` - Remove item from library

## Features in Detail

### Music Player
- **Audio Playback**: Uses HTML5 Audio API for real music streaming
- **Progress Tracking**: Real-time progress bar with seek functionality
- **Volume Control**: Smooth volume adjustment with visual feedback
- **Queue System**: Add songs to queue, reorder, and manage playback
- **Repeat Modes**: None, one, or all repeat options
- **Shuffle**: Random playback order
- **Like Integration**: Like/unlike songs directly from player

### Search System
- **Debounced Search**: Prevents excessive API calls
- **Multi-field Search**: Search by title, artist, album
- **Filter Options**: Narrow results by specific criteria
- **Real-time Results**: Instant feedback as you type
- **Search History**: Track and display recent searches

### Playlist Management
- **Create Playlists**: Custom names and descriptions
- **Add Songs**: Search and add songs to playlists
- **Reorder Songs**: Drag and drop interface
- **Remove Songs**: Easy removal with confirmation
- **Public/Private**: Control playlist visibility
- **Playlist Statistics**: Song count and metadata

### User Experience
- **Responsive Design**: Works on all screen sizes
- **Loading States**: Visual feedback during operations
- **Error Handling**: Graceful error messages and recovery
- **Keyboard Shortcuts**: Enhanced navigation
- **Accessibility**: ARIA labels and semantic HTML

## Demo Account

For testing purposes, use the demo account:
- **Email**: test@example.com
- **Password**: password123

Or create a new account using the signup feature!

## Authentication Flow

The application now requires authentication before accessing the main features:

1. **First Visit**: You'll see the login/signup page
2. **Sign Up**: Create a new account with username, email, and password
3. **Log In**: Use existing credentials to access the app
4. **Main App**: After successful login, you'll have full access to:
   - Home page with popular songs
   - Search functionality
   - Library management
   - Playlist creation
   - Music player

## Features in Detail

### Music Player
- **Audio Playback**: Uses HTML5 Audio API for real music streaming
- **Progress Tracking**: Real-time progress bar with seek functionality
- **Volume Control**: Smooth volume adjustment with visual feedback
- **Queue System**: Add songs to queue, reorder, and manage playback
- **Repeat Modes**: None, one, or all repeat options
- **Shuffle**: Random playback order
- **Like Integration**: Like/unlike songs directly from player

### Search System
- **Debounced Search**: Prevents excessive API calls
- **Multi-field Search**: Search by title, artist, album
- **Filter Options**: Narrow results by specific criteria
- **Real-time Results**: Instant feedback as you type
- **Search History**: Track and display recent searches

### Playlist Management
- **Create Playlists**: Custom names and descriptions
- **Add Songs**: Search and add songs to playlists
- **Reorder Songs**: Drag and drop interface
- **Remove Songs**: Easy removal with confirmation
- **Public/Private**: Control playlist visibility
- **Playlist Statistics**: Song count and metadata

### User Experience
- **Responsive Design**: Works on all screen sizes
- **Loading States**: Visual feedback during operations
- **Error Handling**: Graceful error messages and recovery
- **Keyboard Shortcuts**: Enhanced navigation
- **Accessibility**: ARIA labels and semantic HTML

## Demo Account

For testing purposes, use the demo account:
- **Email**: test@example.com
- **Password**: password123

Or create a new account using the signup feature!

## Authentication Flow

The application now requires authentication before accessing the main features:

1. **First Visit**: You'll see the login/signup page
2. **Sign Up**: Create a new account with username, email, and password
3. **Log In**: Use existing credentials to access the app
4. **Main App**: After successful login, you'll have full access to:
   - Home page with popular songs
   - Search functionality
   - Library management
   - Playlist creation
   - Music player

## Development Scripts

```bash
# Start frontend development server
npm start

# Start backend development server
npm run server

# Initialize database with sample data
npm run init-db

# Build for production
npm run build

# Run tests
npm test
```

## Project Structure

```
spotify-clone/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   └── App.js          # Main app component
├── server/                 # Express backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── scripts/            # Database scripts
│   └── server.js           # Server entry point
├── package.json            # Frontend dependencies
└── README.md              # This file
```

## Future Enhancements

- [ ] Audio Visualization
- [ ] Lyrics Display
- [ ] Social Features (following, sharing)
- [ ] Podcast Support
- [ ] Radio Stations
- [ ] Recommendations Algorithm
- [ ] Mobile App
- [ ] Offline Mode
- [ ] Premium Features
- [ ] Real-time Collaboration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is for educational purposes only. All rights belong to their respective owners.

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
