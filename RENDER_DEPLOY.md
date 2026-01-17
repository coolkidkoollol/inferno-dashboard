cd "c:\Users\BeAco\Downloads\EZ music\inferno-dashboard"

# Replace YOUR_USERNAME and REPO_NAME
git remote add origin https://github.com/YOUR_USERNAME/inferno-dashboard.git
git branch -M main
git push -u origin main# Deploy INFERNO to Render.com from PowerShell

## Step 1: Push to GitHub

```powershell
cd "C:\Users\BeAco\Downloads\EZ music\inferno-dashboard"

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "INFERNO Discord Music Bot Dashboard"

# Add GitHub remote (REPLACE with your GitHub username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/inferno-dashboard.git

# Push to main branch
git branch -M main
git push -u origin main
```

## Step 2: Create Render.com Account

1. Go to [Render.com](https://render.com)
2. Click "Sign up"
3. Sign up with GitHub (easier)
4. Authorize Render to access your GitHub

## Step 3: Deploy to Render

1. On Render dashboard, click **"New +"** button
2. Select **"Web Service"**
3. Select **"Connect a repository"**
4. Find and select **"inferno-dashboard"** repo
5. Click **"Connect"**

## Step 4: Configure Service

Fill in these settings:

| Field | Value |
|-------|-------|
| **Name** | inferno-dashboard |
| **Environment** | Node |
| **Region** | Oregon (closest to US) |
| **Branch** | main |
| **Build Command** | `cd backend && npm install && cd ..` |
| **Start Command** | `npm start` |
| **Plan** | Free |

## Step 5: Add Environment Variables

Click **"Advanced"** and add these variables:

```
NODE_ENV = production
PORT = 3001
DISCORD_CLIENT_ID = 1460795502881931460
DISCORD_CLIENT_SECRET = 4scTJlFuU4SdWzuXRIUsgcpjUtJ_PrMX
DISCORD_BOT_TOKEN = YOUR_BOT_TOKEN_HERE
SESSION_SECRET = (generate random 32+ character string)
DISCORD_REDIRECT_URI = https://nightez.xyz/callback
```

**Note:** After Render deploys, it will show your actual domain. Update `DISCORD_REDIRECT_URI` with the correct URL.

## Step 6: Click Deploy

Click the **"Create Web Service"** button and wait for deployment!

## Step 7: Update Discord OAuth

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Select your application
3. Go to **OAuth2 > General**
4. In **Authorized Redirect URIs**, add: `https://[YOUR-RENDER-DOMAIN].onrender.com/callback`
5. Click **Save Changes**

Replace `[YOUR-RENDER-DOMAIN]` with the actual domain Render assigns (shown in Render dashboard)

## Step 8: Test Your Dashboard

1. Open your Render domain URL in browser
2. Click "Login with Discord"
3. Authorize the application
4. You should see the dashboard!

## Troubleshooting

### Build Fails
- Check Render logs
- Verify `backend/package.json` exists
- Ensure all dependencies listed

### 401 Unauthorized
- Clear browser cookies
- Verify SESSION_SECRET is set
- Re-login

### Discord OAuth Error
- Double-check redirect URI matches exactly
- Verify credentials in environment variables
- Check Discord app permissions

### Blank Page
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed requests
- Verify backend is running

## View Logs

On Render dashboard:
1. Click your service
2. Go to **"Logs"** tab
3. See real-time deployment logs

## Update and Redeploy

Just push to GitHub:
```powershell
git add .
git commit -m "Update: [description]"
git push origin main
```

Render will automatically redeploy!

## Free Plan Limits

✅ Included:
- 750 hours/month
- Unlimited deployments
- Auto-redeploy on push
- SSL/HTTPS included

❌ Not included:
- May spin down after 15 min inactivity
- Limited bandwidth

**Tip:** For production, upgrade to Starter Plan ($7/month) for always-on service

---

**Your INFERNO Dashboard is now live on Render! 🔥**
