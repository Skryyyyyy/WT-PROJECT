# 🚀 Gitea Installation & Setup Guide

Complete guide to install and configure Gitea as your self-hosted Git service for the GitFlow Automator platform.

---

## 📌 What is Gitea?

**Gitea** is a lightweight, self-hosted Git service similar to GitHub/GitLab. It provides:

- ✅ Git repository hosting
- ✅ Web interface for managing repos
- ✅ Webhook support
- ✅ SSH & HTTPS access
- ✅ User management
- ✅ Issue tracking
- ✅ Pull requests
- ✅ REST API

---

## 💾 Step 1: Download Gitea

### For Windows:

1. **Go to Gitea Downloads:**

   - Visit: https://dl.gitea.com/gitea/
   - Or direct link: https://github.com/go-gitea/gitea/releases

2. **Download the Windows Binary:**
   - Find the latest version (e.g., `1.21.0`)
   - Download: `gitea-1.21.0-windows-4.0-amd64.exe`
   - Or use PowerShell:

```powershell
# Create Gitea directory
New-Item -ItemType Directory -Path "C:\gitea" -Force
cd C:\gitea

# Download Gitea (replace version number with latest)
Invoke-WebRequest -Uri "https://dl.gitea.com/gitea/1.21.0/gitea-1.21.0-windows-4.0-amd64.exe" -OutFile "gitea.exe"
```

3. **Verify Download:**

```powershell
Get-Item gitea.exe
```

---

## ⚙️ Step 2: Install and Configure Gitea

### Create Gitea Directory Structure:

```powershell
# Create required directories
New-Item -ItemType Directory -Path "C:\gitea\custom\conf" -Force
New-Item -ItemType Directory -Path "C:\gitea\data" -Force
New-Item -ItemType Directory -Path "C:\gitea\log" -Force
```

### Install Git (Required for Gitea):

If Git is not installed:

```powershell
# Download from: https://git-scm.com/download/win
# Or use Chocolatey:
choco install git
```

Verify Git installation:

```powershell
git --version
```

---

## 🔧 Step 3: Configure Gitea

### Create Configuration File:

Create `C:\gitea\custom\conf\app.ini`:

```ini
[server]
APP_NAME = GitFlow Automator - Git Service
PROTOCOL = http
DOMAIN = localhost
ROOT_URL = http://localhost:3001/
HTTP_PORT = 3001
DISABLE_SSH = false
SSH_PORT = 2222
START_SSH_SERVER = true
LFS_START_SERVER = false
OFFLINE_MODE = false

[database]
DB_TYPE = sqlite3
PATH = C:/gitea/data/gitea.db

[repository]
ROOT = C:/gitea/repositories

[log]
MODE = file
LEVEL = Info
ROOT_PATH = C:/gitea/log

[security]
INSTALL_LOCK = false
SECRET_KEY =
INTERNAL_TOKEN =

[service]
DISABLE_REGISTRATION = false
REQUIRE_SIGNIN_VIEW = false
ENABLE_NOTIFY_MAIL = false
DEFAULT_KEEP_EMAIL_PRIVATE = false

[webhook]
ALLOWED_HOST_LIST = *
SKIP_TLS_VERIFY = true

[mailer]
ENABLED = false

[other]
SHOW_FOOTER_BRANDING = false
SHOW_FOOTER_VERSION = true
```

**Create this file using PowerShell:**

```powershell
@"
[server]
APP_NAME = GitFlow Automator - Git Service
PROTOCOL = http
DOMAIN = localhost
ROOT_URL = http://localhost:3001/
HTTP_PORT = 3001
DISABLE_SSH = false
SSH_PORT = 2222
START_SSH_SERVER = true
LFS_START_SERVER = false
OFFLINE_MODE = false

[database]
DB_TYPE = sqlite3
PATH = C:/gitea/data/gitea.db

[repository]
ROOT = C:/gitea/repositories

[log]
MODE = file
LEVEL = Info
ROOT_PATH = C:/gitea/log

[security]
INSTALL_LOCK = false
SECRET_KEY =
INTERNAL_TOKEN =

[service]
DISABLE_REGISTRATION = false
REQUIRE_SIGNIN_VIEW = false
ENABLE_NOTIFY_MAIL = false
DEFAULT_KEEP_EMAIL_PRIVATE = false

[webhook]
ALLOWED_HOST_LIST = *
SKIP_TLS_VERIFY = true

[mailer]
ENABLED = false

[other]
SHOW_FOOTER_BRANDING = false
SHOW_FOOTER_VERSION = true
"@ | Out-File -FilePath "C:\gitea\custom\conf\app.ini" -Encoding UTF8
```

---

