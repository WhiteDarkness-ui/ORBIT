#!/bin/bash

# ORBIT Scout - Local Setup Script

echo "🛰️  ORBIT Scout - Local Setup"
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Create .env files if they don't exist
echo ""
echo "📝 Setting up environment variables..."

if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env"
    echo "   ⚠️  Add your CLAUDE_API_KEY to backend/.env"
fi

if [ ! -f "frontend/.env" ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ Created frontend/.env"
fi

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi
cd ..

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "======================================"
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the project:"
echo ""
echo "   Terminal 1 - Backend:"
echo "   $ cd backend"
echo "   $ npm run dev"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   $ cd frontend"
echo "   $ npm run dev"
echo ""
echo "   Then open: http://localhost:3000"
echo ""
echo "======================================"
