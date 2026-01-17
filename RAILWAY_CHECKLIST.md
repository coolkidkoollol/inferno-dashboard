# INFERNO - Railway.com Deployment Checklist

## Pre-Deployment Preparation

### Discord Bot Setup
- [ ] Create application in [Discord Developer Portal](https://discord.com/developers/applications)
- [ ] Copy Client ID: `YOUR_CLIENT_ID`
- [ ] Copy Client Secret: `YOUR_CLIENT_SECRET`
- [ ] Create Bot user and copy Token: `YOUR_BOT_TOKEN`
- [ ] Set OAuth2 Redirect URI: `https://your-railway-domain.com/callback`
- [ ] Enable required intents for bot

### Repository Setup
- [ ] Initialize git repository
- [ ] Create .gitignore (already included)
- [ ] Commit all files
- [ ] Push to GitHub public repository
- [ ] Verify all files are in repository

### Environment Configuration
- [ ] Generate secure SESSION_SECRET (min 32 characters)
- [ ] Verify all credentials in .env
- [ ] Ensure .env is in .gitignore (not committed)
- [ ] Test locally with test credentials

## Local Testing (Before Deployment)

```bash
# Install dependencies
cd backend
npm install
cd ..

# Start server
npm start

# Expected: "INFERNO Dashboard backend running on port 3001"

# Test in browser
# Navigate to http://localhost:3001
# Click "Login with Discord"
# Should redirect to Discord OAuth page
```

- [ ] Login page loads correctly
- [ ] Discord OAuth login works
- [ ] Dashboard displays after login
- [ ] Server selector shows all user's servers
- [ ] Player controls respond to clicks
- [ ] Queue displays properly
- [ ] Search functionality works
- [ ] Playlist creation works
- [ ] Logout works and clears session

## Railway.com Deployment Steps

### 1. Create Railway Account
- [ ] Visit [Railway.app](https://railway.app)
- [ ] Sign up with GitHub
- [ ] Authorize Railway to access GitHub repositories

### 2. Create New Project
- [ ] Click "New Project" button
- [ ] Select "Deploy from GitHub repo"
- [ ] Search for your repository
- [ ] Click "Deploy Now"

### 3. Configure Environment Variables

In Railway project settings, add these variables:

```
PORT=3001
NODE_ENV=production
DISCORD_CLIENT_ID=1460795502881931460
DISCORD_CLIENT_SECRET=4scTJlFuU4SdWzuXRIUsgcpjUtJ_PrMX
DISCORD_BOT_TOKEN=YOUR_BOT_TOKEN_HERE
DISCORD_REDIRECT_URI=https://[YOUR-RAILWAY-DOMAIN].railway.app/callback
SESSION_SECRET=[GENERATE_RANDOM_SECRET_32_CHARS_MIN]
```

- [ ] All variables entered correctly
- [ ] No typos in credentials
- [ ] DISCORD_REDIRECT_URI matches Railway domain

### 4. Update Discord OAuth Settings

In Discord Developer Portal:
- [ ] Navigate to OAuth2 > General
- [ ] Add Authorized Redirect URI: `https://[YOUR-RAILWAY-DOMAIN].railway.app/callback`
- [ ] Save changes

### 5. Monitor Deployment

- [ ] Railway shows "Deployment running"
- [ ] Check logs for errors
- [ ] Wait for "Deployment successful" message
- [ ] Note the public URL provided by Railway

### 6. Test Live Application

- [ ] Open Railway public URL in browser
- [ ] Verify login page loads
- [ ] Test Discord OAuth login
- [ ] Verify dashboard displays
- [ ] Test all main features:
  - [ ] Server selector
  - [ ] Player controls
  - [ ] Queue management
  - [ ] Search functionality
  - [ ] Playlists
  - [ ] Logout

## Post-Deployment Verification

### Logging and Monitoring
- [ ] Check Railway deployment logs for errors
- [ ] Monitor for 401/500 errors
- [ ] Verify session creation in logs
- [ ] Check for CORS errors

### Security Verification
- [ ] Credentials NOT visible in logs
- [ ] HTTPS enabled (Railway provides automatically)
- [ ] Cookies are HTTP-only
- [ ] CORS properly restricted
- [ ] No hardcoded secrets in repository

### Performance Testing
- [ ] Page loads in < 3 seconds
- [ ] Animations run smoothly
- [ ] No console errors
- [ ] Memory usage stable
- [ ] All endpoints respond in < 1 second

### Multi-User Testing
- [ ] Test with multiple Discord accounts
- [ ] Verify session isolation
- [ ] Test concurrent users
- [ ] Verify queue management with multiple users

## Troubleshooting Deployment Issues

### Issue: "Invalid OAuth Redirect URI"
**Solution:**
1. Check exact URL in Railway project URL
2. Verify redirect URI in Discord Portal matches exactly
3. Note: Railway may reassign URL, always update Discord settings

### Issue: "Cannot find module"
**Solution:**
1. Run `npm install` in backend directory
2. Verify package.json has all dependencies
3. Check Railway build logs for npm errors

### Issue: "Session expires immediately"
**Solution:**
1. Verify SESSION_SECRET is set (not empty)
2. Check cookie secure flag for production
3. Verify NODE_ENV=production

### Issue: "Blank page after login"
**Solution:**
1. Check browser console for JavaScript errors
2. Verify assets are loading (network tab)
3. Check backend logs for API errors
4. Clear browser cache and cookies

### Issue: "API endpoints return 401"
**Solution:**
1. Session may have expired
2. Check session middleware is active
3. Verify authentication header if used
4. Clear cookies and re-login

### Issue: "500 Internal Server Error"
**Solution:**
1. Check Railway logs for error message
2. Verify all environment variables are set
3. Check Discord credentials are valid
4. Verify database connection (if applicable)

## Maintenance and Updates

### Regular Checks
- [ ] Monitor Railway logs weekly
- [ ] Check for security updates to dependencies
- [ ] Verify bot token still valid
- [ ] Monitor error rates

### Scaling for Production
- [ ] Add rate limiting middleware
- [ ] Implement request logging
- [ ] Add database for persistence
- [ ] Implement caching strategy
- [ ] Add monitoring/alerting
- [ ] Implement auto-scaling rules

### Backup and Recovery
- [ ] Keep backup of environment variables
- [ ] Document Discord app settings
- [ ] Test recovery process
- [ ] Maintain git history

## Useful Railway Commands (CLI)

```bash
# Login to Railway
railway login

# Link to project
railway link [PROJECT_ID]

# View logs
railway logs

# View environment variables
railway env

# Redeploy
railway deploy

# Stop service
railway stop

# View project status
railway status
```

## Contact and Support

### Discord Support
- [Discord Developer Support](https://discord.com/developers/docs)
- [Discord.js Documentation](https://discord.js.org)

### Railway Support
- [Railway Documentation](https://docs.railway.app)
- [Railway Discord Community](https://discord.gg/railway)

### Application Support
- Check `DEPLOYMENT.md` for detailed guides
- Check `QUICKSTART.md` for quick reference
- Review `README.md` for feature documentation

## Final Checklist Before Going Live

- [ ] All environment variables configured
- [ ] Discord OAuth settings updated
- [ ] Local testing completed successfully
- [ ] Deployment completed on Railway
- [ ] Live URL tested and working
- [ ] HTTPS enabled (automatic with Railway)
- [ ] Error monitoring configured
- [ ] Backup procedures documented
- [ ] Team members notified of deployment
- [ ] Status page updated with new URL

---

## Emergency Procedures

### If Application Goes Down
1. Check Railway logs immediately
2. Verify environment variables still set
3. Check Discord API status
4. Restart deployment from Railway dashboard
5. If issue persists, rollback to previous version

### If Security Compromised
1. Regenerate Discord bot token
2. Update SESSION_SECRET
3. Clear all active sessions
4. Review access logs
5. Redeploy with new credentials

### If Database Corruption
1. Check backups
2. Restore from last known good state
3. Review logs for cause
4. Implement additional validation

---

**INFERNO Dashboard is now production-ready on Railway.com!**

Last Updated: 2024
Version: 1.0.0
