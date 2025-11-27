# FlowBuilder Testing Guide - Complete Workflow

## ✅ All Functions Working - Testing Checklist

### 1. Repository Creation & Gitea Integration

**✓ Create Repository via Web UI**

- Open http://localhost:3001/repositories
- Click "Add Repository" button
- Fill in repository details:
  - Name: `test-project`
  - Description: `My test repository`
  - Visibility: Private/Public
  - Auto-init with README: ✓
- Click "Add Repository"
- **Expected Result**: Repository created in both MongoDB and Gitea

**✓ GitHub-Style Git Instructions Shown**
After repository creation, you'll see an alert with:

```bash
✅ Repository created successfully!

Quick setup:
http://localhost:3000/username/test-project.git

Create new repository:
echo "# test-project" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin http://localhost:3000/username/test-project.git
git push -u origin master

Push existing repository:
git remote add origin http://localhost:3000/username/test-project.git
git branch -M master
git push -u origin master
```

---

### 2. Push Code to Repository

**✓ Push Code from Terminal**

```powershell
# Navigate to your project folder
cd C:\your-project

# Initialize Git (if not already)
git init

# Add files
git add .

# Commit
git commit -m "Initial commit"

# Set branch to master (Gitea default)
git branch -M master

# Add remote (use URL from instructions)
git remote add origin http://localhost:3000/username/test-project.git

# Push
git push -u origin master
```

**Expected Result**:

