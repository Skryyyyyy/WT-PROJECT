# 🚀 Quick Start Guide

## Start the Application (3 Steps)

### Step 1: Verify Prerequisites

```powershell
# Check if MongoDB is running
mongosh --eval "db.adminCommand('ping')"

# Check if Gitea is running
curl http://localhost:3001

# You should see MongoDB ping response and Gitea HTML
```

### Step 2: Start the Server

```powershell
# Navigate to project directory
cd "c:\WEB TECHNOLOGY\WT-LAB\project"

# Start the Express server
node server.js
```

**Expected Output:**

```
Server running on http://localhost:3000
Connected to MongoDB successfully
```

### Step 3: Open in Browser

1. Open browser: **http://localhost:3000**
2. Click "Get Started" or "Login"
3. Register a new account or login with existing credentials

---

## First Time Setup (After Login)

### 1. Test Gitea Connection

- Go to **Dashboard**
- Look for "Gitea Connection" card
- Click "Test Connection" button
- Should show: ✅ Connected Successfully

### 2. Sync Repositories

- Navigate to **Repositories** page (left sidebar)
- Click "Sync from Gitea" button
- Your Gitea repositories will appear

### 3. View Commits

- Navigate to **Commits** page
- Select a repository from dropdown
- Select a branch
- View commit timeline

### 4. Setup Git Push

- Navigate to **Git Push Guide** page
- Follow SSH or HTTPS setup instructions
- Use commands to push code to repositories

### 5. Create a Workflow

- Navigate to **Workflow Builder**
- Drag nodes onto canvas
- Connect nodes
- Configure actions
- Save workflow

### 6. Setup Webhook (Optional)

- Go to **Repositories** page
- Click on a repository card to view details
- Click "Create Webhook" button
- Webhook will trigger workflows on Git events

---

## Quick Test Commands

### Test Repository Sync

```powershell
# Using curl (if installed)
curl http://localhost:3000/api/repositories/test/connection -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Or just use the browser interface!
```

### Create Test Repository in Gitea

```powershell
# Via Gitea web interface
# 1. Go to http://localhost:3001
# 2. Click "+" → "New Repository"
# 3. Fill name and description
# 4. Click "Create Repository"
# 5. Go back to GitFlow Automator and click "Sync"
```

---

## Troubleshooting

### MongoDB Not Running

```powershell
# Start MongoDB service
net start MongoDB

# Or start manually
mongod
```

### Gitea Not Running

```powershell
# Check Gitea status
# Navigate to Gitea installation folder and run:
gitea web
```

### Port Already in Use

```powershell
# Check what's using port 3000
netstat -ano | findstr :3000

# Kill the process (if needed)
taskkill /PID <PID> /F
```

### Can't Login

- Clear browser cookies and cache
- Check MongoDB is running
- Check user was created (check MongoDB users collection)
- Verify JWT_SECRET in .env file

---

## What to Test

✅ **User Authentication**

- Register new user
- Login with credentials
- Logout
- Access protected pages

✅ **Repository Management**

- Test Gitea connection
- Sync repositories from Gitea
- View repository list
- View repository details
- Create new repository
- Delete repository

✅ **Commit History**

- Select repository
- Switch branches
- View commit timeline
- Copy commit SHA
- Open commit in Gitea
- Search commits

✅ **Workflows**

- View workflow list
- Create new workflow
- Edit workflow in builder
- Delete workflow
- View workflow runs
- Check execution history

✅ **Dashboard**

- View statistics
- Check Gitea connection status
- View recent workflow runs
- Filter by status
- Search runs

✅ **Navigation**

- All sidebar links work
- All pages load
- Active page highlighted

---

## Sample Workflow Test

1. **Create a Repository in Gitea:**

   - Name: `test-repo`
   - Initialize with README

2. **Sync in GitFlow Automator:**

   - Go to Repositories page
   - Click "Sync from Gitea"
   - `test-repo` should appear

3. **View Commits:**

   - Go to Commits page
   - Select `test-repo`
   - See initial commit

4. **Create Workflow:**

   - Go to Workflow Builder
   - Name: `Test Workflow`
   - Add GitHub Trigger node
   - Add Console Log node
   - Connect them
   - Save

5. **Setup Webhook:**

   - Go to Repositories
   - Click on `test-repo`
   - Click "Create Webhook"

6. **Push Code:**

   - Make a change in Gitea (edit README)
   - Commit the change
   - Workflow should trigger automatically

7. **Check Execution:**
   - Go to Run History
   - See workflow execution
   - Check logs

---

## URLs Quick Reference

- **Application:** http://localhost:3000
- **Gitea:** http://localhost:3001
- **MongoDB:** mongodb://localhost:27017
- **API Base:** http://localhost:3000/api

### Page URLs

- Dashboard: http://localhost:3000/dashboard
- Repositories: http://localhost:3000/repositories
- Commits: http://localhost:3000/commits
- Workflows: http://localhost:3000/workflows
- Workflow Builder: http://localhost:3000/workflow-builder
- Git Push Guide: http://localhost:3000/git-push
- Run History: http://localhost:3000/history
- Logs: http://localhost:3000/logs
- Settings: http://localhost:3000/settings
- Documentation: http://localhost:3000/documentation

---

## Need Help?

1. Check `BUILD_COMPLETE.md` for full documentation
2. Check `TESTING_CHECKLIST.md` for detailed test cases
3. Check server console for error messages
4. Check browser console (F12) for frontend errors
5. Check MongoDB logs for database issues
6. Check Gitea logs for Git service issues

---

**Ready to Start!** Just run `node server.js` and open http://localhost:3000 🚀
