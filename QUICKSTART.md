# ORBIT Scout - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Option 1: Local Development (Recommended)

**Prerequisites**: Node.js 18+ installed

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/ORBIT.git
cd ORBIT

# 2. Start Backend
cd backend
npm install
npm run dev
# Backend running at http://localhost:5000

# 3. Start Frontend (new terminal)
cd ../frontend
npm install
npm run dev
# Frontend running at http://localhost:3000
```

**Done!** Open http://localhost:3000 in your browser 🎉

---

### Option 2: Deploy to Cloud (2 minutes)

#### Frontend on Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

#### Backend on Render
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Add environment variable: `CLAUDE_API_KEY`
5. Deploy

---

## 🎮 First Steps

### 1. Explore the Globe
- Watch Earth rotate
- See debris markers in real-time
- Different colors = different risk levels

### 2. Click on Debris
- Click any red/orange marker
- View detailed information
- See altitude, velocity, mass, and risk level
- Close with × button

### 3. Check Statistics
- View debris count by risk level
- See distribution across orbit types (LEO/MEO/GEO)
- Monitor average orbital velocity

### 4. Get AI Insights
- Switch to "Insights" tab
- Claude AI analyzes debris population
- Get expert understanding of space debris

---

## 📝 Add Your API Key

To enable Claude AI features:

**Backend**:
```bash
cd backend
echo "CLAUDE_API_KEY=sk-ant-your-key-here" >> .env
```

Get a free key at [console.anthropic.com](https://console.anthropic.com)

---

## 📚 Project Files Overview

```
ORBIT/
├── backend/src/
│   ├── server.js              # Main API server
│   ├── services/
│   │   ├── debrisService.js   # Debris data logic
│   │   └── claudeService.js   # AI integration
│   └── routes/debrisRoutes.js # API endpoints
│
├── frontend/src/
│   ├── App.jsx                # Main component
│   ├── components/
│   │   ├── EarthVisualization.jsx   # 3D globe
│   │   ├── DebrisStats.jsx          # Statistics
│   │   └── AIAnalysis.jsx           # AI insights
│   └── services/api.js        # API client
│
└── README.md                  # Full documentation
```

---

## 🔧 Common Commands

```bash
# Development
npm run dev       # Start dev server with hot reload

# Building
npm run build     # Build for production

# Testing
npm test          # Run tests

# Deployment
npm run deploy    # Deploy to Vercel/Render
```

---

## ❓ Troubleshooting

### Port Already in Use
```bash
# Backend on different port
PORT=5001 npm run dev

# Frontend on different port (edit vite.config.js)
```

### API Connection Error
- Check backend is running: http://localhost:5000/api/health
- Verify environment variables
- Check browser console for errors

### Claude AI Not Working
- Verify `CLAUDE_API_KEY` is set
- Check API key is valid at [console.anthropic.com](https://console.anthropic.com)
- View server logs for error details

### Three.js Rendering Issues
- Update GPU drivers
- Try different browser (Chrome, Firefox)
- Check browser console for WebGL errors

---

## 📖 Learn More

- [Full README](./README.md) - Complete documentation
- [API Documentation](./README.md#-api-documentation) - All endpoints
- [Deployment Guide](./DEPLOYMENT.md) - Detailed deployment steps
- [Contributing Guide](./CONTRIBUTING.md) - How to contribute
- [AI Disclosure](./AI_TOOLS_DISCLOSURE.md) - AI tools used

---

## 🎓 What to Try Next

1. **Click different debris** - View various objects
2. **Check risk levels** - See color coding
3. **Run AI Analysis** - Get expert insights
4. **View Statistics** - Understand debris distribution
5. **Check Insights tab** - Learn about space debris

---

## 🚀 Next Steps

- Deploy to cloud platforms
- Add your own features
- Contribute improvements
- Share with others!

---

**Happy exploring! 🛰️✨**

For help: Open an issue on [GitHub](https://github.com/yourusername/ORBIT)
