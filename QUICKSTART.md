# 🚀 Quick Start Guide - GitFlow Automator

## Installation (5 Minutes)

### 1. Install MongoDB Community Edition with Compass

**Windows PowerShell:**

```powershell
# 1. Download from: https://www.mongodb.com/try/download/community
# 2. During installation: ✅ Check "Install MongoDB Compass"
# 3. After installation, start MongoDB:
net start MongoDB

# 4. Verify with Compass:
# - Open MongoDB Compass
# - Connect to: mongodb://localhost:27017
# - Click "Connect"
```

### 2. Install Dependencies

```powershell
cd "c:\WEB TECHNOLOGY\WT-LAB\project"
npm install
```

### 3. Start the Server

```powershell
npm start
```

### 4. Open Browser

Navigate to: **http://localhost:3000**

---

## First Workflow (3 Minutes)

### Step 1: Create Account

1. Click **"Get Started"**
2. Fill in your details
3. Click **"Create Account"**

### Step 2: Create Workflow

1. From dashboard, click **"+ Create Workflow"**
2. You'll see the workflow builder

### Step 3: Build Your Workflow

1. **Drag** "GitHub Trigger" from left panel to canvas
2. **Drag** "Run Tests" node to canvas
3. **Connect** them (drag from right circle to left circle)
4. **Click** on "Run Tests" node
5. **Configure** test command: `npm test`
6. Click **"💾 Save & Deploy"**

### Step 4: Setup GitHub Webhook (Optional)

1. Copy webhook URL from workflows page
2. Go to GitHub repo → Settings → Webhooks
3. Add webhook, paste URL
4. Select "Push events"
5. Save

### Step 5: Test It!

1. Push code to GitHub (if webhook set up)
2. OR click **▶ Run** button in workflows page
3. View results in **Run History**

---

## Quick Commands

```powershell
# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Check MongoDB status
Get-Service MongoDB

# Stop MongoDB
net stop MongoDB
```

---

## Default Login (After Registration)

- **Email:** your-email@example.com
- **Password:** your-password

---

## Key URLs

- **Home:** http://localhost:3000
- **Login:** http://localhost:3000/login
- **Dashboard:** http://localhost:3000/dashboard
- **Workflow Builder:** http://localhost:3000/workflow-builder
- **Documentation:** http://localhost:3000/documentation

---

## Need Help?

1. Check **Documentation** page in the app
2. Review **README.md** for detailed setup
3. Check server console for errors
4. Verify MongoDB is running

---

**🎉 You're ready to automate your CI/CD workflows!**
