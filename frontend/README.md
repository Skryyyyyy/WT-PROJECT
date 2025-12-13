# GitFlowHub Frontend

This is the React frontend for GitFlowHub - a Git workflow automation platform.

## Structure

```
frontend/
├── public/          # Static files
├── src/
│   ├── components/  # Reusable React components
│   │   ├── Navbar.js
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── StatCard.jsx
│   │   ├── RepoCard.jsx
│   │   ├── PrivateRoute.js
│   │   └── CustomNode.js
│   ├── pages/       # Page components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Repositories.js
│   │   ├── RepositoryDetail.js
│   │   ├── Workflows.js
│   │   ├── WorkflowBuilder.js
│   │   ├── Commits.js
│   │   ├── GitPush.js
│   │   ├── History.js
│   │   ├── Logs.js
│   │   ├── Settings.js
│   │   ├── Admin.js
│   │   ├── Documentation.js
│   │   └── Integrations.js
│   ├── context/     # State management
│   │   ├── userStore.js
│   │   ├── repoStore.js
│   │   └── workflowStore.js
│   ├── services/    # API service layer
│   │   └── api.js
│   ├── App.js       # Main app component
│   ├── App.css
│   ├── index.js     # Entry point
│   └── index.css
├── package.json
└── .env            # Environment variables
```

## Installation

```bash
cd frontend
npm install
```

## Environment Variables

Create a `.env` file with:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Running

```bash
# Development mode
npm start

# Build for production
npm run build
```

## Features

- 🔐 Authentication (Login/Register)
- 📊 Dashboard with statistics
- 📦 Repository management
- ⚡ Workflow builder with visual editor
- 📝 Commit history viewer
- 🔄 Git push instructions
- 📜 Execution logs
- ⚙️ Settings & integrations
- 👥 Admin panel
- 📚 Documentation

Frontend runs on: **http://localhost:3001**
