# Test Sample Code

This is a test file to verify Git push functionality.

## Sample JavaScript Code

```javascript
// Simple Hello World function
function helloWorld() {
  console.log("Hello from FlowBuilder!");
  return "Success";
}

// Test the function
helloWorld();
```

## Sample Workflow Configuration

```json
{
  "name": "Test Workflow",
  "trigger": "webhook",
  "nodes": [
    {
      "id": "1",
      "type": "webhook",
      "data": {
        "method": "POST",
        "path": "/test"
      }
    },
    {
      "id": "2",
      "type": "log",
      "data": {
        "message": "Webhook received successfully!"
      }
    }
  ]
}
```

---

**Pushed on:** November 26, 2025
**Repository:** project1
**Branch:** main
