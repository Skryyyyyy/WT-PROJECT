# Appendix-1: Code – Technical Details

## 1. Project Architecture

### 1.1 Technology Stack

- **Frontend**: React 18.2.0, React Router 6.x, ReactFlow 11.x, Axios
- **Backend**: Node.js, Express 4.18.x, MongoDB with Mongoose
- **Git Server**: Gitea 1.21.0 (Self-hosted)
- **Scheduler**: node-cron 3.0.3
- **Authentication**: JWT (JSON Web Tokens)

### 1.2 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Browser                          │
│              http://localhost:3001                          │
└─────────────────┬───────────────────────────────────────────┘
                  │ HTTP/AJAX Requests
                  ▼
┌─────────────────────────────────────────────────────────────┐
│              Express Backend Server                         │
│              http://localhost:5000                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Routes: /auth, /repositories, /workflows, /logs     │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Services: giteaService, workflowExecutor            │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────┬───────────────┬───────────────────────────┘
                  │               │
                  │               │ Gitea API Calls
                  │               ▼
                  │   ┌──────────────────────────────┐
                  │   │   Gitea Server               │
                  │   │   http://localhost:3000      │
                  │   │   (Git Repository Hosting)   │
                  │   └──────────────────────────────┘
                  │
                  │ MongoDB Connection
                  ▼
┌─────────────────────────────────────────────────────────────┐
│              MongoDB Database                               │
│              mongodb://localhost:27017                      │
│  Collections: users, repositories, workflows, logs          │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Backend Code Implementation

### 2.1 Main Server (`server.js`)

**Purpose**: Express server initialization, middleware configuration, route mounting, and scheduler initialization.

**Key Configuration**:

```javascript
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/gitflow_automator";

// CORS Configuration for cross-origin requests
app.use(
  cors({
    origin: [
      "http://localhost:3001",
      "http://localhost:3000",
      "http://127.0.0.1:3001",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
```

**Database Connection**:

```javascript
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✓ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));
```

**Route Mounting**:

```javascript
app.use("/api/auth", require("./routes/auth"));
app.use("/api/repositories", require("./routes/repositories"));
app.use("/api/workflows", require("./routes/workflows"));
app.use("/api/executions", require("./routes/executions"));
app.use("/api/logs", require("./routes/logs"));
app.use("/api/settings", require("./routes/settings"));
app.use("/api/webhooks", require("./routes/webhooks"));
```

**Workflow Scheduler** (using node-cron):

```javascript
const initializeScheduler = async () => {
  try {
    const workflows = await Workflow.find({ isActive: true });
    workflows.forEach((workflow) => {
      if (workflow.schedule) {
        cron.schedule(workflow.schedule, async () => {
          console.log(`Executing scheduled workflow: ${workflow.name}`);
          await workflowExecutor.executeWorkflow(workflow._id);
        });
      }
    });
  } catch (error) {
    console.error("Scheduler initialization error:", error);
  }
};
```

---

### 2.2 Authentication (`routes/auth.js`)

**User Registration**:

```javascript
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    user = new User({
      username,
      email,
      password: hashedPassword,
    });
    await user.save();

    // Generate JWT token
    const payload = { userId: user.id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({ token, user: { id: user.id, username, email } });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
```

**User Login**:

```javascript
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { userId: user.id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user: { id: user.id, username: user.username, email } });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
```

---

### 2.3 Repository Management (`routes/repositories.js`)

**Create Repository** (with Gitea Integration):

```javascript
router.post("/", auth, async (req, res) => {
  try {
    const { name, description, isPrivate, autoInit } = req.body;
    const user = await User.findById(req.user.userId);

    // Create repository in Gitea
    const giteaRepo = await giteaService.createRepository({
      name,
      description,
      private: isPrivate || false,
      auto_init: autoInit !== false,
    });

    // Save to MongoDB
    const repository = new Repository({
      name,
      description,
      url: giteaRepo.clone_url,
      owner: req.user.userId,
      isPrivate: isPrivate || false,
      fullName: `${user.username}/${name}`,
      giteaId: giteaRepo.id,
    });

    await repository.save();
    res.status(201).json(repository);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create repository", error: error.message });
  }
});
```

**Get User Repositories**:

```javascript
router.get("/", auth, async (req, res) => {
  try {
    const repositories = await Repository.find({ owner: req.user.userId })
      .sort({ createdAt: -1 })
      .populate("owner", "username email");
    res.json(repositories);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
```

