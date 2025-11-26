const express = require("express");
const router = express.Router();
const WorkflowRun = require("../models/WorkflowRun");
const { authMiddleware } = require("../middleware/auth");

// Get all executions for user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const executions = await WorkflowRun.find()
      .populate("workflowId", "workflowName")
      .sort({ startTime: -1 })
      .limit(100);

    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single execution
router.get("/:executionId", authMiddleware, async (req, res) => {
  try {
    const execution = await WorkflowRun.findOne({
      executionId: req.params.executionId,
    }).populate("workflowId", "workflowName");

    if (!execution) {
      return res.status(404).json({ error: "Execution not found" });
    }

    res.json(execution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get executions for specific workflow
router.get("/workflow/:workflowId", authMiddleware, async (req, res) => {
  try {
    const executions = await WorkflowRun.find({
      workflowId: req.params.workflowId,
    })
      .sort({ startTime: -1 })
      .limit(50);

    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
