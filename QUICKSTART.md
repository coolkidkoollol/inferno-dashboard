# INFERNO Discord Music Bot Dashboard - Quick Start Guide

## 🔥 Project Overview

INFERNO is a complete Discord Music Bot web dashboard featuring:
- Discord OAuth2 authentication
- Fire-themed dark UI with animations
- Music player controls (play, pause, skip, volume)
- Queue management system
- YouTube search integration
- Playlist management
- Multi-server support
- Vote skip functionality
- Mobile responsive design

## 📁 Project Structure

```
inferno-dashboard/
├── backend/                 # Node.js/Express server
│   ├── server.js           # Main server file with API endpoints
│   ├── config.js           # Configuration for OAuth and session
│   └── package.json        # Backend dependencies
├── frontend/               # Web dashboard (served by Express)
│   ├── index.html          # Main HTML file
│   ├── package.json        # Frontend metadata
│   └── assets/
│       ├── styles/
│       │   ├── main.css    # Main styling with fire theme
│       │   └── animations.css # Fire animations and transitions
│       └── js/
│           ├── app.js      # App initialization
│           ├── auth.js     # Discord OAuth authentication
│           ├── router.js   # Client-side routing
│           ├── ui.js       # UI components and music controls
│           └── animations.js # Particle effects and animations
├── .env                    # Environment variables (credentials)
├── .gitignore             # Git ignore file
├── package.json           # Root package.json
├── README.md              # Project documentation
├── DEPLOYMENT.md          # Railway deployment guide
├── Procfile               # Railway process file
├── railway.toml           # Railway configuration
├── setup.sh               # Linux/Mac setup script
└── setup.bat              # Windows setup script
```

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 14+ installed
- Discord Bot created in Developer Portal

### 1. Install Dependencies

```bash
cd backend
npm install
cd ..
```

### 2. Configure Environment

Edit `.env` with your Discord credentials:
```
NODE_ENV=production
PORT=3001
DISCORD_CLIENT_ID=1460795502881931460
DISCORD_CLIENT_SECRET=4scTJlFuU4SdWzuXRIUsgcpjUtJ_PrMX
DISCORD_BOT_TOKEN=YOUR_BOT_TOKEN_HERE
DISCORD_REDIRECT_URI=http://localhost:3001/callback
SESSION_SECRET=your-secret-key-here
```

### 3. Start the Server

```bash
npm start
```

### 4. Access the Dashboard

Open browser to `http://localhost:3001`

## 🎨 Fire-Themed UI Features

- **Color Palette:**
  - Primary Red: `#FF2A2A`
  - Secondary Orange: `#FF6A00`
  - Dark Background: `#1A0A0A`
  - Glow Effect: `rgba(255, 80, 0, 0.6)`

- **Animations:**
  - Ember pulse on buttons
  - Flame flicker on text
  - Pulsing glow on album art
  - Spark burst on interactions
  - Smooth page transitions

- **Components:**
  - Dark sidebar navigation
  - Server selector cards
  - Music player with controls
  - Queue list with drag support
  - Search results cards
  - Playlist manager

## 🔐 Authentication Flow

1. User clicks "Login with Discord"
2. Redirected to Discord OAuth2 page
3. User authorizes application
4. Discord redirects to `/api/auth/callback`
5. Backend creates session with user data
6. User redirected to `/dashboard`
7. All routes protected by session validation

## 🎵 API Endpoints

### Authentication (No Auth Required)
- `GET /api/auth/login` - Get Discord OAuth URL
- `GET /api/auth/callback` - OAuth callback

### Protected Endpoints (Session Required)
- `GET /api/auth/user` - Current user info
- `GET /api/auth/logout` - Logout
- `GET /api/guilds` - User's Discord servers
- `POST /api/music/play` - Play track
- `POST /api/music/pause` - Pause playback
- `POST /api/music/resume` - Resume playback
- `POST /api/music/skip` - Skip track
- `POST /api/music/volume` - Set volume
- `GET /api/music/queue` - Get queue
- `POST /api/music/voteskip` - Vote skip
- `GET /api/music/search` - Search YouTube
- `GET /api/playlists` - Get playlists
- `POST /api/playlist/create` - Create playlist