---

### 2.4 Workflow Management (`routes/workflows.js`)

**Create Workflow**:

```javascript
router.post("/", auth, async (req, res) => {
  try {
    const { name, description, repositoryId, nodes, edges, schedule } =
      req.body;

    const workflow = new Workflow({
      name,
      description,
      repository: repositoryId,
      owner: req.user.userId,
      nodes: nodes || [],
      edges: edges || [],
      schedule,
      isActive: true,
    });

    await workflow.save();
    res.status(201).json(workflow);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create workflow", error: error.message });
  }
});
```

**Execute Workflow**:

```javascript
router.post("/:id/execute", auth, async (req, res) => {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      owner: req.user.userId,
    });

    if (!workflow) {
      return res.status(404).json({ message: "Workflow not found" });
    }

    const execution = await workflowExecutor.executeWorkflow(workflow._id);
    res.json(execution);
  } catch (error) {
    res.status(500).json({ message: "Execution failed", error: error.message });
  }
});
```

---

### 2.5 Gitea Service Integration (`services/giteaService.js`)

**API Configuration**:

```javascript
const axios = require("axios");

const GITEA_URL = process.env.GITEA_URL || "http://localhost:3000";
const GITEA_TOKEN = process.env.GITEA_API_TOKEN;

const giteaAPI = axios.create({
  baseURL: `${GITEA_URL}/api/v1`,
  headers: {
    Authorization: `token ${GITEA_TOKEN}`,
    "Content-Type": "application/json",
  },
});
```

**Create Repository in Gitea**:

```javascript
async createRepository(repoData) {
  try {
    const response = await giteaAPI.post("/user/repos", {
      name: repoData.name,
      description: repoData.description || "",
      private: repoData.private || false,
      auto_init: repoData.auto_init !== false,
      default_branch: "master",
    });
    return response.data;
  } catch (error) {
    throw new Error(`Gitea API error: ${error.response?.data?.message || error.message}`);
  }
}
```

**Get Repository Commits**:

```javascript
async getCommits(owner, repo) {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}/commits`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch commits: ${error.message}`);
  }
}
```

**Get Repository Contents**:

```javascript
async getContents(owner, repo, path = "") {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}/contents/${path}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch contents: ${error.message}`);
  }
}
```

---

### 2.6 Workflow Executor (`services/workflowExecutor.js`)

**Execute Workflow**:

```javascript
async executeWorkflow(workflowId) {
  try {
    const workflow = await Workflow.findById(workflowId)
      .populate("repository")
      .populate("owner");

    const workflowRun = new WorkflowRun({
      workflow: workflowId,
      repository: workflow.repository._id,
      status: "running",
      startedAt: new Date(),
    });
    await workflowRun.save();

    // Execute nodes in topological order
    const executionOrder = this.getExecutionOrder(workflow.nodes, workflow.edges);
    const results = {};

    for (const nodeId of executionOrder) {
      const node = workflow.nodes.find((n) => n.id === nodeId);
      const result = await this.executeNode(node, results, workflow);
      results[nodeId] = result;

      workflowRun.logs.push({
        nodeId,
        nodeName: node.data.label,
        status: result.success ? "success" : "failure",
        message: result.message,
      });
    }

    workflowRun.status = "completed";
    workflowRun.completedAt = new Date();
    await workflowRun.save();

    return workflowRun;
  } catch (error) {
    throw new Error(`Workflow execution failed: ${error.message}`);
  }
}
```

**Execute Individual Node**:

```javascript
async executeNode(node, previousResults, workflow) {
  try {
    const nodeType = node.data.type;

    switch (nodeType) {
      case "trigger":
        return this.executeTrigger(node, workflow);
      case "git_clone":
        return this.executeGitClone(node, workflow);
      case "build":
        return this.executeBuild(node, workflow);
      case "test":
        return this.executeTest(node, workflow);
      case "deploy":
        return this.executeDeploy(node, workflow);
      case "notification":
        return this.executeNotification(node, previousResults);
      default:
        return { success: false, message: `Unknown node type: ${nodeType}` };
    }
  } catch (error) {
    return { success: false, message: error.message };
  }
}
```

---

## 3. Frontend Code Implementation

### 3.1 API Service (`client/src/services/api.js`)

**Axios Configuration**:

```javascript
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

### 3.2 Workflow Builder (`client/src/pages/WorkflowBuilder.jsx`)

