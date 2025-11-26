# Simple batch update script
$pages = @('workflows', 'commits', 'logs', 'history', 'settings', 'git-push', 'documentation', 'workflow-builder', 'admin')

foreach ($page in $pages) {
    $file = ".\public\$page.html"
    Write-Host "Processing $page.html..." -ForegroundColor Cyan
    
    $content = Get-Content $file -Raw -Encoding UTF8
    
    # Replace sidebar marker
    $content = $content -replace '<aside class="sidebar">', '<aside class="sidebar" style="display: none;">'
    
    # Replace main-content class
    $content = $content -replace 'class="main-content"', 'class="modern-content"'
    
    # Save
    $content | Out-File $file -Encoding UTF8 -NoNewline
    
    Write-Host "Done: $page.html" -ForegroundColor Green
}

Write-Host ""
Write-Host "Phase 1 complete - all pages updated" -ForegroundColor Green