## 🚀 Step 4: Start Gitea Server

### Option A: Run in PowerShell (Testing)

```powershell
cd C:\gitea
.\gitea.exe web
```

You should see:

```
[Macaron] listening on http://0.0.0.0:3001
```

### Option B: Run as Windows Service (Production)

```powershell
# Install as Windows service
sc.exe create gitea start= auto binPath= "C:\gitea\gitea.exe web --config C:\gitea\custom\conf\app.ini"

# Start the service
net start gitea

# Check service status
Get-Service gitea
```

---

## 🎯 Step 5: Initial Gitea Setup

1. **Open Browser:**

   - Navigate to: `http://localhost:3001`

2. **First-Time Setup Screen:**
   You'll see the Gitea installation wizard.

3. **Database Settings:**

   - Database Type: **SQLite3** (already configured)
   - Path: `C:/gitea/data/gitea.db`
   - Click **Next** or scroll down

4. **General Settings:**

   - Site Title: `GitFlow Automator`
   - Repository Root Path: `C:/gitea/repositories`
   - Git LFS Root Path: (leave default)
   - Run As Username: (leave empty on Windows)

5. **Server and Third-Party Settings:**

   - Server Domain: `localhost`
   - SSH Server Port: `2222`
   - HTTP Port: `3001`
   - Application URL: `http://localhost:3001/`
   - Log Path: `C:/gitea/log`

6. **Email Settings (Optional):**

   - Skip for now (can configure later)

7. **Administrator Account:**

   - **Important:** Create admin account NOW
   - Username: `admin`
   - Password: `admin123456` (change this!)
   - Email: `admin@localhost.com`
   - ✅ Check "Create Admin Account"

8. **Click "Install Gitea"**

9. **Login:**
   - You'll be redirected to login page
   - Login with: `admin` / `admin123456`

---

## 🔑 Step 6: Create API Token

Your GitFlow Automator needs an API token to communicate with Gitea.

1. **Login to Gitea** (`http://localhost:3001`)

2. **Go to Settings:**

   - Click your profile (top-right)
   - Click **Settings**

3. **Generate Access Token:**

   - Click **Applications** tab
   - Scroll to "Generate New Token"
   - Token Name: `GitFlow Automator`
   - Select Permissions:
     - ✅ **repo** (all)
     - ✅ **admin:repo_hook** (webhooks)
     - ✅ **admin:org**
     - ✅ **user**
   - Click **Generate Token**

4. **Copy Token:**

   - Copy the token (e.g., `ghp_abc123xyz...`)
   - **SAVE THIS TOKEN** - you won't see it again!

5. **Add to .env File:**

```powershell
# Open .env in your project
cd "C:\WEB TECHNOLOGY\WT-LAB\project"
notepad .env
```

Add these lines:

```env
# Gitea Configuration
GITEA_URL=http://localhost:3001
GITEA_TOKEN=your_token_here
GITEA_ADMIN_USER=admin
```

---

## 🔗 Step 7: Configure Webhooks

### Enable Webhook Delivery:

1. **In Gitea Settings:**

   - Go to **Site Administration** (admin panel)
   - Click **Configuration** → **Webhooks**
   - Ensure webhooks are enabled

2. **Test Webhook URL:**
   Your GitFlow Automator will receive webhooks at:
   ```
   http://localhost:3000/webhook/gitea
   ```

---

## ✅ Step 8: Verify Installation

### Test Gitea is Running:

```powershell
# Check if Gitea is accessible
Invoke-WebRequest -Uri "http://localhost:3001" -UseBasicParsing
```

### Test Gitea API:

```powershell
# Test API with your token (replace YOUR_TOKEN)
$headers = @{
    "Authorization" = "token YOUR_TOKEN"
}
Invoke-RestMethod -Uri "http://localhost:3001/api/v1/user" -Headers $headers
```

You should see your user info in JSON format.

### Create Test Repository:

1. Login to Gitea (`http://localhost:3001`)
2. Click **+** (top-right) → **New Repository**
3. Repository Name: `test-repo`
4. Description: `Test repository for GitFlow Automator`
5. Make it **Public**
6. ✅ Initialize with README
7. Click **Create Repository**

---

## 🧪 Step 9: Test Git Operations

### Clone Repository:

```powershell
# Create a test directory
cd C:\
mkdir test-git
cd test-git

# Clone the test repository
git clone http://localhost:3001/admin/test-repo.git
cd test-repo
```

### Make Changes and Push:

```powershell
# Create a test file
"Hello from GitFlow Automator!" | Out-File -FilePath test.txt

# Add and commit
git add .
git commit -m "Test commit from local"

# Push to Gitea
git push origin main
```

