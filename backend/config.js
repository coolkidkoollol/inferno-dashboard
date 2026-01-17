const discordOAuthConfig = {
  clientId: process.env.DISCORD_CLIENT_ID,
  clientSecret: process.env.DISCORD_CLIENT_SECRET,
  redirectUri: process.env.DISCORD_REDIRECT_URI || 'https://nightez.com/callback',
  scopes: ['identify', 'guilds']
};

const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'change-this-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
};

const apiConfig = {
  baseUrl: process.env.DISCORD_API_URL || 'https://discord.com/api/v10',
  botToken: process.env.DISCORD_BOT_TOKEN
};

module.exports = {
  discordOAuthConfig,
  sessionConfig,
  apiConfig
};
