const mongoose = require("mongoose");

const workflowSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      maxlength: 500,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    repoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
      required: false,
    },
    trigger: {
      type: {
        type: String,
        enum: [
          "push",
          "commit",
          "pull_request",
          "tag",
          "manual",
          "schedule",
          "webhook",
        ],
        required: false,
      },
      branch: {
        type: String,
        default: null,
      },
      events: [
        {
          type: String,
        },
      ],
      schedule: {
        type: String,
        default: null,
      },
    },
    nodes: [
      {
        id: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          enum: [
            "trigger",
            "action",
            "condition",
            "integration",
            "webhook",
            "webhookTrigger",
            "sendEmail",
            "sendDiscord",
            "githubTrigger",
            "runCommand",
            "discord",
            "email",
            "slack",
          ],
          required: false,
        },
        name: {
          type: String,
          required: false,
        },
        config: {
          type: mongoose.Schema.Types.Mixed,
          default: {},
        },
        position: {
          x: Number,
          y: Number,
        },
      },
    ],
    edges: [
      {
        id: {
          type: String,
          required: true,
        },
        source: {
          type: String,
          required: true,
        },
        target: {
          type: String,
          required: true,
        },
        sourceHandle: String,
        targetHandle: String,
      },
    ],
    enabled: {
      type: Boolean,
      default: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    version: {
      type: Number,
      default: 1,
    },
    lastRunAt: {
      type: Date,
      default: null,
    },
    lastRunStatus: {
      type: String,
      enum: ["success", "failed", "running", "cancelled", null],
      default: null,
    },
    totalRuns: {
      type: Number,
      default: 0,
    },
    successfulRuns: {
      type: Number,
      default: 0,
    },
    failedRuns: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
workflowSchema.index({ ownerId: 1 });
workflowSchema.index({ repoId: 1 });
workflowSchema.index({ enabled: 1, active: 1 });
workflowSchema.index({ "trigger.type": 1 });
workflowSchema.index({ createdAt: -1 });

// Virtual for runs
workflowSchema.virtual("runs", {
  ref: "WorkflowRun",
  localField: "_id",
  foreignField: "workflowId",
});

module.exports = mongoose.model("Workflow", workflowSchema);
