# 🚀 Quick Start Guide - FlowBuilder Complete Application

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  FlowBuilder Setup & Launch" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is running
Write-Host "✓ Checking MongoDB..." -ForegroundColor Yellow
$mongoRunning = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongoRunning) {
    Write-Host "  MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "  ⚠ MongoDB not detected. Make sure it's running!" -ForegroundColor Red
    Write-Host "  Start MongoDB with: mongod --dbpath=<your-db-path>" -ForegroundColor Yellow
}

# Install server dependencies
Write-Host ""
Write-Host "✓ Installing server dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "  Server dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✗ Failed to install server dependencies" -ForegroundColor Red
    exit 1
}

# Install client dependencies
Write-Host ""
Write-Host "✓ Installing client dependencies..." -ForegroundColor Yellow
cd client
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "  Client dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✗ Failed to install client dependencies" -ForegroundColor Red
    exit 1
}

cd ..

# Create .env if it doesn't exist
if (!(Test-Path ".env")) {
    Write-Host ""
    Write-Host "✓ Creating .env file..." -ForegroundColor Yellow
    @"
MONGODB_URI=mongodb://localhost:27017/gitflow-automator
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
"@ | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "  .env file created" -ForegroundColor Green
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Start the server:" -ForegroundColor White
Write-Host "   npm start" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. In a new terminal, start the client:" -ForegroundColor White
Write-Host "   cd client" -ForegroundColor Cyan
Write-Host "   npm start" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Open browser:" -ForegroundColor White
Write-Host "   http://localhost:3001" -ForegroundColor Cyan
Write-Host ""
Write-Host "Features included:" -ForegroundColor Yellow
Write-Host "  ✓ Professional workflow builder with n8n-style UI" -ForegroundColor Green
Write-Host "  ✓ Undo/Redo functionality" -ForegroundColor Green
Write-Host "  ✓ Test button for webhooks" -ForegroundColor Green
Write-Host "  ✓ Logs & History with filtering" -ForegroundColor Green
Write-Host "  ✓ Admin panel for management" -ForegroundColor Green
Write-Host "  ✓ Settings page with toggles" -ForegroundColor Green
Write-Host "  ✓ Integrations (Discord/Slack)" -ForegroundColor Green
Write-Host "  ✓ Workflow scheduler with cron" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
