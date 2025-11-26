# GitFlow Automator - React Version

This project has been migrated to React!

## Project Structure

```
project/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── utils/        # Utility functions
│   └── package.json
├── server.js              # Express backend
├── routes/                # API routes
├── models/                # MongoDB models
└── services/              # Backend services
```

## Setup Instructions

### 1. Install Dependencies

#### Backend (from project root):

```bash
npm install
```

#### Frontend (from client folder):

```bash
cd client
npm install
```

### 2. Configure Environment

Create `.env` file in the root directory:

```
MONGODB_URI=mongodb://localhost:27017/gitflow-automator
JWT_SECRET=your-secret-key
PORT=3000
```

### 3. Start the Application

#### Option 1: Development Mode (Run both separately)

**Terminal 1 - Backend:**

```bash
npm start
```

**Terminal 2 - Frontend:**

```bash
cd client
npm start
```

The backend runs on `http://localhost:3000`
The React app runs on `http://localhost:3001` (proxied to backend)

#### Option 2: Production Build

```bash
cd client
npm run build
```

Then serve the built files from your Express server.

## Features

- ✅ User Authentication (Login/Register)
- ✅ Dashboard with Statistics
- ✅ Repository Management
- ✅ Workflow Management
- ✅ Logs and History
- ✅ Settings and Admin Panel
- ✅ Responsive Design
- ✅ Modern UI with GitHub-inspired theme

## Technology Stack

**Frontend:**

- React 18
- React Router v6
- Axios for API calls
- CSS3 with custom styling

**Backend:**

- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- RESTful API

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/repositories` - Get all repositories
- `POST /api/repositories` - Create repository
- `GET /api/workflows` - Get all workflows
- `POST /api/workflows` - Create workflow
- `GET /api/logs` - Get all logs

## Development Notes

- The React app proxies API requests to the Express server
- Authentication uses JWT tokens stored in localStorage
- Protected routes require valid authentication
- All API calls go through the centralized `api.js` service

## Next Steps

1. Implement advanced workflow builder with visual editor
2. Add real-time updates with WebSockets
3. Integrate with actual Git repositories
4. Add more comprehensive testing
5. Deploy to production

## Backup

Original HTML files are backed up in `project-backup` folder.