**ReactFlow Integration**:

```javascript
import React, { useState, useCallback } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

const WorkflowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => addEdge({ ...params, style: { stroke: "#000" } }, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const addNode = (type) => {
    const newNode = {
      id: `${type}-${Date.now()}`,
      type: "default",
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: type.charAt(0).toUpperCase() + type.slice(1),
        type: type,
        config: {},
      },
      style: {
        background: "#1a1a1a",
        color: "#fff",
        border: "2px solid #333",
        borderRadius: "8px",
        padding: "10px",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div style={{ height: "100vh", display: "flex" }}>
      {/* Node Palette */}
      <div style={{ width: "250px", background: "#1a1a1a", padding: "20px" }}>
        <h3>Node Types</h3>
        <button onClick={() => addNode("trigger")}>Trigger</button>
        <button onClick={() => addNode("git_clone")}>Git Clone</button>
        <button onClick={() => addNode("build")}>Build</button>
        <button onClick={() => addNode("test")}>Test</button>
        <button onClick={() => addNode("deploy")}>Deploy</button>
        <button onClick={() => addNode("notification")}>Notification</button>
      </div>

      {/* ReactFlow Canvas */}
      <div style={{ flex: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          fitView
        >
          <Background color="#333" gap={16} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {/* Configuration Panel */}
      {selectedNode && (
        <div style={{ width: "300px", background: "#1a1a1a", padding: "20px" }}>
          <h3>Configure: {selectedNode.data.label}</h3>
          {/* Node configuration UI */}
        </div>
      )}
    </div>
  );
};

export default WorkflowBuilder;
```

---

### 3.3 Repository Management (`client/src/pages/Repositories.js`)