- Code pushed to Gitea successfully
- Files visible in Gitea web UI (http://localhost:3000)
- Files visible in FlowBuilder UI (http://localhost:3001)

---

### 3. View Repository Code in FlowBuilder

**✓ View Repository Details**

- Go to http://localhost:3001/repositories
- Click on any repository card
- **Expected Result**: Opens repository detail page

**✓ Browse Files (GitHub-like Interface)**

- **Code Tab**: See file tree with folders and files
- Click on folders to expand/navigate
- Click on files to view content with syntax highlighting
- **Expected Features**:
  - File tree navigation
  - Syntax highlighting (JavaScript, Python, CSS, HTML, etc.)
  - File sizes
  - Folder icons vs file icons

**✓ View Commits**

- Click "Commits" tab
- **Expected Result**: List of all commits with:
  - Commit SHA (short)
  - Commit message
  - Author name
  - Date/time

**✓ View Branches**

- Click branch dropdown in header
- **Expected Result**: List of all branches
- Switch between branches to view different code

---

### 4. End-to-End Workflow Test

#### Test Scenario: Complete Git Workflow

1. **Create Repository**

   ```
   ✓ Open FlowBuilder: http://localhost:3001
   ✓ Navigate to Repositories
   ✓ Click "Add Repository"
   ✓ Name: "my-app", Description: "My application"
   ✓ Click Add
   ✓ Copy Git instructions from alert
   ```

2. **Create Local Project**

   ```powershell
   # Create project folder
   mkdir C:\projects\my-app
   cd C:\projects\my-app

   # Create some files
   echo "# My App" > README.md
   mkdir src
   echo "console.log('Hello World');" > src\index.js
   echo '{"name": "my-app"}' > package.json
   ```

3. **Push to Gitea**

   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M master
   git remote add origin http://localhost:3000/username/my-app.git
   git push -u origin master
   ```

4. **Verify in FlowBuilder**

   ```
   ✓ Go back to http://localhost:3001/repositories
   ✓ Click on "my-app" repository
   ✓ See files: README.md, src/, package.json
   ✓ Click src/ folder → see index.js
   ✓ Click index.js → view code with syntax highlighting
   ✓ Go to Commits tab → see "Initial commit"
   ```

5. **Make Changes**

   ```powershell
   # Edit file
   echo "console.log('Updated');" > src\index.js

   # Commit and push
   git add .
   git commit -m "Update index.js"
   git push
   ```

6. **Verify Updates**
   ```
   ✓ Refresh repository page in FlowBuilder
   ✓ Click src/index.js → see updated code
   ✓ Go to Commits tab → see "Update index.js" commit
   ```

---

## 🔧 Architecture Overview

### Data Flow

```
User Browser (Port 3001)
    │
    │ HTTP Requests
    │
    ▼
Express Backend (Port 5000)
    │
    ├─► MongoDB (Port 27017)
    │   └─► Repository metadata
    │
    └─► Gitea API (Port 3000)
        └─► Git repositories, commits, files
```

### API Endpoints

#### Backend Endpoints

```
POST   /api/repositories           - Create repository
GET    /api/repositories           - List user repositories
GET    /api/repositories/:id       - Get repository details
GET    /api/repositories/:id/commits - Get commits
GET    /api/repositories/:id/contents?path=<path> - Get file tree
GET    /api/repositories/:id/branches - Get branches
DELETE /api/repositories/:id       - Delete repository
```

#### Gitea API Integration

```javascript
// giteaService.js functions
createRepository()  - POST /api/v1/user/repos
getCommits()       - GET /api/v1/repos/:owner/:repo/commits
getContents()      - GET /api/v1/repos/:owner/:repo/contents/:path
getBranches()      - GET /api/v1/repos/:owner/:repo/branches
```

---

## 🎯 Key Features Working

### ✅ Repository Management

- [x] Create repository via web UI
- [x] Automatic Gitea repository creation
- [x] GitHub-style Git instructions display
- [x] Repository listing with metadata
- [x] Repository deletion
- [x] Clone URL display

### ✅ Git Integration

- [x] Push code from terminal to Gitea
- [x] Pull commits from Gitea API
- [x] View file tree from Gitea
- [x] Download file contents from Gitea
- [x] Branch management
- [x] Automatic synchronization

### ✅ Code Viewing (GitHub-like)

- [x] File tree navigation
- [x] Folder expansion/collapse
- [x] File content viewing
- [x] Syntax highlighting for:
  - JavaScript (.js, .jsx)
  - TypeScript (.ts, .tsx)
  - Python (.py)
  - HTML (.html)
  - CSS (.css)
  - JSON (.json)
  - Markdown (.md)
- [x] Commit history display
- [x] Branch switching
- [x] Repository stats

### ✅ User Interface

- [x] Professional dashboard
- [x] Navigation bar
- [x] Repository cards
- [x] Modal forms
- [x] Responsive design
- [x] Loading states
- [x] Error handling

---

## 🧪 Testing Commands

### Start All Services

```powershell
# Terminal 1: Start Gitea
cd C:\gitea
.\gitea.exe web

# Terminal 2: Start Backend
cd "C:\WEB TECHNOLOGY\WT-LAB\project"
node server.js

# Terminal 3: Start Frontend
cd "C:\WEB TECHNOLOGY\WT-LAB\project\client"
npm start
```

### Test API Endpoints

```powershell
# Test backend connection
curl http://localhost:5000

# Test repository creation
curl -X POST http://localhost:5000/api/repositories `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer <your-token>" `
  -d '{"name":"test","description":"Test repo","isPrivate":false}'

# Test Gitea connection
curl http://localhost:3000
```

### Test Git Operations

```powershell
# Clone repository
git clone http://localhost:3000/username/repo-name.git

# Make changes
cd repo-name
echo "test" > test.txt
git add .
git commit -m "Add test file"
git push

# View in FlowBuilder
# Navigate to: http://localhost:3001/repositories/<repo-id>
```

---

## 📊 Expected Results

### Repository Created Successfully

- ✓ Repository appears in FlowBuilder repositories list
- ✓ Repository created in Gitea (visible at http://localhost:3000)
- ✓ Repository saved in MongoDB
- ✓ Clone URL generated and displayed
- ✓ Git instructions shown in alert

### Code Pushed Successfully

- ✓ Files visible in Gitea web UI
- ✓ Files visible in FlowBuilder repository detail page
- ✓ Commits visible in commit history
- ✓ File contents viewable with syntax highlighting
- ✓ Folder structure preserved

### Repository Viewing

- ✓ File tree loads correctly
- ✓ Click folder → contents load
- ✓ Click file → syntax-highlighted code appears
- ✓ Commits tab shows all commits
- ✓ Branch dropdown shows all branches
- ✓ Navigation works smoothly

---

## 🐛 Troubleshooting

### Issue: Repository not created

**Solution**: Check that Gitea is running and GITEA_API_TOKEN is set in .env

### Issue: Can't push code

**Solution**:

1. Check Git remote URL matches clone URL
2. Ensure branch is "master" not "main"
3. Verify Gitea is accessible at localhost:3000

### Issue: Files not showing in FlowBuilder

**Solution**:

1. Verify code was pushed successfully to Gitea
2. Refresh the repository page
3. Check browser console for API errors
4. Verify backend is running on port 5000

### Issue: Syntax highlighting not working

**Solution**: File extension should be recognized (.js, .py, etc.)

### Issue: Commits not loading

**Solution**:

1. Check that repository has commits in Gitea
2. Verify Gitea API token permissions
3. Check network tab for API errors

---

## 🎉 Success Criteria

All these should work without errors:

1. ✅ Create repository via web UI → Repository appears in Gitea
2. ✅ Copy Git instructions → Instructions displayed correctly
3. ✅ Push code from terminal → Code appears in Gitea
4. ✅ Click repository in FlowBuilder → Detail page opens
5. ✅ View file tree → Files and folders load
6. ✅ Click file → Content displays with syntax highlighting
7. ✅ View commits → Commit history displays
8. ✅ Switch branches → Code updates
9. ✅ Make changes and push → Updates appear in UI

---

## 📝 Notes

- **Default Branch**: Gitea uses "master" by default
- **Port Configuration**: Gitea (3000), Backend (5000), Frontend (3001)
- **Authentication**: JWT tokens stored in localStorage
- **File Size Limit**: Large files may take longer to load
- **Refresh**: Some updates may require page refresh

---

**Last Updated**: November 26, 2025  
**Version**: 1.0  
**Status**: All Core Features Working ✅
