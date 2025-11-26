# Batch update all pages with modern navigation
$pages = @(
    @{file='workflows.html'; active='workflows'; title='Workflows'},
    @{file='commits.html'; active='commits'; title='Commits'},
    @{file='logs.html'; active='logs'; title='Logs'},
    @{file='history.html'; active='history'; title='History'},
    @{file='settings.html'; active='settings'; title='Settings'},
    @{file='git-push.html'; active='git-push'; title='Git Push'},
    @{file='documentation.html'; active='documentation'; title='Documentation'},
    @{file='workflow-builder.html'; active='workflow-builder'; title='Workflow Builder'},
    @{file='admin.html'; active='admin'; title='Admin'}
)

$navTemplate = @'
    <!-- Top Navigation -->
    <nav class="top-nav">
      <div class="top-nav-left">
        <button class="menu-toggle" onclick="toggleSidebar()">
          <svg class="icon"><use href="/icons.svg#icon-menu"></use></svg>
        </button>
        <a href="/dashboard.html" class="brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>GitFlow Automator</span>
        </a>
      </div>
      <div class="top-nav-center">
        <a href="/dashboard.html" class="nav-item{DASHBOARD_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-home"></use></svg>
          <span>Dashboard</span>
        </a>
        <a href="/repositories.html" class="nav-item{REPOS_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-package"></use></svg>
          <span>Repositories</span>
        </a>
        <a href="/workflows.html" class="nav-item{WORKFLOWS_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-workflow"></use></svg>
          <span>Workflows</span>
        </a>
        <a href="/workflow-builder.html" class="nav-item{BUILDER_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-builder"></use></svg>
          <span>Builder</span>
        </a>
        <a href="/commits.html" class="nav-item{COMMITS_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-commit"></use></svg>
          <span>Commits</span>
        </a>
        <a href="/history.html" class="nav-item{HISTORY_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-history"></use></svg>
          <span>History</span>
        </a>
        <a href="/logs.html" class="nav-item{LOGS_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-logs"></use></svg>
          <span>Logs</span>
        </a>
      </div>
      <div class="top-nav-right">
        <a href="/settings.html" class="nav-icon{SETTINGS_ACTIVE}" title="Settings">
          <svg class="icon"><use href="/icons.svg#icon-settings"></use></svg>
        </a>
        <a href="/documentation.html" class="nav-icon{DOCS_ACTIVE}" title="Documentation">
          <svg class="icon"><use href="/icons.svg#icon-book"></use></svg>
        </a>
        <div class="user-menu">
          <button class="user-button" onclick="toggleUserMenu()">
            <svg class="icon"><use href="/icons.svg#icon-user"></use></svg>
            <span id="userNameNav">Demo</span>
            <svg class="icon icon-sm"><use href="/icons.svg#icon-chevron-down"></use></svg>
          </button>
          <div class="user-dropdown" id="userDropdown">
            <a href="/settings.html" class="dropdown-item">
              <svg class="icon icon-sm"><use href="/icons.svg#icon-settings"></use></svg>
              Settings
            </a>
            <a href="#" onclick="logout()" class="dropdown-item">
              <svg class="icon icon-sm"><use href="/icons.svg#icon-logout"></use></svg>
              Logout
            </a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Mobile Sidebar Overlay -->
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>

    <!-- Mobile Sidebar -->
    <aside class="mobile-sidebar" id="mobileSidebar">
      <div class="mobile-sidebar-header">
        <div class="brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>GitFlow</span>
        </div>
        <button class="close-btn" onclick="toggleSidebar()">
          <svg class="icon"><use href="/icons.svg#icon-x"></use></svg>
        </button>
      </div>
      <nav class="mobile-nav">
        <a href="/dashboard.html" class="mobile-nav-item{DASHBOARD_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-home"></use></svg>
          Dashboard
        </a>
        <a href="/repositories.html" class="mobile-nav-item{REPOS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-package"></use></svg>
          Repositories
        </a>
        <a href="/workflows.html" class="mobile-nav-item{WORKFLOWS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-workflow"></use></svg>
          Workflows
        </a>
        <a href="/workflow-builder.html" class="mobile-nav-item{BUILDER_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-builder"></use></svg>
          Workflow Builder
        </a>
        <a href="/commits.html" class="mobile-nav-item{COMMITS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-commit"></use></svg>
          Commits
        </a>
        <a href="/history.html" class="mobile-nav-item{HISTORY_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-history"></use></svg>
          Run History
        </a>
        <a href="/logs.html" class="mobile-nav-item{LOGS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-logs"></use></svg>
          Logs
        </a>
        <a href="/git-push.html" class="mobile-nav-item{GIT_PUSH_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-rocket"></use></svg>
          Git Push
        </a>
        <a href="/settings.html" class="mobile-nav-item{SETTINGS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-settings"></use></svg>
          Settings
        </a>
        <a href="/documentation.html" class="mobile-nav-item{DOCS_MOBILE_ACTIVE}">
          <svg class="icon"><use href="/icons.svg#icon-book"></use></svg>
          Documentation
        </a>
      </nav>
    </aside>

    <!-- Sidebar (hidden, keeping for compatibility) -->
    <aside class="sidebar" style="display: none;">
