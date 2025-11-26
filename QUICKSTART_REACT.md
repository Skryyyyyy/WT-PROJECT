# Quick Start Guide for GitFlow Automator React Version

## 🚀 Quick Setup

### 1. First Time Setup

```powershell
# Make sure you're in the project directory
cd "c:\WEB TECHNOLOGY\WT-LAB\project"

# Install backend dependencies (if not already done)
npm install

# Install frontend dependencies (if not already done)
cd client
npm install
cd ..
```

### 2. Start Development Servers

**Option A: Using the PowerShell Script (Easiest)**

```powershell
.\start-dev.ps1
```

This will open two terminal windows - one for backend and one for frontend.

**Option B: Manual Start (Two Terminals)**

Terminal 1 (Backend):

```powershell
npm start
```

Terminal 2 (Frontend):

```powershell
cd client
npm start
```

### 3. Access the Application

- **Frontend (React):** http://localhost:3001
- **Backend (API):** http://localhost:3000

## 📋 What's Changed?

✅ **Backup Created:** All original files are in `project-backup` folder
✅ **React Setup:** New `client` folder contains the React application
✅ **Modern UI:** GitHub-inspired dark theme with modern components
✅ **API Integration:** Frontend connects to existing Express backend
✅ **Routing:** React Router for navigation between pages
✅ **Authentication:** JWT-based authentication system

## 🏗️ Project Structure

```
project/
├── client/                  # NEW: React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Navbar, PrivateRoute, etc.
│   │   ├── pages/          # All page components
│   │   ├── services/       # API service layer
│   │   ├── App.js          # Main React component
│   │   └── index.js        # React entry point
│   └── package.json
│
├── server.js               # Backend server
├── routes/                 # API routes
├── models/                 # MongoDB models
└── services/               # Backend services
```

## 🎨 Features Implemented

### Pages (Converted to React):

- ✅ Login & Register
- ✅ Dashboard (with stats)
- ✅ Repositories (CRUD operations)
- ✅ Workflows (list & execute)
- ✅ Workflow Builder (placeholder)
- ✅ Commits (placeholder)
- ✅ Git Push (placeholder)
- ✅ Logs (real data)
- ✅ History (placeholder)
- ✅ Settings (placeholder)
- ✅ Admin (placeholder)
- ✅ Documentation (placeholder)

### Components:

- Navigation bar with active state
- Private route protection
- Loading spinners
- Modal dialogs
- Forms with validation
- Cards and layouts

## 🔧 Common Commands

```powershell
# Install dependencies
npm install                    # Backend
cd client; npm install         # Frontend

# Development
npm start                      # Start backend
cd client; npm start          # Start frontend
.\start-dev.ps1               # Start both (Windows)

# Production build
cd client
npm run build                 # Build React app
```

## 🌐 API Endpoints (Backend)

The React app connects to these endpoints:

```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/repositories
POST   /api/repositories
DELETE /api/repositories/:id
GET    /api/workflows
POST   /api/workflows
DELETE /api/workflows/:id
POST   /api/workflows/:id/execute
GET    /api/logs
```

## 🎯 Next Steps

1. **Start the servers** using `.\start-dev.ps1`
2. **Open browser** to http://localhost:3001
3. **Register** a new account
4. **Explore** the new React interface!

## 💡 Tips

- The React app automatically proxies API requests to port 3000
- Changes to React code will auto-reload (hot reload)
- Changes to backend require server restart
- Original HTML files are safely backed up

## 🐛 Troubleshooting

**Port already in use:**

```powershell
# Kill processes on port 3000 or 3001
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

**Dependencies not installed:**

```powershell
# Reinstall
npm install
cd client; npm install
```

**MongoDB not running:**

```powershell
# Make sure MongoDB is running on localhost:27017
```

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Express.js](https://expressjs.com/)

---

**Backup Location:** `c:\WEB TECHNOLOGY\WT-LAB\project-backup`
**Original Files:** Safely preserved ✅
