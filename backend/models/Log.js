const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workflow",
      default: null,
    },
    runId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkflowRun",
      default: null,
    },
    level: {
      type: String,
      enum: ["info", "warn", "error", "debug"],
      default: "info",
    },
    message: {
      type: String,
      required: true,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    source: {
      type: String,
      default: "system",
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
logSchema.index({ userId: 1, createdAt: -1 });
logSchema.index({ workflowId: 1, createdAt: -1 });
logSchema.index({ runId: 1, createdAt: -1 });
logSchema.index({ level: 1 });
logSchema.index({ timestamp: -1 });

module.exports = mongoose.model("Log", logSchema);
