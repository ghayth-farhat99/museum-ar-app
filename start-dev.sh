#!/bin/bash

# MuseumAR Development Startup Script
# Starts both backend and frontend servers

echo "🏛️  MuseumAR Development Environment"
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

echo -e "${BLUE}Starting Backend Server...${NC}"
cd backend
npm install --silent
npm run dev &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend starting on http://localhost:3000${NC}"

sleep 2

echo -e "${BLUE}Starting Frontend Server...${NC}"
cd ../frontend
npm install --silent
npm start &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend starting on http://localhost:4200${NC}"

echo ""
echo "=================================="
echo -e "${GREEN}🚀 MuseumAR is starting!${NC}"
echo ""
echo "  📡 API:      http://localhost:3000/api"
echo "  🌐 Frontend: http://localhost:4200"
echo "  🔧 Admin:    http://localhost:4200/admin"
echo ""
echo "Press Ctrl+C to stop all servers"
echo "=================================="

# Handle shutdown
trap "echo ''; echo 'Shutting down...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" SIGINT SIGTERM

# Wait for processes
wait
