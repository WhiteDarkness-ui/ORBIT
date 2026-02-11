# ORBIT Scout - Real-Time Space Debris Detection & Visualization

## Project Overview

ORBIT Scout is an innovative web application that brings space debris monitoring to life through real-time detection, AI-powered analysis, and immersive 3D visualization. Using advanced satellite data integration and Claude AI insights, users can explore and understand the challenges of orbital debris in real-time.

### Problem Statement
Space debris poses an increasing threat to active satellites and spacecraft. With over 34,000 tracked debris objects orbiting Earth, understanding their distribution, trajectories, and collision risks is crucial for space sustainability.

### Solution
ORBIT Scout provides:
- **Real-time 3D visualization** of Earth and space debris using Three.js
- **AI-powered analysis** using Claude to assess collision risks and provide insights
- **Interactive debris tracking** with detailed object information
- **Risk assessment dashboard** highlighting dangerous debris concentrations
- **Historical trend analysis** to track debris population changes

## Tech Stack

- **Frontend**: React + Three.js + TypeScript
- **Backend**: Node.js + Express.js
- **AI Integration**: Claude API (Anthropic)
- **Deployment**: Vercel (Frontend) & Render (Backend)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/ORBIT.git
cd ORBIT
```

2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Add your Claude API key and other configs
npm run dev
```

3. Frontend setup
```bash
cd frontend
npm install
npm start
```

### Environment Variables

**Backend (.env)**
```
CLAUDE_API_KEY=your_claude_api_key
PORT=5000
NODE_ENV=development
```

## Features

### Current (MVP)
- Interactive 3D Earth visualization
- Real-time debris marker display
- Debris details on-click
- Risk level indicators
- API endpoints for debris data

### Planned
- Historical debris tracking
- Collision prediction model
- Real-time alerts
- Multi-satellite data feeds
- Advanced filtering options

## Project Structure

```
ORBIT/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── .env.example
└── README.md
```

## AI Tools Used

### Claude AI Integration
- **Purpose**: Space debris analysis and risk assessment
- **Usage**: Processing debris trajectories, calculating collision probabilities, generating insights
- **Implementation**: API calls to Anthropic Claude for intelligent analysis

### Development Tools
- **GitHub Copilot**: Code generation and acceleration
- **AI-assisted architecture**: Initial project structure and design

## Deployment

### Frontend (Vercel)
1. Connect GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with `vercel deploy`

### Backend (Render)
1. Connect GitHub repo to Render
2. Set environment variables
3. Deploy with `git push`

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit pull request

## Team

- Developer: [Your Name]

## License

MIT License - See LICENSE file for details

## Acknowledgments

- NASA Space Debris Tracking Data
- ESA Orbital Debris Office
- Anthropic Claude API
- Three.js Community
