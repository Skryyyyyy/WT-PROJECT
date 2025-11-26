# 🗄️ MongoDB Compass Guide

Complete guide for using MongoDB Compass with the GitFlow Automator project.

---

## 📌 Table of Contents

- [What is MongoDB Compass?](#what-is-mongodb-compass)
- [Installation](#installation)
- [Connecting to Database](#connecting-to-database)
- [Understanding Collections](#understanding-collections)
- [Common Operations](#common-operations)
- [Query Examples](#query-examples)
- [Monitoring & Debugging](#monitoring--debugging)
- [Tips & Best Practices](#tips--best-practices)

---

## 🎯 What is MongoDB Compass?

**MongoDB Compass** is the official graphical user interface (GUI) for MongoDB. It allows you to:

- Visualize and explore your database collections
- Run queries without writing code
- Monitor performance and optimize indexes
- Import/export data
- Debug application database issues

---

## 📥 Installation

### Included with MongoDB Community Edition:

When you install MongoDB Community Edition, Compass is automatically included if you check the option during installation.

### Manual Installation:

If you need to install Compass separately:

**Windows:**

1. Visit [MongoDB Compass Download](https://www.mongodb.com/try/download/compass)
2. Download the Windows installer
3. Run the `.exe` file
4. Follow the installation wizard

**macOS:**

```bash
brew install --cask mongodb-compass
```

**Linux:**

```bash
wget https://downloads.mongodb.com/compass/mongodb-compass_1.42.0_amd64.deb
sudo dpkg -i mongodb-compass_1.42.0_amd64.deb
```

---

## 🔌 Connecting to Database

### Step 1: Launch Compass

- **Windows:** Search "MongoDB Compass" in Start Menu
- **macOS:** Open from Applications folder
- **Linux:** Run `mongodb-compass` from terminal

### Step 2: Create Connection

#### For Local MongoDB (GitFlow Automator):

```
Connection String: mongodb://localhost:27017
```

**Connection Details:**

- **Host:** `localhost`
- **Port:** `27017`
- **Authentication:** None (for local development)
- **Database:** `gitflow_automator` (created automatically)

#### Save Connection:

1. Click **"Save & Connect"**
2. Give it a name: `GitFlow Automator Local`
3. Click **Connect**

---

## 📊 Understanding Collections

After connecting, you'll see the `gitflow_automator` database with four collections:

### 1. **users** Collection

Stores user account information.

**Schema:**

```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "john_doe",
  "email": "john@example.com",
  "password": "$2a$10$...",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### 2. **workflows** Collection

Stores workflow definitions with nodes and connections.

**Schema:**

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  user: ObjectId (ref: User),
  nodes: Array,
  connections: Array,
  webhookUrl: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**

```json
{
  "_id": "507f191e810c19729de860ea",
  "name": "Deploy to Production",
  "description": "Automated deployment workflow",
  "user": "507f1f77bcf86cd799439011",
  "nodes": [
    {
      "id": "node1",
      "type": "githubTrigger",
      "config": { "events": ["push"], "branch": "main" }
    },
    {
      "id": "node2",
      "type": "runTests",
      "config": { "command": "npm test" }
    }
  ],
  "connections": [{ "from": "node1", "to": "node2" }],
  "webhookUrl": "https://yourdomain.com/webhook/abc123",
  "isActive": true,
  "createdAt": "2024-01-15T11:00:00.000Z"
}
```

### 3. **workflowruns** Collection

Stores execution history of workflows.

**Schema:**

```javascript
{
  _id: ObjectId,
  workflow: ObjectId (ref: Workflow),
  user: ObjectId (ref: User),
  status: String, // 'running', 'completed', 'failed'
  startTime: Date,
  endTime: Date,
  trigger: String,
  logs: Array,
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "workflow": "507f191e810c19729de860ea",
  "user": "507f1f77bcf86cd799439011",
  "status": "completed",
  "startTime": "2024-01-15T14:00:00.000Z",
  "endTime": "2024-01-15T14:05:30.000Z",
  "trigger": "github_webhook",
  "logs": [
    {
      "nodeId": "node1",
      "message": "Workflow triggered by push event",
      "timestamp": "2024-01-15T14:00:00.000Z",
      "status": "success"
    }
  ],
  "createdAt": "2024-01-15T14:00:00.000Z"
}
```

### 4. **logs** Collection

Stores detailed log entries for each execution.

**Schema:**

```javascript
{
  _id: ObjectId,
  execution: ObjectId (ref: WorkflowRun),
  workflow: ObjectId (ref: Workflow),
  user: ObjectId (ref: User),
  nodeId: String,
  message: String,
  level: String, // 'info', 'warning', 'error'
  timestamp: Date,
  data: Mixed
}
```

---

## 🔍 Common Operations

### Viewing Documents:

1. Select a collection from the left sidebar
2. Documents appear in the center panel
3. Use pagination controls at the bottom

### Filtering Documents:

Click **"Filter"** and enter a query:

```javascript
// Find user by email
{ "email": "john@example.com" }

// Find active workflows
{ "isActive": true }

// Find completed workflow runs
{ "status": "completed" }

// Find recent executions (last 24 hours)
{
  "createdAt": {
    $gte: ISODate("2024-01-15T00:00:00.000Z")
  }
}
```

### Editing Documents:

1. Click on a document to open it
2. Click the **"Edit"** button (pencil icon)
3. Modify fields
4. Click **"Update"**

⚠️ **Warning:** Be careful when editing `_id`, `password`, or reference fields!

### Deleting Documents:

1. Hover over a document
2. Click the **trash icon**
3. Confirm deletion

---

## 📝 Query Examples

### Find User by Username:

```javascript
{ "username": "admin" }
```

### Find All Workflows for a User:

```javascript
{ "user": ObjectId("507f1f77bcf86cd799439011") }
```

### Find Failed Workflow Runs:

```javascript
{ "status": "failed" }
```

### Find Workflows Using GitHub Trigger:

```javascript
{
  "nodes": {
    $elemMatch: { "type": "githubTrigger" }
  }
}
```

### Find Recent Logs with Errors:

```javascript
{
  "level": "error",
  "timestamp": {
    $gte: ISODate("2024-01-15T00:00:00.000Z")
  }
}
```

### Count Workflow Executions by Status:

Use the **Aggregations** tab:

```javascript
[
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 },
    },
  },
];
```

---

## 🔧 Monitoring & Debugging

### Performance Insights:

1. Click **"Performance"** tab in Compass
2. View slow queries
3. Check index usage

### Schema Analysis:

1. Select a collection
2. Click **"Schema"** tab
3. View field types and distributions
4. Useful for understanding data patterns

### Validation:

1. Select a collection
2. Click **"Validation"** tab
3. Add JSON Schema validation rules

Example validation for `users`:

```json
{
  "$jsonSchema": {
    "bsonType": "object",
    "required": ["username", "email", "password"],
    "properties": {
      "username": {
        "bsonType": "string",
        "minLength": 3
      },
      "email": {
        "bsonType": "string",
        "pattern": "^.+@.+$"
      }
    }
  }
}
```

---

## 💡 Tips & Best Practices

### 1. **Use Bookmarks:**

- Save frequently used queries
- Click the **bookmark icon** after entering a filter
- Access from the left sidebar

### 2. **Export Data:**

- Select a collection
- Click **"Export Collection"**
- Choose format: JSON or CSV
- Useful for backups or analysis

### 3. **Import Data:**

- Click **"Add Data"** → **"Import File"**
- Select JSON or CSV file
- Map fields correctly
- Useful for testing with sample data

### 4. **Create Indexes:**

- Click **"Indexes"** tab
- Click **"Create Index"**
- Example: Index on `username` for faster lookups

```javascript
{ "username": 1 }
```

### 5. **Monitor Real-Time Changes:**

- Keep Compass open while running the application
- Click **refresh icon** to see new data
- Watch workflow executions happen live

### 6. **Use Explain Plan:**

- Click **"Explain"** after entering a query
- See how MongoDB executes the query
- Optimize slow queries

### 7. **Connection Best Practices:**

- Save connection strings for quick access
- Use descriptive names: "GitFlow Local", "GitFlow Production"
- Enable SSL for remote connections

---

## 🐛 Common Issues & Solutions

### Issue: Can't Connect to Database

**Solution:**

```powershell
# Check if MongoDB service is running
Get-Service -Name MongoDB

# Start MongoDB if stopped
net start MongoDB

# Verify port 27017 is listening
netstat -an | findstr 27017
```

### Issue: Database Not Showing

**Solution:**

- The database is created when the first document is inserted
- Register a user in the application
- Refresh Compass (click refresh icon)

### Issue: Empty Collections

**Solution:**

- Collections appear after you create workflows or register users
- Test the application first
- Then refresh Compass

### Issue: Authentication Error

**Solution:**

- Local development doesn't require authentication
- Use: `mongodb://localhost:27017`
- Do NOT add username/password for local setup

---

## 🎓 Advanced Features

### Aggregation Pipeline Builder:

1. Click **"Aggregations"** tab
2. Build complex queries visually
3. Example: Get workflow execution counts

```javascript
[
  {
    $group: {
      _id: "$workflow",
      totalRuns: { $sum: 1 },
      successCount: {
        $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
      },
    },
  },
];
```

### Geospatial Queries:

Not applicable for this project, but useful for location-based apps.

### Change Streams:

Monitor real-time changes to collections (requires MongoDB replica set).

---

## 📚 Additional Resources

- [MongoDB Compass Documentation](https://www.mongodb.com/docs/compass/)
- [MongoDB Query Language](https://www.mongodb.com/docs/manual/tutorial/query-documents/)
- [Aggregation Pipeline](https://www.mongodb.com/docs/manual/aggregation/)
- [MongoDB University](https://university.mongodb.com/) - Free courses

---

## ✅ Quick Reference

### Essential Queries:

```javascript
// Find all active workflows
{ "isActive": true }

// Find user by email
{ "email": "user@example.com" }

// Find failed executions
{ "status": "failed" }

// Find executions in last hour
{
  "startTime": {
    $gte: new Date(Date.now() - 3600000)
  }
}

// Count documents in collection
db.collection.countDocuments({})
```

### Keyboard Shortcuts:

- `Ctrl + K` - Filter bar
- `Ctrl + R` - Refresh collection
- `Ctrl + S` - Save document
- `Ctrl + F` - Find in document

---

**Happy Database Exploring! 🚀**

For issues specific to the GitFlow Automator project, refer to `INSTALLATION.md` or `README.md`.
