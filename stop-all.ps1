# GitFlow Automator - Stop All Servers
# This script stops all running Node.js processes and servers

Write-Host "🛑 Stopping GitFlow Automator..." -ForegroundColor Red
Write-Host ""

# Stop all Node.js processes
Write-Host "Stopping Node.js processes..." -ForegroundColor Yellow
Get-Process | Where-Object {$_.ProcessName -eq 'node'} | ForEach-Object {
    Write-Host "   Stopping process $($_.Id)..." -ForegroundColor Gray
    Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
}

Start-Sleep -Seconds 2

# Check if ports are freed
$port5000 = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
$port3001 = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue

if (!$port5000) {
    Write-Host "✅ Backend server (port 5000) stopped" -ForegroundColor Green
} else {
    Write-Host "⚠️  Port 5000 still in use" -ForegroundColor Yellow
}

if (!$port3001) {
    Write-Host "✅ Frontend server (port 3001) stopped" -ForegroundColor Green
} else {
    Write-Host "⚠️  Port 3001 still in use" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ All servers stopped!" -ForegroundColor Green
Write-Host ""