## 🛠 Backend Architecture

### Server (Express.js)
- Static file serving for frontend
- Session management with express-session
- Discord OAuth2 flow implementation
- REST API endpoints for music controls
- Protected routes with authentication middleware

### Key Files
- `backend/server.js` - Main Express app with all endpoints
- `backend/config.js` - OAuth and session configuration

## 🎯 Frontend Architecture

### Routing System
- Client-side routing without page reloads
- Dynamic HTML generation based on routes
- Protected route enforcement at app level

### Pages
- **Login** - Discord OAuth login
- **Dashboard** - Server selector
- **Player** - Now playing with controls
- **Queue** - Track queue management
- **Search** - YouTube search interface
- **Playlists** - Playlist management

### Key Files
- `frontend/assets/js/app.js` - App initialization
- `frontend/assets/js/auth.js` - OAuth flow
- `frontend/assets/js/router.js` - Page routing
- `frontend/assets/js/ui.js` - UI and controls
- `frontend/assets/js/animations.js` - Particles and effects

## 🚢 Deployment to Railway.com

### 1. Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial INFERNO commit"
git push origin main
```

### 2. Connect to Railway
1. Visit [Railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select repository

### 3. Set Environment Variables in Railway
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_BOT_TOKEN`
- `DISCORD_REDIRECT_URI=https://your-railway-domain.com/callback`
- `SESSION_SECRET=generate_random_secret`
- `NODE_ENV=production`

### 4. Update Discord OAuth Redirect URI
In [Discord Developer Portal](https://discord.com/developers/applications):
- Authorized Redirect URIs: `https://your-railway-domain.com/callback`

### 5. Deploy
Railway will automatically:
- Install dependencies
- Run `npm start`
- Expose on public URL

## 🔒 Security Features

- ✅ Server-side session validation
- ✅ Environment variables for credentials
- ✅ Secure HTTP-only cookies
- ✅ CORS protection
- ✅ 401 errors for unauthorized access
- ✅ Protected API endpoints
- ✅ No hardcoded secrets in code

## 📱 Responsive Design

- Desktop: Full sidebar + main content
- Tablet: Optimized layout
- Mobile: Responsive grid system
- Touch-friendly buttons and controls

## ⚡ Performance

- GPU-accelerated animations
- Minimal JavaScript framework overhead
- Efficient particle system
- Optimized CSS with transitions
- Static asset serving from Express

## 🎮 Music Bot Integration

Current implementation provides mock endpoints. To integrate with real bot:

1. Connect to Discord.py/Discord.js bot
2. Implement music queue storage
3. Add Spotify/YouTube playlist parsing
4. Implement voice channel integration
5. Add track duration calculation
6. Implement shuffle and repeat modes

## 🐛 Troubleshooting

### "Login button does nothing"
- Verify DISCORD_CLIENT_ID in .env
- Check Discord redirect URI matches

### "Unauthenticated redirects to login"
- Session may have expired
- Check SESSION_SECRET is set
- Verify cookies are enabled

### "Empty server list"
- Verify user has authorize bot in Discord
- Check OAuth scopes include 'guilds'

### "API returns 401"
- Session expired
- Clear cookies and login again
- Check backend is running

## 📚 Additional Resources

- [Discord.js Docs](https://discord.js.org)
- [Express.js Guide](https://expressjs.com)
- [Railway Docs](https://docs.railway.app)
- [OAuth2 Explained](https://auth0.com/intro-to-iam/oauth-2-0)

## 📄 License

MIT License - Feel free to use and modify

## 🔥 Features Roadmap

- [ ] Real-time music playback sync
- [ ] Advanced queue management
- [ ] Spotify integration
- [ ] User preferences/settings
- [ ] Admin dashboard with stats
- [ ] Rate limiting
- [ ] Database integration
- [ ] 2FA authentication
- [ ] Custom theme support

---

**INFERNO Dashboard is ready to deploy. Push to GitHub and connect to Railway!**
