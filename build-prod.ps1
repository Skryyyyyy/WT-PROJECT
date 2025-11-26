# Build React App for Production

Write-Host "Building React App for Production..." -ForegroundColor Green
Write-Host ""

Set-Location "client"

# Build the React app
npm run build

Write-Host ""
Write-Host "Build complete! Files are in client/build/" -ForegroundColor Green
Write-Host ""
Write-Host "To serve in production, use a static file server or integrate with Express." -ForegroundColor Yellow
Write-Host ""

Set-Location ..

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