**Create Repository with Git Instructions**:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await repositoryService.createRepository(formData);

    // GitHub-style push instructions
    const user = JSON.parse(localStorage.getItem("user"));
    const cloneUrl =
      response.url ||
      `http://localhost:3000/${user.username}/${formData.name}.git`;

    alert(`✅ Repository created successfully!

Quick setup — if you've done this kind of thing before:

${cloneUrl}

...or create a new repository on the command line:

echo "# ${formData.name}" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${cloneUrl}
git push -u origin master

...or push an existing repository from the command line:

git remote add origin ${cloneUrl}
git branch -M master
git push -u origin master

📦 View in Gitea: http://localhost:3000/${user.username}/${formData.name}`);

    setShowModal(false);
    setFormData({ name: "", description: "", isPrivate: false });
    fetchRepositories();
  } catch (error) {
    alert("Failed to create repository: " + error.message);
  } finally {
    setLoading(false);
  }
};
```

---

### 3.4 Dashboard (`client/src/pages/Dashboard.jsx`)

**Statistics Display**:

```javascript
const Dashboard = () => {
  const [stats, setStats] = useState({
    repositories: 0,
    workflows: 0,
    executions: 0,
    activeWorkflows: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [repos, workflows, runs] = await Promise.all([
          repositoryService.getRepositories(),
          workflowService.getWorkflows(),
          executionService.getExecutions(),
        ]);

        setStats({
          repositories: repos.length,
          workflows: workflows.length,
          executions: runs.length,
          activeWorkflows: workflows.filter((w) => w.isActive).length,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.repositories}</h3>
          <p>Repositories</p>
        </div>
        <div className="stat-card">
          <h3>{stats.workflows}</h3>
          <p>Workflows</p>
        </div>
        <div className="stat-card">
          <h3>{stats.executions}</h3>
          <p>Executions</p>
        </div>
        <div className="stat-card">
          <h3>{stats.activeWorkflows}</h3>
          <p>Active Workflows</p>
        </div>
      </div>
    </div>
  );
};
```

---

## 4. Database Models

### 4.1 User Model (`models/User.js`)

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
```

### 4.2 Repository Model (`models/Repository.js`)

```javascript
const mongoose = require("mongoose");

const repositorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
    unique: true,
  },
  description: String,
  url: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isPrivate: {
    type: Boolean,
    default: false,
  },
  giteaId: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Repository", repositorySchema);
```

### 4.3 Workflow Model (`models/Workflow.js`)

```javascript
const mongoose = require("mongoose");

const workflowSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  repository: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Repository",
    required: true,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  nodes: [
    {
      id: String,
      type: String,
      position: {
        x: Number,
        y: Number,
      },
      data: mongoose.Schema.Types.Mixed,
    },
  ],
  edges: [
    {
      id: String,
      source: String,
      target: String,
    },
  ],
  schedule: String, // Cron expression
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Workflow", workflowSchema);
```

### 4.4 Workflow Run Model (`models/WorkflowRun.js`)

```javascript
const mongoose = require("mongoose");

const workflowRunSchema = new mongoose.Schema({
  workflow: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Workflow",
    required: true,
  },
  repository: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Repository",
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "running", "completed", "failed"],
    default: "pending",
  },
  logs: [
    {
      nodeId: String,
      nodeName: String,
      status: String,
      message: String,
      timestamp: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  startedAt: Date,
  completedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("WorkflowRun", workflowRunSchema);
```

---

## 5. Environment Configuration

### 5.1 Backend Environment (`.env`)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/gitflow_automator

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Gitea Configuration
GITEA_URL=http://localhost:3000
GITEA_API_TOKEN=a9170fa26c7c09e5cdb16504e97ee884426f4219

# Webhook Configuration
WEBHOOK_SECRET=your_webhook_secret_here
```

### 5.2 Frontend Environment (`client/.env`)

```env
PORT=3001
REACT_APP_API_URL=http://localhost:5000
```

---

## 6. Key Features Implementation

### 6.1 Undo/Redo Functionality

```javascript
const [history, setHistory] = useState([]);
const [historyIndex, setHistoryIndex] = useState(-1);

const saveState = useCallback(() => {
  const newHistory = history.slice(0, historyIndex + 1);
  newHistory.push({ nodes, edges });
  setHistory(newHistory);
  setHistoryIndex(newHistory.length - 1);
}, [nodes, edges, history, historyIndex]);

const undo = useCallback(() => {
  if (historyIndex > 0) {
    const prevState = history[historyIndex - 1];
    setNodes(prevState.nodes);
    setEdges(prevState.edges);
    setHistoryIndex(historyIndex - 1);
  }
}, [history, historyIndex]);

const redo = useCallback(() => {
  if (historyIndex < history.length - 1) {
    const nextState = history[historyIndex + 1];
    setNodes(nextState.nodes);
    setEdges(nextState.edges);
    setHistoryIndex(historyIndex + 1);
  }
}, [history, historyIndex]);
```

### 6.2 Workflow Scheduler (Cron Jobs)

```javascript
// In server.js
const cron = require("node-cron");
const Workflow = require("./models/Workflow");
const workflowExecutor = require("./services/workflowExecutor");

const initializeScheduler = async () => {
  try {
    const workflows = await Workflow.find({ isActive: true });

    workflows.forEach((workflow) => {
      if (workflow.schedule) {
        // Schedule format: "*/5 * * * *" (every 5 minutes)
        cron.schedule(workflow.schedule, async () => {
          console.log(`Executing scheduled workflow: ${workflow.name}`);
          await workflowExecutor.executeWorkflow(workflow._id);
        });
        console.log(`✓ Scheduled: ${workflow.name} (${workflow.schedule})`);
      }
    });
  } catch (error) {
    console.error("Scheduler initialization error:", error);
  }
};
```

### 6.3 Gitea API Integration

```javascript
// Create repository in Gitea
const createRepository = async (repoData) => {
  const response = await axios.post(
    `${GITEA_URL}/api/v1/user/repos`,
    {
      name: repoData.name,
      description: repoData.description || "",
      private: repoData.private || false,
      auto_init: repoData.auto_init !== false,
      default_branch: "master",
    },
    {
      headers: {
        Authorization: `token ${GITEA_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
};

// Get commits from repository
const getCommits = async (owner, repo) => {
  const response = await axios.get(
    `${GITEA_URL}/api/v1/repos/${owner}/${repo}/commits`,
    {
      headers: {
        Authorization: `token ${GITEA_TOKEN}`,
      },
    }
  );
  return response.data;
};
```

---

## 7. API Endpoints Reference

### 7.1 Authentication Endpoints

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login`    | User login        |
| GET    | `/api/auth/me`       | Get current user  |

### 7.2 Repository Endpoints

| Method | Endpoint                        | Description            |
| ------ | ------------------------------- | ---------------------- |
| GET    | `/api/repositories`             | Get user repositories  |
| POST   | `/api/repositories`             | Create repository      |
| GET    | `/api/repositories/:id`         | Get repository details |
| PUT    | `/api/repositories/:id`         | Update repository      |
| DELETE | `/api/repositories/:id`         | Delete repository      |
| GET    | `/api/repositories/:id/commits` | Get repository commits |

### 7.3 Workflow Endpoints

| Method | Endpoint                     | Description          |
| ------ | ---------------------------- | -------------------- |
| GET    | `/api/workflows`             | Get user workflows   |
| POST   | `/api/workflows`             | Create workflow      |
| GET    | `/api/workflows/:id`         | Get workflow details |
| PUT    | `/api/workflows/:id`         | Update workflow      |
| DELETE | `/api/workflows/:id`         | Delete workflow      |
| POST   | `/api/workflows/:id/execute` | Execute workflow     |

### 7.4 Execution Endpoints

| Method | Endpoint                   | Description             |
| ------ | -------------------------- | ----------------------- |
| GET    | `/api/executions`          | Get workflow executions |
| GET    | `/api/executions/:id`      | Get execution details   |
| GET    | `/api/executions/:id/logs` | Get execution logs      |

---

## 8. Security Implementation

### 8.1 JWT Authentication Middleware

```javascript
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "No authentication token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};
```

### 8.2 Password Hashing

```javascript
const bcrypt = require("bcryptjs");

// Hash password before saving
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// Verify password during login
const isMatch = await bcrypt.compare(password, user.password);
```

### 8.3 CORS Security

```javascript
app.use(
  cors({
    origin: [
      "http://localhost:3001",
      "http://localhost:3000",
      "http://127.0.0.1:3001",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
```

---

## 9. Deployment Configuration

### 9.1 Port Configuration

- **Frontend**: Port 3001 (React Development Server)
- **Backend**: Port 5000 (Express API Server)
- **Gitea**: Port 3000 (Git Server)
- **MongoDB**: Port 27017 (Database Server)

### 9.2 Startup Script (`start-all.ps1`)

```powershell
# Stop all running services
Get-Process gitea -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Start Gitea
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\gitea; .\gitea.exe web"
Start-Sleep -Seconds 5

# Start Backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\WEB TECHNOLOGY\WT-LAB\project'; node server.js"
Start-Sleep -Seconds 3

# Start Frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\WEB TECHNOLOGY\WT-LAB\project\client'; npm start"
Start-Sleep -Seconds 10

# Open browser
Start-Process "http://localhost:3001"
```

---

## 10. Testing and Validation

### 10.1 Manual Testing Checklist

- ✅ User registration and login
- ✅ Repository creation via web UI
- ✅ Repository creation in Gitea
- ✅ Workflow builder drag-and-drop
- ✅ Workflow execution
- ✅ Scheduled workflow runs
- ✅ Git push from command line
- ✅ Log viewing and filtering
- ✅ Admin panel user management

### 10.2 API Testing Examples

```bash
# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create repository (with JWT token)
curl -X POST http://localhost:5000/api/repositories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"test-repo","description":"Test repository","isPrivate":false}'
```

---

## 11. Project Statistics

- **Total Files**: 162
- **Total Size**: 449 KB
- **Lines of Code**: ~8,500 (estimated)
- **Frontend Components**: 15+
- **Backend Routes**: 7
- **Database Models**: 5
- **API Endpoints**: 30+
- **Node Modules**: 150+ dependencies

---

## 12. Git Workflow Integration

### 12.1 Git Push Instructions (Shown After Repository Creation)

```bash
# For new repository
echo "# project-name" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin http://localhost:3000/username/project-name.git
git push -u origin master

# For existing repository
git remote add origin http://localhost:3000/username/project-name.git
git branch -M master
git push -u origin master
```

### 12.2 Clone Repository

```bash
git clone http://localhost:3000/username/project-name.git
cd project-name
```

---

## 13. Conclusion

This technical appendix provides comprehensive code details for the FlowBuilder project, including:

- Complete architecture overview
- Backend API implementation with Express and MongoDB
- Frontend React components with ReactFlow
- Gitea API integration for Git repository management
- JWT authentication and security measures
- Workflow execution and scheduling system
- Database models and schemas
- Environment configuration
- API endpoints reference
- Deployment and testing procedures

The system successfully integrates a self-hosted Git server (Gitea) with a visual workflow builder, providing GitHub-like repository management capabilities with automated CI/CD workflow execution.

---

**Document Version**: 1.0  
**Last Updated**: November 26, 2025  
**Project**: FlowBuilder - Git Workflow Automation System
