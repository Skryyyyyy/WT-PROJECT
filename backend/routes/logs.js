const express = require("express");
const router = express.Router();
const Log = require("../models/Log");
const { authMiddleware } = require("../middleware/auth");

// Get logs for execution
router.get("/:executionId", authMiddleware, async (req, res) => {
  try {
    const logs = await Log.find({ executionId: req.params.executionId }).sort({
      timestamp: 1,
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all recent logs
router.get("/", authMiddleware, async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 }).limit(200);

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
