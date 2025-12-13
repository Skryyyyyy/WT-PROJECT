const mongoose = require("mongoose");

const workflowRunSchema = new mongoose.Schema(
  {
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workflow",
      required: true,
    },
    repoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
      required: true,
    },
    triggeredBy: {
      type: String,
      required: true,
    },
    trigger: {
      type: {
        type: String,
        required: true,
      },
      event: {
        type: String,
      },
      branch: {
        type: String,
      },
      commit: {
        sha: String,
        message: String,
        author: String,
      },
    },
    status: {
      type: String,
      enum: ["queued", "running", "success", "failed", "cancelled"],
      default: "queued",
    },
    startedAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    duration: {
      type: Number,
      default: 0,
    },
    steps: [
      {
        nodeId: {
          type: String,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          required: true,
        },
        status: {
          type: String,
          enum: ["pending", "running", "success", "failed", "skipped"],
          default: "pending",
        },
        startedAt: {
          type: Date,
        },
        completedAt: {
          type: Date,
        },
        duration: {
          type: Number,
          default: 0,
        },
        output: {
          type: mongoose.Schema.Types.Mixed,
        },
        error: {
          type: String,
        },
        logs: [
          {
            timestamp: {
              type: Date,
              default: Date.now,
            },
            level: {
              type: String,
              enum: ["info", "warn", "error", "debug"],
            },
            message: {
              type: String,
            },
          },
        ],
      },
    ],
    error: {
      type: String,
      default: null,
    },
    logs: [
      {
        timestamp: {
          type: Date,
          default: Date.now,
        },
        level: {
          type: String,
          enum: ["info", "warn", "error", "debug"],
        },
        message: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
workflowRunSchema.index({ workflowId: 1, createdAt: -1 });
workflowRunSchema.index({ repoId: 1, createdAt: -1 });
workflowRunSchema.index({ status: 1 });
workflowRunSchema.index({ createdAt: -1 });

module.exports = mongoose.model("WorkflowRun", workflowRunSchema);
