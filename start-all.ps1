# Start All Services for FlowBuilder
Write-Host "🚀 Starting FlowBuilder Services..." -ForegroundColor Cyan
Write-Host ""

# Kill any existing processes
Write-Host "🧹 Cleaning up existing processes..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process gitea -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Start Gitea
Write-Host "1️⃣  Starting Gitea Server (Port 3000)..." -ForegroundColor Green
Start-Process -FilePath "C:\gitea\gitea.exe" -ArgumentList "web" -WindowStyle Minimized
Start-Sleep -Seconds 5

# Start Backend
Write-Host "2️⃣  Starting Backend Server (Port 5000)..." -ForegroundColor Green
$backend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\WEB TECHNOLOGY\WT-LAB\project\backend'; `$env:PORT='5000'; node server.js" -PassThru -WindowStyle Minimized
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "3️⃣  Starting Frontend Server (Port 3001)..." -ForegroundColor Green
$frontend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\WEB TECHNOLOGY\WT-LAB\project\frontend'; npm start" -PassThru -WindowStyle Minimized
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "✅ All services started!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Access your application:" -ForegroundColor Cyan
Write-Host "   🌐 Gitea:      http://localhost:3000" -ForegroundColor White
Write-Host "   🔧 Backend:    http://localhost:5000" -ForegroundColor White
Write-Host "   💻 Frontend:   http://localhost:3001" -ForegroundColor White
Write-Host ""
Write-Host "⏳ Waiting for services to fully start..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Open browser
Write-Host "🌐 Opening FlowBuilder in browser..." -ForegroundColor Cyan
Start-Process "http://localhost:3001"

Write-Host ""
Write-Host "✨ FlowBuilder is ready!" -ForegroundColor Green
Write-Host "   Press any key to stop all services..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Cleanup
Write-Host ""
Write-Host "🛑 Stopping all services..." -ForegroundColor Red
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process gitea -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Write-Host "✅ All services stopped." -ForegroundColor Green
