# 📚 API Documentation - FlowBuilder

## Base URL

```
http://localhost:3000/api
```

## Authentication

All protected routes require JWT token in header:

```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Routes

### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123"
}

Response: 201
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}

Response: 200
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

---

## 🔄 Workflow Routes

### Get All Workflows

```http
GET /api/workflows
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "CI/CD Pipeline",
    "description": "Automated deployment workflow",
    "nodes": [...],
    "edges": [...],
    "enabled": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### Get Workflow by ID

```http
GET /api/workflows/:id
Authorization: Bearer <token>

Response: 200
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "CI/CD Pipeline",
  "nodes": [
    {
      "id": "webhook-1",
      "type": "custom",
      "position": { "x": 300, "y": 150 },
      "data": {
        "label": "Webhook",
        "sublabel": "Trigger on HTTP request",
        "type": "webhook",
        "color": "#FFB74D"
      }
    }
  ],
  "edges": [...]
}
```

### Create Workflow

```http
POST /api/workflows
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Workflow",
  "description": "My automation workflow",
  "nodes": [],
  "edges": []
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "New Workflow",
  "enabled": true
}
```

### Update Workflow

```http
PUT /api/workflows/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Workflow",
  "nodes": [...],
  "edges": [...]
}

Response: 200
{
  "message": "Workflow updated successfully"
}
```

### Delete Workflow

```http
DELETE /api/workflows/:id
Authorization: Bearer <token>

Response: 200
{
  "message": "Workflow deleted successfully"
}
```

---

## 📊 Logs Routes

### Get All Logs

```http
GET /api/logs
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "message": "Workflow executed successfully",
    "level": "success",
    "repository": "project-alpha",
    "workflow": "CI/CD Pipeline",
    "timestamp": "2024-01-15T10:35:00.000Z"
  }
]
```

### Create Log

```http
POST /api/logs
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "Deployment completed",
  "level": "info",
  "repository": "project-beta",
  "workflow": "Deploy to Production"
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439014",
  "message": "Deployment completed"
}
```

---

## 📦 Repository Routes

### Get All Repositories

```http
GET /api/repositories
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "name": "project-alpha",
    "owner": "john_doe",
    "url": "https://github.com/user/project-alpha",
    "active": true,
    "webhooks": 2
  }
]
```

### Create Repository

```http
POST /api/repositories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "new-project",
  "url": "https://github.com/user/new-project"
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439016",
  "name": "new-project"
}
```

---

## ⚙️ Settings Routes

### Get User Settings

```http
GET /api/settings
Authorization: Bearer <token>

Response: 200
{
  "notifications": {
    "email": true,
    "slack": false,
    "discord": true
  },
  "theme": "dark"
}
```

### Update Settings

```http
PUT /api/settings
Authorization: Bearer <token>
Content-Type: application/json

{
  "notifications": {
    "email": false,
    "slack": true
  }
}

Response: 200
{
  "message": "Settings updated successfully"
}
```

---

## 🔗 Integrations Routes

### Get All Integrations

```http
GET /api/integrations
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439017",
    "type": "discord",
    "name": "Main Discord Server",
    "webhookUrl": "https://discord.com/api/webhooks/...",
    "active": true
  }
]
```

### Create Integration

```http
POST /api/integrations
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "slack",
  "name": "Team Slack",
  "webhookUrl": "https://hooks.slack.com/services/..."
}

Response: 201
{
  "_id": "507f1f77bcf86cd799439018",
  "type": "slack",
  "name": "Team Slack"
}
```

### Test Integration

```http
POST /api/integrations/:id/test
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "message": "Test message sent successfully"
}
```

---

## 🔔 Webhook Routes

### Trigger Webhook

```http
POST /api/webhooks/:workflowId
Content-Type: application/json

{
  "event": "push",
  "repository": "project-alpha",
  "branch": "main",
  "commit": "abc123..."
}

Response: 200
{
  "message": "Workflow triggered",
  "executionId": "507f1f77bcf86cd799439019"
}
```

---

## 🚀 Execution Routes

### Get Workflow Executions

```http
GET /api/executions?workflowId=507f1f77bcf86cd799439011
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "507f1f77bcf86cd799439019",
    "workflowId": "507f1f77bcf86cd799439011",
    "status": "success",
    "startedAt": "2024-01-15T10:35:00.000Z",
    "completedAt": "2024-01-15T10:35:05.000Z",
    "logs": [...]
  }
]
```

---

## 📈 Health Check

### Check API Status

```http
GET /api/health

Response: 200
{
  "status": "ok",
  "message": "API is running"
}
```

---

## Error Responses

All endpoints may return the following error codes:

### 400 Bad Request

```json
{
  "error": "Invalid input data"
}
```

### 401 Unauthorized

```json
{
  "error": "Authentication required"
}
```

### 403 Forbidden

```json
{
  "error": "Access denied"
}
```

### 404 Not Found

```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Something went wrong!"
}
```

---

## Rate Limiting

API endpoints are rate-limited to:

- **100 requests per minute** per IP address
- **1000 requests per hour** per authenticated user

Exceeding these limits will return:

```http
429 Too Many Requests
{
  "error": "Rate limit exceeded"
}
```

---

## WebSocket Events (Future)

### Connect to Real-time Updates

```javascript
const socket = io("http://localhost:3000");

socket.on("workflow:execution", (data) => {
  console.log("Workflow executed:", data);
});

socket.on("log:new", (log) => {
  console.log("New log:", log);
});
```

---

## Node Types

Available workflow node types:

| Type        | Category  | Description          |
| ----------- | --------- | -------------------- |
| `webhook`   | TRIGGERS  | HTTP webhook trigger |
| `schedule`  | TRIGGERS  | Cron-based schedule  |
| `gitpush`   | TRIGGERS  | Git push event       |
| `discord`   | MESSAGING | Send Discord message |
| `slack`     | MESSAGING | Post to Slack        |
| `email`     | MESSAGING | Send email           |
| `condition` | LOGIC     | IF/ELSE branching    |
| `code`      | LOGIC     | Execute custom code  |
| `delay`     | UTILITIES | Wait duration        |
| `log`       | UTILITIES | Write to logs        |

---

## Cron Expression Format

For schedule nodes, use standard cron format:

```
* * * * *
│ │ │ │ │
│ │ │ │ └── Day of week (0-6)
│ │ │ └──── Month (1-12)
│ │ └────── Day of month (1-31)
│ └──────── Hour (0-23)
└────────── Minute (0-59)
```

Examples:

- `0 * * * *` - Every hour
- `0 0 * * *` - Every day at midnight
- `*/15 * * * *` - Every 15 minutes
- `0 9 * * 1-5` - Every weekday at 9 AM

---

## Support & Documentation

- GitHub: https://github.com/your-repo/flowbuilder
- Issues: https://github.com/your-repo/flowbuilder/issues
- Docs: https://flowbuilder-docs.example.com
