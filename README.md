# INFERNO - Discord Music Bot Web Dashboard

A fully-featured Discord Music Bot web dashboard with fire-themed UI, built for Railway.com deployment.

## Features

- Discord OAuth2 Authentication
- Real-time Music Controls (Play, Pause, Skip, Volume)
- Queue Management with Drag-and-Drop
- YouTube Search Integration
- Playlist Management
- Multi-Server Support
- Vote Skip System
- Fire-Themed Dark UI with Animations
- Mobile-Responsive Design

## Environment Variables

```
NODE_ENV=production
PORT=3001
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_client_secret
DISCORD_BOT_TOKEN=your_bot_token
DISCORD_REDIRECT_URI=https://yourdomain.com/callback
SESSION_SECRET=your_session_secret_key
```

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment variables in `.env`

3. Start the server:
```bash
npm start
```

## Deployment on Railway.com

1. Push the repository to GitHub
2. Connect your GitHub account to Railway
3. Create a new Railway project
4. Select this repository
5. Railway will automatically detect and install dependencies
6. Set environment variables in Railway dashboard
7. Deploy

## Project Structure

```
inferno-dashboard/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html
│   └── assets/
│       ├── styles/
│       │   ├── main.css
│       │   └── animations.css
│       └── js/
│           ├── app.js
│           ├── auth.js
│           ├── router.js
│           ├── ui.js
│           └── animations.js
├── .env
├── .gitignore
└── package.json
```

## API Endpoints

### Authentication
- `GET /api/auth/login` - Get Discord OAuth URL
- `GET /api/auth/callback` - OAuth callback handler
- `GET /api/auth/logout` - Logout user
- `GET /api/auth/user` - Get current user (protected)

### Guilds
- `GET /api/guilds` - Get user's guilds (protected)
- `GET /api/guild/:guildId` - Get specific guild (protected)

### Music
- `POST /api/music/play` - Play track
- `POST /api/music/pause` - Pause playback
- `POST /api/music/resume` - Resume playback
- `POST /api/music/skip` - Skip current track
- `POST /api/music/volume` - Set volume
- `GET /api/music/queue` - Get queue
- `POST /api/music/voteskip` - Vote to skip
- `GET /api/music/search` - Search YouTube

### Playlists
- `POST /api/playlist/create` - Create playlist
- `GET /api/playlists` - Get all playlists
- `GET /api/playlist/:id` - Get playlist tracks
- `POST /api/playlist/:id/add` - Add track to playlist

## Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Authentication:** Discord OAuth2
- **Session Management:** express-session
- **HTTP Client:** Axios

## Security Features

- Server-side session validation on all protected routes
- Environment variables for sensitive credentials
- CORS protection
- Secure cookie handling
- 401 Unauthorized for unauthenticated requests

## License

MIT
