# 🎯 MongoDB Compass - Quick Reference Card

**Connection String:** `mongodb://localhost:27017`

---

## 🚀 Quick Start

1. **Launch Compass:** Search "MongoDB Compass" in Windows Start Menu
2. **Connect:** Enter `mongodb://localhost:27017` and click "Connect"
3. **View Database:** Click `gitflow_automator` in left sidebar

---

## 📊 Collections Overview

| Collection       | Description          | Example Use                            |
| ---------------- | -------------------- | -------------------------------------- |
| **users**        | User accounts        | Find user by email, view all users     |
| **workflows**    | Workflow definitions | Check workflow nodes, view connections |
| **workflowruns** | Execution history    | Monitor runs, check status             |
| **logs**         | Detailed log entries | Debug failures, view execution logs    |

---

## 🔍 Essential Queries

### Find User by Email:

```javascript
{ "email": "user@example.com" }
```

### Find Active Workflows:

```javascript
{ "isActive": true }
```

### Find Failed Executions:

```javascript
{ "status": "failed" }
```

### Find Recent Executions (Last 24h):

```javascript
{
  "startTime": {
    $gte: new Date(Date.now() - 86400000)
  }
}
```

### Find Workflows Using Specific Node Type:

```javascript
{
  "nodes": {
    $elemMatch: { "type": "githubTrigger" }
  }
}
```

---

## ⚡ Common Tasks

### View All Documents:

1. Click collection name
2. Documents appear in center panel
3. Use pagination at bottom

### Filter Documents:

1. Click "Filter" button
2. Enter query (see examples above)
3. Press Enter

### Edit Document:

1. Click on document
2. Click pencil icon (Edit)
3. Modify fields
4. Click "Update"

### Delete Document:

1. Hover over document
2. Click trash icon
3. Confirm deletion

---

## 🛠️ Keyboard Shortcuts

- `Ctrl + K` - Focus filter bar
- `Ctrl + R` - Refresh collection
- `Ctrl + S` - Save document
- `Ctrl + F` - Find in document

---

## 📈 Monitoring Workflow Execution

### Watch Executions Live:

1. Keep Compass open
2. Select `workflowruns` collection
3. Click refresh icon after running workflow
4. View new execution documents

### Check Logs for Errors:

1. Select `logs` collection
2. Filter: `{ "level": "error" }`
3. View error messages and timestamps

---

## 🐛 Debugging Tips

### Check MongoDB Service:

```powershell
Get-Service MongoDB
net start MongoDB
```

### Verify Connection:

```powershell
netstat -an | findstr 27017
```

### Database Not Showing?

- Register a user in the app first
- Refresh Compass (click refresh icon)
- Database appears after first document is inserted

---

## 💡 Pro Tips

✅ **Bookmark Queries:** Save frequently used filters
✅ **Export Data:** Use "Export Collection" for backups
✅ **Schema View:** Click "Schema" tab to see field types
✅ **Aggregations:** Use "Aggregations" tab for complex queries
✅ **Indexes:** Create indexes on frequently queried fields

---

## 🔗 Related Documentation

- **[Complete MongoDB Compass Guide](MONGODB_COMPASS_GUIDE.md)** - Detailed tutorial
- **[Installation Guide](INSTALLATION.md)** - Setup instructions
- **[Quick Start](QUICKSTART.md)** - Get started fast

---

**MongoDB Compass** makes database management visual and intuitive! 🎨

For detailed documentation, see **[MONGODB_COMPASS_GUIDE.md](MONGODB_COMPASS_GUIDE.md)**