You'll be prompted for credentials:

- Username: `admin`
- Password: `admin123456`

### Verify in Gitea:

1. Go to `http://localhost:3001/admin/test-repo`
2. You should see your new `test.txt` file
3. Check the commit history

---

## 🔧 Advanced Configuration

### Enable SSH Access (Optional):

1. **Generate SSH Key:**

```powershell
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

2. **Add SSH Key to Gitea:**

   - Go to Settings → SSH / GPG Keys
   - Click **Add Key**
   - Paste your public key from `~/.ssh/id_rsa.pub`
   - Click **Add Key**

3. **Test SSH Connection:**

```powershell
ssh -T git@localhost -p 2222
```

### Configure Firewall (If Needed):

```powershell
# Allow Gitea through Windows Firewall
New-NetFirewallRule -DisplayName "Gitea HTTP" -Direction Inbound -LocalPort 3001 -Protocol TCP -Action Allow
New-NetFirewallRule -DisplayName "Gitea SSH" -Direction Inbound -LocalPort 2222 -Protocol TCP -Action Allow
```

---

## 🐛 Troubleshooting

### Issue: Gitea Won't Start

**Solution:**

```powershell
# Check if port 3001 is in use
netstat -an | findstr 3001

# Kill process using port 3001
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process

# Restart Gitea
cd C:\gitea
.\gitea.exe web
```

### Issue: Can't Access Gitea in Browser

**Solution:**

```powershell
# Check if Gitea is running
Get-Process gitea

# Check if port is listening
Test-NetConnection -ComputerName localhost -Port 3001
```

### Issue: Git Push Failed

**Solution:**

```powershell
# Check Git configuration
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Check remote URL
git remote -v

# Re-add remote if needed
git remote set-url origin http://localhost:3001/admin/test-repo.git
```

### Issue: Webhook Not Triggering

**Solution:**

1. Check webhook URL is correct: `http://localhost:3000/webhook/gitea`
2. Ensure both Gitea (port 3001) and GitFlow Automator (port 3000) are running
3. Check Gitea webhook delivery logs

---

## 📊 Gitea Status Check

Create a PowerShell script to check Gitea status:

```powershell
# Save as: check-gitea.ps1

Write-Host "Checking Gitea Status..." -ForegroundColor Cyan

# Check if Gitea process is running
$giteaProcess = Get-Process gitea -ErrorAction SilentlyContinue
if ($giteaProcess) {
    Write-Host "✅ Gitea process is running (PID: $($giteaProcess.Id))" -ForegroundColor Green
} else {
    Write-Host "❌ Gitea process not found" -ForegroundColor Red
}

# Check if port 3001 is listening
$port = Test-NetConnection -ComputerName localhost -Port 3001 -WarningAction SilentlyContinue
if ($port.TcpTestSucceeded) {
    Write-Host "✅ Port 3001 is listening" -ForegroundColor Green
} else {
    Write-Host "❌ Port 3001 is not listening" -ForegroundColor Red
}

# Try to access Gitea API
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001/api/v1/version" -UseBasicParsing
    Write-Host "✅ Gitea API is responding" -ForegroundColor Green
    Write-Host "   Version: $(($response.Content | ConvertFrom-Json).version)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Gitea API is not responding" -ForegroundColor Red
}
```

Run with:

```powershell
.\check-gitea.ps1
```

---

## 🔄 Connecting Gitea to GitFlow Automator

After Gitea is running, update your `.env`:

```env
# Gitea Configuration
GITEA_URL=http://localhost:3001
GITEA_TOKEN=your_gitea_api_token_here
GITEA_ADMIN_USER=admin
GITEA_WEBHOOK_SECRET=your_webhook_secret_here
```

---

## 📚 Gitea Resources

- **Official Documentation:** https://docs.gitea.io/
- **API Documentation:** https://docs.gitea.io/en-us/api-usage/
- **GitHub Repository:** https://github.com/go-gitea/gitea
- **Community Forum:** https://discourse.gitea.io/

---

## ✅ Quick Verification Checklist

- [ ] Gitea downloaded and extracted
- [ ] Configuration file created (`app.ini`)
- [ ] Gitea server started (port 3001)
- [ ] Initial setup completed
- [ ] Admin account created
- [ ] API token generated
- [ ] Token added to `.env`
- [ ] Test repository created
- [ ] Git clone/push tested
- [ ] Webhooks enabled

---

**🎉 Gitea Setup Complete!**

Your self-hosted Git service is now running and ready to integrate with GitFlow Automator!

**Next Steps:**

1. Proceed to **Step 2: Add GitHub OAuth Authentication**
2. Or continue building the **Gitea API Integration Module**
