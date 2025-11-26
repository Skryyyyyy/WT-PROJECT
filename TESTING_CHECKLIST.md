# ✅ Testing Checklist - GitFlow Automator

Use this checklist to verify all features are working correctly.

---

## 🔧 Initial Setup Tests

### Environment Setup

- [ ] Node.js installed (`node --version` works)
- [ ] npm installed (`npm --version` works)
- [ ] MongoDB installed
- [ ] MongoDB service running (`Get-Service MongoDB`)
- [ ] Dependencies installed (`node_modules` folder exists)
- [ ] `.env` file exists and configured
- [ ] Server starts without errors (`npm start`)
- [ ] Can access http://localhost:3000

---

## 🏠 Frontend Pages Testing

### Landing Page (index.html)

- [ ] Page loads at http://localhost:3000
- [ ] Hero section displays correctly
- [ ] "Get Started" button works
- [ ] Features section visible
- [ ] Navigation links work
- [ ] Responsive on mobile

### Authentication

- [ ] **Register Page** (http://localhost:3000/register)

  - [ ] Can create new account
  - [ ] Email validation works
  - [ ] Password minimum length enforced
  - [ ] Redirects to dashboard after signup
  - [ ] Token stored in localStorage

- [ ] **Login Page** (http://localhost:3000/login)
  - [ ] Can login with credentials
  - [ ] Error shown for wrong password
  - [ ] Redirects to dashboard
  - [ ] Token stored in localStorage
  - [ ] "Forgot password" link present

### Dashboard (dashboard.html)

- [ ] Loads at http://localhost:3000/dashboard
- [ ] User name displays correctly
- [ ] Statistics widgets show numbers
- [ ] Recent workflow runs table displays
- [ ] Filter buttons work (All/Success/Failed)
- [ ] Search box filters results
- [ ] "Create Workflow" button works
- [ ] Auto-refreshes every 30 seconds

### Workflows Page (workflows.html)

- [ ] Lists all workflows
- [ ] Shows workflow status (Active/Inactive)
- [ ] Node count displays
- [ ] Webhook URL copyable
- [ ] **▶ Run** button triggers workflow
- [ ] **✎ Edit** button opens builder
- [ ] **⏸ Toggle** changes status
- [ ] **× Delete** removes workflow (with confirmation)

### Workflow Builder (workflow-builder.html) ⭐

- [ ] Canvas loads properly
- [ ] Left panel shows all node types
- [ ] **Drag & Drop:**
  - [ ] Can drag GitHub Trigger to canvas
  - [ ] Can drag Run Command to canvas
  - [ ] Can drag Run Tests to canvas
  - [ ] Can drag Send Email to canvas
  - [ ] Can drag Discord to canvas
  - [ ] Can drag Save to MongoDB to canvas
  - [ ] Can drag IF Condition to canvas
  - [ ] Can drag Delay to canvas
- [ ] **Node Connections:**
  - [ ] Can drag from output handle (right)
  - [ ] Can connect to input handle (left)
  - [ ] Blue line appears between nodes
  - [ ] Cannot connect node to itself
- [ ] **Node Configuration:**
  - [ ] Clicking node opens right panel
  - [ ] Configuration fields appear
  - [ ] Can enter values
  - [ ] Values save to node
- [ ] **Node Movement:**
  - [ ] Can drag nodes around canvas
  - [ ] Connections update when moving
- [ ] **Node Deletion:**
  - [ ] × button removes node
  - [ ] Connections also deleted
- [ ] **Save/Deploy:**
  - [ ] 💾 Save button works
  - [ ] 🚀 Deploy button works
  - [ ] Workflow name editable
  - [ ] Redirects to workflows page

### Run History (history.html)

- [ ] Lists all executions
- [ ] Shows execution status
- [ ] Displays commit ID
- [ ] Shows duration
- [ ] Timestamp formatted correctly
- [ ] **View** button shows details
- [ ] Execution details expand
- [ ] Logs display with colors
- [ ] Success logs are green
- [ ] Failed logs are red

### Logs Viewer (logs.html)

- [ ] Terminal-style display
- [ ] Dark background
- [ ] Logs show timestamp
- [ ] Color-coded by status
- [ ] Output displayed
- [ ] Errors highlighted in red
- [ ] 🔄 Refresh button works
- [ ] Auto-refreshes every 10 seconds

### Settings (settings.html)

- [ ] Profile form loads with user data
- [ ] Can update name
- [ ] Can update organization
- [ ] Email field disabled (can't change)
- [ ] **Save Profile** button works
- [ ] Success message appears
- [ ] **Change Password:**
  - [ ] Requires current password
  - [ ] New password validation
  - [ ] Confirm password must match
  - [ ] Updates successfully

### Documentation (documentation.html)

- [ ] All sections visible
- [ ] Table of contents works
- [ ] Smooth scrolling
- [ ] Code blocks formatted
- [ ] Examples clear
- [ ] API endpoints listed

### Admin Panel (admin.html)

- [ ] Only accessible to admin users
- [ ] Statistics display correctly
- [ ] Node usage chart shows
- [ ] Recent activity lists
- [ ] Users table displays

---

## 🔌 API Endpoints Testing

### Authentication APIs

```powershell
# Register
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password123"}'

# Verify (replace TOKEN)
curl http://localhost:3000/api/auth/verify -H "Authorization: Bearer TOKEN"
```

- [ ] Register returns token
- [ ] Login returns token
- [ ] Verify returns user data
- [ ] Invalid credentials return error

### Workflow APIs

- [ ] GET /api/workflows returns array
- [ ] POST /api/workflows creates workflow
- [ ] GET /api/workflows/:id returns workflow
- [ ] PUT /api/workflows/:id updates workflow
- [ ] DELETE /api/workflows/:id removes workflow

### Execution APIs

- [ ] GET /api/executions returns history
- [ ] GET /api/executions/:executionId returns details
- [ ] POST /api/webhooks/trigger/:workflowId triggers workflow

---

## ⚙️ Backend Functionality Testing

### Database (MongoDB)

- [ ] MongoDB connection successful
- [ ] Users collection created
- [ ] Workflows collection created
- [ ] WorkflowRuns collection created
- [ ] Logs collection created
- [ ] Data persists after server restart

### Authentication

- [ ] Passwords hashed with bcrypt
- [ ] JWT tokens generated
- [ ] Token verification works
- [ ] Protected routes require auth
- [ ] Invalid tokens rejected

### Workflow Execution

- [ ] Manual trigger works
- [ ] Nodes execute in order
- [ ] **Run Command node:**
  - [ ] Executes shell commands
  - [ ] Returns output
  - [ ] Captures errors
- [ ] **Run Tests node:**
  - [ ] Runs test commands
  - [ ] Reports success/failure
- [ ] **Email node:**
  - [ ] Sends emails (if configured)
  - [ ] Uses correct SMTP settings
- [ ] **Discord node:**
  - [ ] Posts to Discord (if webhook configured)
- [ ] **IF node:**
  - [ ] Evaluates conditions
  - [ ] Returns true/false
- [ ] **Delay node:**
  - [ ] Waits specified time
- [ ] **MongoDB node:**
  - [ ] Saves data to database

### Error Handling

- [ ] Invalid login shows error
- [ ] Missing required fields show error
- [ ] Network errors caught
- [ ] Server errors return 500
- [ ] Validation errors return 400

---

## 🎨 UI/UX Testing

### Design

- [ ] Colors match specification
- [ ] Fonts are Inter/Poppins
- [ ] Rounded corners on cards
- [ ] Subtle shadows present
- [ ] Hover effects work
- [ ] Transitions smooth

### Responsive Design

- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768px)
- [ ] Mobile menu accessible
- [ ] Sidebar toggles on mobile

### User Experience

- [ ] Loading spinners show
- [ ] Success toasts appear
- [ ] Error messages clear
- [ ] Navigation intuitive
- [ ] Forms validate input
- [ ] Confirmations for deletions

---

## 🚀 Integration Testing

### GitHub Webhook (Optional - requires GitHub repo)

- [ ] Webhook URL generated
- [ ] Added to GitHub repo settings
- [ ] Push to repo triggers workflow
- [ ] Commit ID captured
- [ ] Branch name captured
- [ ] Repository name captured

### Email Integration (Optional - requires SMTP)

- [ ] .env configured with email settings
- [ ] Test email sends successfully
- [ ] Email arrives in inbox
- [ ] Subject correct
- [ ] Message body correct

### Discord Integration (Optional - requires webhook)

- [ ] Discord webhook URL configured
- [ ] Test message posts successfully
- [ ] Message appears in Discord channel
- [ ] Formatting correct

---

## 🔐 Security Testing

### Authentication

- [ ] Cannot access dashboard without login
- [ ] Token expires after time
- [ ] Logout clears token
- [ ] Cannot access other users' workflows
- [ ] Admin panel restricted to admins

### Data Validation

- [ ] SQL injection prevented (using Mongoose)
- [ ] XSS attacks prevented
- [ ] CSRF protection present
- [ ] Passwords not stored in plain text
- [ ] JWT secret in .env, not code

---

## 📊 Performance Testing

### Load Times

- [ ] Landing page loads < 2 seconds
- [ ] Dashboard loads < 3 seconds
- [ ] Workflow builder loads < 3 seconds
- [ ] API responses < 1 second

### Scalability

- [ ] Can create 10+ workflows
- [ ] Can handle 100+ executions
- [ ] Logs don't slow down with data
- [ ] Database queries optimized

---

## 🐛 Known Issues to Check

### Common Problems

- [ ] MongoDB not starting → Check service
- [ ] Port 3000 in use → Change PORT in .env
- [ ] npm install fails → Clear node_modules, retry
- [ ] Email not sending → Check Gmail app password
- [ ] Workflow not triggering → Check active status

---

## ✅ Final Verification

### Complete Flow Test

1. [ ] Register new account
2. [ ] Create workflow with 3+ nodes
3. [ ] Configure each node
4. [ ] Save & deploy workflow
5. [ ] Manually trigger workflow
6. [ ] View execution in history
7. [ ] Check logs for output
8. [ ] Verify success status
9. [ ] Update workflow
10. [ ] Delete workflow

### Documentation Test

- [ ] README.md complete
- [ ] QUICKSTART.md helpful
- [ ] INSTALLATION.md detailed
- [ ] PROJECT_SUMMARY.md accurate
- [ ] In-app documentation useful

---

## 🎉 Success Criteria

**Project is ready when:**

- ✅ All pages load without errors
- ✅ Can register and login
- ✅ Can create workflows visually
- ✅ Can save and deploy workflows
- ✅ Workflows execute successfully
- ✅ Logs display correctly
- ✅ MongoDB stores data
- ✅ Authentication works
- ✅ UI is professional and modern
- ✅ Documentation is complete

---

## 📝 Test Notes

**Date Tested:** ******\_\_\_******

**Tested By:** ******\_\_\_******

**Issues Found:**

---

---

---

**Overall Status:**

- [ ] All tests passed ✅
- [ ] Minor issues (note above) ⚠️
- [ ] Major issues (describe above) ❌

---

**For any issues, refer to:**

- README.md for setup help
- INSTALLATION.md for detailed steps
- Documentation page in the app
- Server console for error logs
