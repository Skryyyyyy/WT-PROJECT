# ⚡ GitFlow Automator - Visual CI/CD Workflow Builder

A professional, modern visual workflow builder for GitHub CI/CD automation - built with vanilla HTML, CSS, JavaScript, Node.js, Express, and MongoDB Community Edition. Like n8n, but specifically designed for CI/CD pipelines.

![Modern UI](https://img.shields.io/badge/UI-Modern%20%26%20Clean-blue)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎨 Features

### ✨ Visual Workflow Builder

- **Drag & Drop Interface** - Build workflows visually like n8n
- **Node-Based System** - Connect triggers, actions, and logic nodes
- **Real-time Configuration** - Configure nodes with an intuitive side panel
- **Connection System** - Visual connections between nodes with SVG rendering

### 🔗 GitHub Integration

- **Webhook Triggers** - Automatic workflow execution on GitHub events
- **Push/PR Events** - Trigger workflows on code changes
- **Branch Filtering** - Run workflows for specific branches

### 🧪 Automation Features

- **Command Execution** - Run shell commands (build, test, deploy)
- **Test Runner** - Automated testing with npm, jest, pytest, etc.
- **Conditional Logic** - IF nodes for branching workflow logic
- **Delay Nodes** - Add wait times between steps

### 📢 Notifications

- **Email Alerts** - Send email notifications on workflow events
- **Discord Integration** - Post messages to Discord channels
- **Custom Messages** - Template-based notification messages

### 💾 Data Management

- **MongoDB Storage** - Store workflow results and logs
- **Execution History** - Complete history of all workflow runs
- **Real-time Logs** - View detailed execution logs

### 📊 Professional Dashboard

- **Statistics Widgets** - Success/failure rates, active workflows
- **Recent Runs** - Live feed of workflow executions
- **Search & Filter** - Find workflows and executions easily
- **Admin Panel** - System-wide statistics and user management

## 🏗️ Project Structure

```
project/
├── server.js                 # Main Express server
├── package.json              # Dependencies
├── .env                      # Environment variables
│
├── models/                   # MongoDB Models
│   ├── User.js
│   ├── Workflow.js
│   ├── WorkflowRun.js
│   └── Log.js
│
├── routes/                   # API Routes
│   ├── auth.js              # Authentication endpoints
│   ├── workflows.js         # Workflow CRUD
│   ├── executions.js        # Execution history
│   ├── webhooks.js          # GitHub webhooks
│   ├── logs.js              # Log viewer
│   └── settings.js          # User settings
│
├── middleware/
│   └── auth.js              # JWT authentication
│
├── services/
│   └── workflowExecutor.js  # Workflow execution engine
│
└── public/                  # Frontend Files
    ├── index.html           # Landing page
    ├── login.html           # Login page
    ├── register.html        # Registration page
    ├── dashboard.html       # Main dashboard
    ├── workflows.html       # Workflow list
    ├── workflow-builder.html # Visual builder (CORE)
    ├── history.html         # Run history
    ├── logs.html            # Log viewer
    ├── settings.html        # User settings
    ├── documentation.html   # Documentation
    ├── admin.html           # Admin panel
    │
    ├── css/
    │   └── styles.css       # Modern UI styles
    │
    └── js/
        └── utils.js         # Helper functions
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB Community Edition** (v7.x) with **MongoDB Compass**
- **Git** (for version control)

> **Important:** When installing MongoDB, make sure to check "Install MongoDB Compass" during setup. Compass is the official GUI tool that makes database management much easier.

### Step 1: Install MongoDB Community Edition with Compass

**Windows:**

```powershell
# 1. Download from: https://www.mongodb.com/try/download/community
# 2. Run installer - Choose "Complete" installation
# 3. ✅ CHECK "Install MongoDB Compass" during installation
# 4. After installation, start MongoDB service:
net start MongoDB

# 5. Verify MongoDB is running:
Get-Service MongoDB
```

**Using MongoDB Compass:**

```powershell
# Launch MongoDB Compass
# Connection string: mongodb://localhost:27017
# Click "Connect"
# You can now visually manage your database!
```

**Mac:**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**

```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Step 2: Clone & Install Dependencies

```powershell
cd "c:\WEB TECHNOLOGY\WT-LAB\project"
npm install
```

### Step 3: Configure Environment Variables

Edit `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gitflow_automator

JWT_SECRET=your_super_secret_key_here

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Discord Webhook (optional)
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/your-webhook-url
```

### Step 4: Start the Server

```powershell
npm start
```

For development with auto-restart:

```powershell
npm run dev
```

### Step 5: Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

## 📖 Usage Guide

### Creating Your First Workflow

1. **Register/Login**

   - Go to `http://localhost:3000`
   - Click "Get Started" or "Login"
   - Create an account

2. **Build a Workflow**

   - Click "Create Workflow" on dashboard
   - Drag nodes from left panel to canvas
   - Connect nodes (drag from right circle to left circle)
   - Click nodes to configure them
   - Save or Deploy

3. **Setup GitHub Webhook**

   - Copy webhook URL from workflow list
   - Go to GitHub repo → Settings → Webhooks
   - Add webhook with your URL
   - Select events (Push, Pull Request, etc.)

4. **Test Your Workflow**
   - Push code to your GitHub repo
   - Watch workflow execute in Run History
   - View detailed logs

### Example Workflows

**Basic CI Pipeline:**

```
GitHub Trigger → Run Tests → IF Success → Email Notification
                                 ↓ Failed
                           Discord Alert
```

**Deploy on Main:**

```
GitHub Trigger → IF (branch === 'main') → Build → Deploy → Notify
```

## 🎨 UI/UX Design

Following modern SaaS design principles:

- **Font:** Inter & Poppins
- **Colors:**

  - Primary Blue: `#1A73E8`
  - Success Green: `#27AE60`
  - Warning Yellow: `#F2C94C`
  - Danger Red: `#EB5757`
  - Canvas: `#F6F6F6`

- **Design Philosophy:**
  - Clean, minimal, breathable layouts
  - Rounded corners and subtle shadows
  - Professional color palette
  - Intuitive navigation

## 🔌 API Endpoints

### Authentication

```
POST /api/auth/register    - Create account
POST /api/auth/login       - Login
GET  /api/auth/verify      - Verify token
```

### Workflows

```
GET    /api/workflows           - Get all workflows
POST   /api/workflows           - Create workflow
GET    /api/workflows/:id       - Get single workflow
PUT    /api/workflows/:id       - Update workflow
DELETE /api/workflows/:id       - Delete workflow
```

### Executions

```
GET /api/executions                     - Get all executions
GET /api/executions/:executionId        - Get execution details
GET /api/executions/workflow/:workflowId - Get workflow executions
```

### Webhooks

```
POST /api/webhooks/github/:webhookUrl   - GitHub webhook receiver
POST /api/webhooks/trigger/:workflowId  - Manual trigger
```

### Logs

```
GET /api/logs                 - Get all logs
GET /api/logs/:executionId    - Get execution logs
```

## 🛠️ Available Nodes

### Triggers

- **🔔 GitHub Trigger** - Start workflow on GitHub events

### Actions

- **💻 Run Command** - Execute shell commands
- **🧪 Run Tests** - Run test suites
- **💾 Save to MongoDB** - Store data

### Logic

- **❓ IF Condition** - Conditional branching

### Notifications

- **📧 Send Email** - Email notifications
- **💬 Discord Message** - Discord webhooks

### Utilities

- **⏰ Delay** - Wait before next step

## 🔐 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Environment variable configuration
- Input validation

## 🐛 Troubleshooting

### MongoDB Connection Issues

```powershell
# Check if MongoDB is running
Get-Service MongoDB

# Start MongoDB if stopped
net start MongoDB
```

### Port Already in Use

```powershell
# Change PORT in .env file
PORT=3001
```

### Email Not Sending

- Use Gmail App Password, not account password
- Enable "Less secure app access" (or use App Password)
- Check EMAIL\_\* settings in .env

### Webhook Not Triggering

- Verify workflow is "Active"
- Check GitHub webhook settings
- Review server logs for errors

## 📚 Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Community Edition
- **Authentication:** JWT (jsonwebtoken)
- **Password:** bcrypt
- **Email:** Nodemailer
- **HTTP Client:** Axios

## 🎯 Future Enhancements

- [ ] Docker support
- [ ] More node types (Slack, Teams, etc.)
- [ ] Workflow templates
- [ ] Role-based access control
- [ ] Workflow versioning
- [ ] Real-time execution visualization
- [ ] Metrics and analytics
- [ ] API rate limiting
- [ ] Workflow scheduling (cron)

## 📝 License

MIT License - feel free to use this project for learning and development!

## 🤝 Contributing

This is an educational project. Feel free to fork, modify, and improve!

## 📚 Complete Documentation

- **[Installation Guide](INSTALLATION.md)** - Step-by-step setup instructions
- **[Quick Start Guide](QUICKSTART.md)** - Get running in 5 minutes
- **[MongoDB Compass Guide](MONGODB_COMPASS_GUIDE.md)** - Complete database management tutorial
- **[Testing Checklist](TESTING_CHECKLIST.md)** - Comprehensive testing guide
- **[Project Summary](PROJECT_SUMMARY.md)** - Project overview and statistics

## 📧 Support

For issues and questions, check the Documentation page within the app or refer to the guides above.

---

**Built with ❤️ for developers who love automation**

⚡ GitFlow Automator - Making CI/CD Visual and Simple
