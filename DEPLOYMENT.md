# INFERNO Discord Music Bot Dashboard - Deployment Guide

## Railway.com Deployment

### Prerequisites
- GitHub account with the INFERNO repository
- Railway.com account
- Discord Bot Token
- Discord OAuth2 credentials

### Step 1: Prepare Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Navigate to "OAuth2" > "General"
4. Copy Client ID and Client Secret
5. Add redirect URI: `https://your-railway-domain.com/callback`
6. Go to "Bot" section and copy the token

### Step 2: Deploy to Railway

1. Push code to GitHub
2. Visit [Railway.com](https://railway.app)
3. Click "New Project" > "Deploy from GitHub repo"
4. Select the INFERNO repository
5. Railway will auto-detect Node.js
6. Add environment variables:
   - `DISCORD_CLIENT_ID`
   - `DISCORD_CLIENT_SECRET`
   - `DISCORD_BOT_TOKEN`
   - `DISCORD_REDIRECT_URI`
   - `SESSION_SECRET` (generate a random string)
   - `NODE_ENV=production`

7. Deploy
8. Railway will assign a public URL
9. Update Discord OAuth redirect URI to match the Railway domain

### Environment Variables

```
NODE_ENV=production
PORT=3001
DISCORD_CLIENT_ID=<your_client_id>
DISCORD_CLIENT_SECRET=<your_client_secret>
DISCORD_BOT_TOKEN=<your_bot_token>
DISCORD_REDIRECT_URI=https://<your-railway-domain>.com/callback
SESSION_SECRET=<generate_secure_random_key>
```

### Verify Deployment

1. Visit your Railway domain
2. You should see the INFERNO login page
3. Click "Login with Discord"
4. Authorize the application
5. You should be redirected to the dashboard

### Troubleshooting

**"Invalid OAuth Redirect URI"**
- Verify the redirect URI in Discord Developer Portal matches Railway domain

**"Bot Token Invalid"**
- Double-check the Bot Token in Discord Developer Portal
- Ensure the bot has necessary permissions in your Discord server

**Session Issues**
- Clear browser cookies
- Restart the Railway service
- Verify SESSION_SECRET is set

**CORS Errors**
- Ensure frontend origin matches the Railway domain
- Update CORS configuration if needed

### Custom Domain

1. In Railway project settings
2. Add custom domain (requires DNS configuration)
3. Update Discord OAuth redirect URI

## Local Development

```bash
cd backend
npm install
cd ..

# Configure .env with test credentials

npm start
```

Visit `http://localhost:3001` in your browser

## Production Checklist

- [ ] Discord credentials configured as environment variables
- [ ] SESSION_SECRET generated and set
- [ ] DISCORD_REDIRECT_URI points to correct domain
- [ ] CORS origin configured for production domain
- [ ] NODE_ENV set to production
- [ ] All dependencies installed
- [ ] Database/storage configured (if using)
- [ ] SSL/HTTPS enabled
- [ ] Monitoring configured (optional)

## Performance Optimization

- Backend serves static frontend files
- Client-side routing to minimize server requests
- Session-based authentication for reduced API calls
- Efficient animations with GPU acceleration

## Security Best Practices

- All credentials stored as environment variables
- Server-side session validation on protected routes
- Secure HTTP-only cookies
- CORS protection enabled
- Input validation on all endpoints
- Rate limiting recommended for production

## Support

For issues or questions, refer to:
- [Discord.js Documentation](https://discord.js.org)
- [Railway Documentation](https://docs.railway.app)
- [Express.js Guide](https://expressjs.com)
