const express = require("express");
const router = express.Router();
const Workflow = require("../models/Workflow");
const { authMiddleware } = require("../middleware/auth");
const crypto = require("crypto");

// Get all workflows for user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const workflows = await Workflow.find({ userId: req.userId }).sort({
      updatedAt: -1,
    });
    res.json(workflows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single workflow
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!workflow) {
      return res.status(404).json({ error: "Workflow not found" });
    }

    res.json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new workflow
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { workflowName, description, nodes, connections } = req.body;

    // Generate unique webhook URL
    const webhookUrl = crypto.randomBytes(16).toString("hex");

    const workflow = new Workflow({
      userId: req.userId,
      workflowName,
      description,
      nodes: nodes || [],
      connections: connections || [],
      webhookUrl,
    });

    await workflow.save();
    res.status(201).json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update workflow
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { workflowName, description, nodes, connections, status } = req.body;

    const workflow = await Workflow.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        workflowName,
        description,
        nodes,
        connections,
        status,
        updatedAt: Date.now(),
      },
      { new: true }
    );

    if (!workflow) {
      return res.status(404).json({ error: "Workflow not found" });
    }

    res.json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete workflow
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const workflow = await Workflow.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!workflow) {
      return res.status(404).json({ error: "Workflow not found" });
    }

    res.json({ message: "Workflow deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
