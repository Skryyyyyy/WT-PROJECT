# 🎯 Complete Installation Guide

## Prerequisites Checklist

Before starting, ensure you have:

- [ ] Windows 10/11 (or Mac/Linux)
- [ ] Administrator access
- [ ] Internet connection
- [ ] 500MB free disk space

---

## Part 1: Install Node.js (If Not Already Installed)

### Step 1: Download Node.js

1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. Click "Next" through all prompts (default settings are fine)

### Step 2: Verify Installation

Open PowerShell and run:

```powershell
node --version
npm --version
```

You should see version numbers. If not, restart your computer.

---

## Part 2: Install MongoDB Community Edition with Compass

### Step 1: Download MongoDB

1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - **Version:** 7.0.x (Latest)
   - **Platform:** Windows
   - **Package:** MSI
3. Click **Download**

### Step 2: Install MongoDB with Compass

1. Run the downloaded `.msi` file
2. Choose **Complete** installation
3. **Service Configuration:**
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - Service Name: `MongoDB`
   - Data Directory: `C:\Program Files\MongoDB\Server\7.0\data`
   - Log Directory: `C:\Program Files\MongoDB\Server\7.0\log`
4. **Install MongoDB Compass (IMPORTANT):**
   - ✅ Check "Install MongoDB Compass"
   - This installs the official GUI tool for managing databases
5. Click **Install** and wait for installation to complete
6. MongoDB Compass will launch automatically after installation

### Step 3: Verify MongoDB

Open PowerShell as **Administrator** and run:

```powershell
# Check if MongoDB service exists
Get-Service MongoDB

# Start MongoDB if not running
net start MongoDB

# Verify MongoDB is listening on port 27017
netstat -an | findstr 27017
```

You should see: "The MongoDB service is starting..." and "The MongoDB service was started successfully."

### Step 4: Connect with MongoDB Compass

1. **Launch MongoDB Compass** (it may auto-launch after installation)

   - Windows: Search "MongoDB Compass" in Start Menu
   - Or find it in: `C:\Program Files\MongoDB Compass\`

2. **New Connection Screen:**

   - Connection String: `mongodb://localhost:27017`
   - Click **"Connect"**

3. **Verify Connection:**

   - You should see "Connected to localhost:27017"
   - Left sidebar shows available databases
   - The `gitflow_automator` database will appear after you start the application

4. **Save Connection (Optional):**
   - Click **"Save & Connect"**
   - Name: `GitFlow Automator Local`
   - This allows quick connection in future

---

## Part 3: Setup GitFlow Automator

### Step 1: Navigate to Project Directory

```powershell
cd "c:\WEB TECHNOLOGY\WT-LAB\project"
```

### Step 2: Install Dependencies

```powershell
npm install
```

This will install:

- express
- mongoose
- bcryptjs
- jsonwebtoken
- nodemailer
- axios
- dotenv
- cors
- body-parser

Wait for completion (2-3 minutes).

### Step 3: Configure Environment

The `.env` file is already created. Edit it if needed:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gitflow_automator

JWT_SECRET=change_this_to_random_string_in_production

# Optional: Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password

