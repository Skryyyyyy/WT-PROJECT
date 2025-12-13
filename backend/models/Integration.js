const mongoose = require("mongoose");

const integrationSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["discord", "slack", "email", "webhook", "custom"],
      required: true,
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    config: {
      webhook_url: {
        type: String,
      },
      channel: {
        type: String,
      },
      token: {
        type: String,
      },
      email: {
        type: String,
      },
      custom_headers: {
        type: Map,
        of: String,
      },
    },
    lastUsedAt: {
      type: Date,
      default: null,
    },
    usageCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
integrationSchema.index({ ownerId: 1 });
integrationSchema.index({ type: 1 });
integrationSchema.index({ enabled: 1 });

module.exports = mongoose.model("Integration", integrationSchema);