'@

$jsTemplate = @'

    <script>
      // Toggle mobile sidebar
      function toggleSidebar() {
        const sidebar = document.getElementById('mobileSidebar');
        const overlay = document.getElementById('sidebarOverlay');
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
      }

      // Toggle user menu
      function toggleUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        dropdown.classList.toggle('active');
      }

      // Close user menu when clicking outside
      window.addEventListener('click', function(e) {
        if (!e.target.closest('.user-menu')) {
          document.getElementById('userDropdown').classList.remove('active');
        }
      });

      // Set user name in nav
      function setUserName() {
        const user = getUser();
        if (user && user.username) {
          document.getElementById('userNameNav').textContent = user.username;
        }
      }

      // Call on page load
      document.addEventListener('DOMContentLoaded', function() {
        setUserName();
      });
    </script>
'@

foreach ($page in $pages) {
    $filePath = ".\public\$($page.file)"
    Write-Host "Updating $($page.file)..." -ForegroundColor Cyan
    
    # Read file content
    $content = Get-Content $filePath -Raw
    
    # Prepare nav with active states
    $nav = $navTemplate
    $nav = $nav -replace '{DASHBOARD_ACTIVE}', ''
    $nav = $nav -replace '{REPOS_ACTIVE}', ''
    $nav = $nav -replace '{WORKFLOWS_ACTIVE}', $(if ($page.active -eq 'workflows') {' active'} else {''})
    $nav = $nav -replace '{BUILDER_ACTIVE}', $(if ($page.active -eq 'workflow-builder') {' active'} else {''})
    $nav = $nav -replace '{COMMITS_ACTIVE}', $(if ($page.active -eq 'commits') {' active'} else {''})
    $nav = $nav -replace '{HISTORY_ACTIVE}', $(if ($page.active -eq 'history') {' active'} else {''})
    $nav = $nav -replace '{LOGS_ACTIVE}', $(if ($page.active -eq 'logs') {' active'} else {''})
    $nav = $nav -replace '{SETTINGS_ACTIVE}', $(if ($page.active -eq 'settings') {' active'} else {''})
    $nav = $nav -replace '{DOCS_ACTIVE}', $(if ($page.active -eq 'documentation') {' active'} else {''})
    
    $nav = $nav -replace '{DASHBOARD_MOBILE_ACTIVE}', ''
    $nav = $nav -replace '{REPOS_MOBILE_ACTIVE}', ''
    $nav = $nav -replace '{WORKFLOWS_MOBILE_ACTIVE}', $(if ($page.active -eq 'workflows') {' active'} else {''})
    $nav = $nav -replace '{BUILDER_MOBILE_ACTIVE}', $(if ($page.active -eq 'workflow-builder') {' active'} else {''})
    $nav = $nav -replace '{COMMITS_MOBILE_ACTIVE}', $(if ($page.active -eq 'commits') {' active'} else {''})
    $nav = $nav -replace '{HISTORY_MOBILE_ACTIVE}', $(if ($page.active -eq 'history') {' active'} else {''})
    $nav = $nav -replace '{LOGS_MOBILE_ACTIVE}', $(if ($page.active -eq 'logs') {' active'} else {''})
    $nav = $nav -replace '{GIT_PUSH_MOBILE_ACTIVE}', $(if ($page.active -eq 'git-push') {' active'} else {''})
    $nav = $nav -replace '{SETTINGS_MOBILE_ACTIVE}', $(if ($page.active -eq 'settings') {' active'} else {''})
    $nav = $nav -replace '{DOCS_MOBILE_ACTIVE}', $(if ($page.active -eq 'documentation') {' active'} else {''})
    
    # Replace old sidebar with new navigation
    $content = $content -replace '(?s)    <!-- Sidebar -->.*?</aside>', $nav
    
    # Replace main-content with modern-content
    $content = $content -replace 'class="main-content"', 'class="modern-content"'
    
    # Add JavaScript before closing body tag if not present
    if ($content -notmatch 'function toggleSidebar') {
        $content = $content -replace '  </body>', "$jsTemplate  </body>"
    }
    
    # Write updated content
    $content | Set-Content $filePath -NoNewline
    
    Write-Host "✓ Updated $($page.file)" -ForegroundColor Green
}

Write-Host ""
Write-Host "All pages updated successfully!" -ForegroundColor Green
Write-Host "Modern navigation applied to:" -ForegroundColor Yellow
foreach ($page in $pages) {
    Write-Host "  - $($page.file)" -ForegroundColor White
}
