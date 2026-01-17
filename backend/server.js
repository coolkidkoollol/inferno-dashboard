require('dotenv').config();
const express = require('express');
const session = require('express-session');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const DISCORD_REDIRECT_URI = process.env.DISCORD_REDIRECT_URI || 'https://nightez.xyz/callback';

app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? 'https://nightez.xyz' : 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || 'inferno-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

app.use(express.static(path.join(__dirname, '../frontend')));

const authMiddleware = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.get('/api/auth/login', (req, res) => {
  const scopes = ['identify', 'guilds'];
  const authUrl = `https://discord.com/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${encodeURIComponent(DISCORD_REDIRECT_URI)}&response_type=code&scope=${scopes.join('%20')}`;
  res.json({ authUrl });
});

app.get('/api/auth/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) {
    return res.status(400).json({ error: 'No authorization code provided' });
  }

  try {
    const tokenResponse = await axios.post('https://discord.com/api/v10/oauth2/token', {
      client_id: DISCORD_CLIENT_ID,
      client_secret: DISCORD_CLIENT_SECRET,
      grant_type: 'authorization_code',
      code,
      redirect_uri: DISCORD_REDIRECT_URI,
      scope: 'identify guilds'
    }, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });

    const userResponse = await axios.get('https://discord.com/api/v10/users/@me', {
      headers: { 'Authorization': `Bearer ${tokenResponse.data.access_token}` }
    });

    const guildsResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
      headers: { 'Authorization': `Bearer ${tokenResponse.data.access_token}` }
    });

    req.session.user = {
      id: userResponse.data.id,
      username: userResponse.data.username,
      avatar: userResponse.data.avatar,
      accessToken: tokenResponse.data.access_token,
      refreshToken: tokenResponse.data.refresh_token,
      guilds: guildsResponse.data
    };

    res.redirect('/dashboard');
  } catch (error) {
    console.error('OAuth error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

app.get('/api/auth/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

app.get('/api/auth/user', authMiddleware, (req, res) => {
  res.json(req.session.user);
});

app.get('/api/guilds', authMiddleware, (req, res) => {
  res.json(req.session.user.guilds);
});

app.get('/api/guild/:guildId', authMiddleware, (req, res) => {
  const guild = req.session.user.guilds.find(g => g.id === req.params.guildId);
  if (!guild) {
    return res.status(404).json({ error: 'Guild not found' });
  }
  res.json(guild);
});

app.post('/api/music/play', authMiddleware, async (req, res) => {
  const { guildId, query } = req.body;
  res.json({
    status: 'playing',
    title: 'Sample Track',
    artist: 'Sample Artist',
    duration: 180000,
    position: 0
  });
});

app.post('/api/music/pause', authMiddleware, (req, res) => {
  res.json({ status: 'paused' });
});

app.post('/api/music/resume', authMiddleware, (req, res) => {
  res.json({ status: 'playing' });
});

app.post('/api/music/skip', authMiddleware, (req, res) => {
  res.json({ status: 'skipped' });
});

app.post('/api/music/volume', authMiddleware, (req, res) => {
  const { volume } = req.body;
  res.json({ volume: Math.min(100, Math.max(0, volume)) });
});

app.get('/api/music/queue', authMiddleware, (req, res) => {
  res.json({
    current: {
      title: 'Current Track',
      artist: 'Artist Name',
      duration: 180000,
      position: 45000
    },
    queue: [
      { id: 1, title: 'Track 1', artist: 'Artist 1', duration: 200000 },
      { id: 2, title: 'Track 2', artist: 'Artist 2', duration: 250000 },
      { id: 3, title: 'Track 3', artist: 'Artist 3', duration: 210000 }
    ]
  });
});

app.post('/api/music/queue/add', authMiddleware, (req, res) => {
  const { url, position } = req.body;
  res.json({ message: 'Track added to queue', position });
});

app.post('/api/music/queue/remove', authMiddleware, (req, res) => {
  const { position } = req.body;
  res.json({ message: 'Track removed from queue' });
});

app.post('/api/music/queue/reorder', authMiddleware, (req, res) => {
  const { from, to } = req.body;
  res.json({ message: 'Queue reordered' });
});

app.post('/api/music/voteskip', authMiddleware, (req, res) => {
  res.json({
    votes: 3,
    required: 5,
    percentage: 60
  });
});

app.get('/api/music/search', authMiddleware, (req, res) => {
  const { query } = req.query;
  res.json({
    results: [
      {
        id: 'yt1',
        title: `Search Result: ${query}`,
        artist: 'Artist Name',
        duration: 240000,
        source: 'youtube',
        thumbnail: 'https://via.placeholder.com/200'
      },
      {
        id: 'yt2',
        title: `Another Result: ${query}`,
        artist: 'Another Artist',
        duration: 200000,
        source: 'youtube',
        thumbnail: 'https://via.placeholder.com/200'
      }
    ]
  });
});

app.post('/api/playlist/create', authMiddleware, (req, res) => {
  const { name } = req.body;
  res.json({
    id: Date.now(),
    name,
    tracks: [],
    created: new Date()
  });
});

app.get('/api/playlists', authMiddleware, (req, res) => {
  res.json([
    { id: 1, name: 'My Favorites', trackCount: 15 },
    { id: 2, name: 'Workout Mix', trackCount: 24 },
    { id: 3, name: 'Chill Vibes', trackCount: 8 }
  ]);
});

app.get('/api/playlist/:playlistId', authMiddleware, (req, res) => {
  res.json({
    id: req.params.playlistId,
    name: 'Playlist Name',
    tracks: [
      { id: 1, title: 'Track 1', artist: 'Artist 1', duration: 240000 },
      { id: 2, title: 'Track 2', artist: 'Artist 2', duration: 200000 }
    ]
  });
});

app.post('/api/playlist/:playlistId/add', authMiddleware, (req, res) => {
  res.json({ message: 'Track added to playlist' });
});

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`INFERNO Dashboard backend running on port ${PORT}`);
});
