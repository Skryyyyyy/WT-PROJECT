# GitFlowHub Backend

This is the backend server for GitFlowHub - a Git workflow automation platform.

## Structure

```
backend/
├── middleware/        # Authentication middleware
├── models/           # MongoDB models (User, Workflow, Repository, etc.)
├── routes/           # API routes
│   ├── auth.js
│   ├── workflows.js
│   ├── repositories.js
│   ├── integrations.js
│   ├── executions.js
│   ├── logs.js
│   ├── webhooks.js
│   └── settings.js
├── services/         # Business logic services
│   ├── giteaService.js
│   ├── workflowExecutor.js
│   ├── automationService.js
│   └── integrationService.js
├── server.js         # Express server entry point
├── package.json
└── .env             # Environment variables
```

## Installation

```bash
cd backend
npm install
```

## Environment Variables

Create a `.env` file with:

```
MONGODB_URI=mongodb://localhost:27017/gitflowhub
JWT_SECRET=your_jwt_secret
GITEA_URL=http://localhost:3000
GITEA_TOKEN=your_gitea_token
PORT=5000
```

## Running

```bash
# Development mode
npm start

# Or from project root
npm run start:backend
```

## API Endpoints

- `/api/auth/*` - Authentication
- `/api/workflows/*` - Workflow management
- `/api/repositories/*` - Repository operations
- `/api/integrations/*` - Third-party integrations
- `/api/executions/*` - Workflow execution history
- `/api/logs/*` - System logs
- `/api/webhooks/*` - Webhook handlers
- `/api/settings/*` - User settings

Server runs on: **http://localhost:5000**
