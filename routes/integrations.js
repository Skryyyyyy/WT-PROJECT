const express = require("express");
const router = express.Router();
const Integration = require("../models/Integration");
const IntegrationService = require("../services/integrationService");
const { protect } = require("../middleware/auth");

// Get all integrations
router.get("/", protect, async (req, res) => {
  try {
    const integrations = await Integration.find({ ownerId: req.user.id });
    res.json(integrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create integration
router.post("/", protect, async (req, res) => {
  try {
    const integration = new Integration({
      ...req.body,
      ownerId: req.user.id,
    });
    await integration.save();
    res.status(201).json(integration);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update integration
router.put("/:id", protect, async (req, res) => {
  try {
    const integration = await Integration.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      req.body,
      { new: true }
    );
    if (!integration) {
      return res.status(404).json({ error: "Integration not found" });
    }
    res.json(integration);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete integration
router.delete("/:id", protect, async (req, res) => {
  try {
    const integration = await Integration.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.user.id,
    });
    if (!integration) {
      return res.status(404).json({ error: "Integration not found" });
    }
    res.json({ message: "Integration deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Test integration
router.post("/:id/test", protect, async (req, res) => {
  try {
    const result = await IntegrationService.testIntegration(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
