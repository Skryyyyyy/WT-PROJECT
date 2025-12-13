const express = require("express");
const router = express.Router();
const Workflow = require("../models/Workflow");
const { authMiddleware } = require("../middleware/auth");
const crypto = require("crypto");

// Get all workflows for user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId || req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({ error: "User authentication required" });
    }

    // Convert string to ObjectId for query
    const mongoose = require("mongoose");
    const userObjectId = new mongoose.Types.ObjectId(userId);

    const workflows = await Workflow.find({ userId: userObjectId }).sort({
      updatedAt: -1,
    });
    res.json(workflows);
  } catch (error) {
    console.error("Error fetching workflows:", error);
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
    const {
      name,
      workflowName,
      description,
      nodes,
      connections,
      edges,
      isActive,
    } = req.body;
    const userId = req.userId || req.user?.id;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    // Generate unique webhook URL
    const webhookUrl = crypto.randomBytes(16).toString("hex");

    const mongoose = require("mongoose");
    const userObjectId = new mongoose.Types.ObjectId(userId);

    const workflow = new Workflow({
      userId: userObjectId,
      ownerId: userObjectId,
      name: name || workflowName || "Untitled Workflow",
      description: description || "",
      nodes: nodes || [],
      edges: edges || connections || [],
      connections: connections || edges || [],
      webhookUrl,
      isActive: isActive !== false,
    });

    await workflow.save();
    res.status(201).json(workflow);
  } catch (error) {
    console.error("Error creating workflow:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Update workflow
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { workflowName, description, nodes, connections, status } = req.body;
    const userId = req.userId || req.user?.id;

    const mongoose = require("mongoose");
    const userObjectId = new mongoose.Types.ObjectId(userId);

    const workflow = await Workflow.findOneAndUpdate(
      { _id: req.params.id, userId: userObjectId },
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