# Optional: Discord Webhook
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/your-webhook
```

**For Gmail App Password:**

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate password for "Mail"
5. Use this password in .env

---

## Part 4: Start the Application

### Step 1: Start Server

```powershell
npm start
```

You should see:

```
🚀 GitFlow Automator running on http://localhost:3000
✅ MongoDB Connected Successfully
```

### Step 2: Open in Browser

Open your browser and go to:

```
http://localhost:3000
```

You should see the landing page!

---

## Part 5: First Login

### Step 1: Register Account

1. Click **"Get Started"** or **"Sign up"**
2. Fill in:
   - Full Name: `Your Name`
   - Email: `your.email@example.com`
   - Password: `securepassword123`
   - Organization: `My Company` (optional)
3. Click **"Create Account"**

### Step 2: Access Dashboard

You'll be automatically redirected to the dashboard at:

```
http://localhost:3000/dashboard
```

---

## Part 6: Create Your First Workflow

### Step 1: Open Workflow Builder

1. Click **"+ Create Workflow"** button
2. You'll see the workflow builder interface

### Step 2: Build a Simple Workflow

1. **Add GitHub Trigger:**

   - Drag "GitHub Trigger" node from left panel to canvas
   - Place it at the top

2. **Add Run Tests Node:**

   - Drag "Run Tests" node to canvas
   - Place it below the trigger

3. **Connect Nodes:**

   - Click and drag from the **right circle** (output) of GitHub Trigger
   - To the **left circle** (input) of Run Tests
   - You'll see a blue line connecting them

4. **Configure Run Tests:**

   - Click on the "Run Tests" node
   - In the right panel, enter: `npm test`
   - (Or any command you want to run)

5. **Add Email Notification:**

   - Drag "Send Email" node to canvas
   - Connect Run Tests → Send Email
   - Click Send Email node
   - Configure:
     - To: `your.email@example.com`
     - Subject: `Tests Complete`
     - Message: `Your tests have finished running!`

6. **Save Workflow:**
   - Click **"💾 Save & Deploy"**
   - Your workflow is now active!

---

## Part 7: Test Your Workflow

### Option A: Manual Test

1. Go to **Workflows** page
2. Find your workflow
3. Click the **▶ Run** button
4. Go to **Run History** to see results

### Option B: GitHub Webhook (Advanced)

1. Copy webhook URL from Workflows page
2. Go to your GitHub repository
3. Settings → Webhooks → Add webhook
4. Paste URL
5. Select events: Push events
6. Save
7. Push code to trigger workflow automatically!

---

## Part 8: Explore Features

### Dashboard

- View statistics
- See recent workflow runs
- Search and filter

### Workflows Page

- Manage all workflows
- Run/Edit/Delete workflows
- Copy webhook URLs
- Toggle active/inactive

### Run History

- View execution details
- Read logs
- Track success/failure

### Logs

- Terminal-style log viewer
- Real-time updates
- Error tracking

### Settings

- Update profile
- Change password
- View integration info

### Documentation

- Complete usage guide
- API documentation
- Examples

---

## Troubleshooting

### MongoDB Won't Start

```powershell
# Check status
Get-Service MongoDB

# Try starting
net start MongoDB

# If fails, restart computer
```

### Port 3000 Already in Use

Change PORT in `.env`:

```env
PORT=3001
```

### Cannot Access Dashboard

1. Check server is running
2. Clear browser cache
3. Try incognito mode
4. Check browser console for errors

### Workflow Not Executing

1. Verify workflow is "Active"
2. Check server console for errors
3. Review execution logs
4. Verify MongoDB is running

### Email Not Sending

1. Use Gmail App Password, not regular password
2. Check EMAIL\_\* settings in .env
3. Test with a simple email first
4. Review server logs

---

## Running in Development Mode

For auto-restart on file changes:

```powershell
npm run dev
```

This requires `nodemon`:

```powershell
npm install -g nodemon
```

---

## Stopping the Application

### Stop Server

Press `Ctrl + C` in the terminal running the server

### Stop MongoDB (Optional)

```powershell
net stop MongoDB
```

---

## Useful Commands

```powershell
# Check MongoDB status
Get-Service MongoDB

# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Start server
npm start

# Start with auto-reload
npm run dev

# Install new package
npm install package-name

# Check Node version
node --version

# Check npm version
npm --version
```

---

## Project URLs Reference

- **Landing:** http://localhost:3000
- **Login:** http://localhost:3000/login
- **Register:** http://localhost:3000/register
- **Dashboard:** http://localhost:3000/dashboard
- **Workflows:** http://localhost:3000/workflows
- **Builder:** http://localhost:3000/workflow-builder
- **History:** http://localhost:3000/history
- **Logs:** http://localhost:3000/logs
- **Settings:** http://localhost:3000/settings
- **Docs:** http://localhost:3000/documentation
- **Admin:** http://localhost:3000/admin

---

## 📚 Additional Resources

- **[MongoDB Compass Guide](MONGODB_COMPASS_GUIDE.md)** - Complete tutorial on using MongoDB Compass
- **[Quick Start Guide](QUICKSTART.md)** - Get started quickly
- **[Testing Checklist](TESTING_CHECKLIST.md)** - Test all features
- **MongoDB Compass:** Visual database management at `mongodb://localhost:27017`

---

## Getting Help

1. **Documentation Page:** http://localhost:3000/documentation
2. **README.md:** Complete project documentation
3. **PROJECT_SUMMARY.md:** Project overview
4. **QUICKSTART.md:** Quick reference guide

---

## Next Steps

1. ✅ Explore all pages
2. ✅ Create more workflows
3. ✅ Test different node types
4. ✅ Set up GitHub webhooks
5. ✅ Configure email/Discord
6. ✅ Review documentation
7. ✅ Customize for your needs

---

## 🎉 Congratulations!

You now have a fully functional Visual CI/CD Workflow Builder running on your local machine!

**Happy Automating! 🚀**
