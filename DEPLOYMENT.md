# ORBIT Scout - Deployment Guide

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (free)
- GitHub account with repository

### Steps

1. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up / Log in with GitHub
   - Import the repository

2. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add: `VITE_API_URL` = `https://your-backend-url/api`

3. **Deploy**
   - Vercel automatically deploys on push to main branch
   - Frontend will be available at `https://[your-project].vercel.app`

## Backend Deployment (Render)

### Prerequisites
- Render account (free tier available)
- GitHub account with repository

### Steps

1. **Create New Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Select your GitHub repository

2. **Configure Service**
   - Name: `orbit-scout-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: Free

3. **Add Environment Variables**
   - Go to Environment
   - Add: `CLAUDE_API_KEY` = your Anthropic API key
   - Add: `PORT` = 5000
   - Add: `NODE_ENV` = production

4. **Deploy**
   - Click "Create Web Service"
   - Render will build and deploy automatically
   - Your backend URL: `https://[service-name].onrender.com`

## Alternative: Deploy Both on Render

You can also deploy the frontend as a static site on Render:

1. Click "New +" → "Static Site"
2. Select the repository
3. Build Command: `cd frontend && npm run build`
4. Publish Directory: `frontend/dist`

## Post-Deployment Configuration

### Frontend Environment Variables
Update after backend is deployed:
```
VITE_API_URL=https://[backend-url]/api
```

### Backend CORS
Make sure backend allows frontend origin:
```javascript
app.use(cors({
  origin: 'https://[frontend-url]',
  credentials: true
}));
```

## Monitoring & Logs

**Vercel**: Deployments tab shows build logs
**Render**: Logs tab shows deployment and runtime logs

## Database (Optional Future)

To add persistence:
- PostgreSQL on Render (free tier)
- MongoDB Atlas (free tier)
- Configure connection strings in environment variables
