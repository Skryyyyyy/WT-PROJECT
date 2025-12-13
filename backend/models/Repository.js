const mongoose = require("mongoose");

// Load User model first to avoid MissingSchemaError
require("./User");

const repositorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      match: /^[a-zA-Z0-9-_. ]+$/,
    },
    fullName: {
      type: String,
      required: true,
      unique: true,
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
    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "private",
    },
    defaultBranch: {
      type: String,
      default: "main",
    },
    giteaId: {
      type: Number,
      default: null,
      sparse: true,
    },
    giteaOwner: {
      type: String,
      default: null,
    },
    giteaUrl: {
      type: String,
      default: null,
    },
    cloneUrl: {
      type: String,
      default: null,
    },
    sshUrl: {
      type: String,
      default: null,
    },
    isEmpty: {
      type: Boolean,
      default: true,
    },
    size: {
      type: Number,
      default: 0,
    },
    language: {
      type: String,
      default: null,
    },
    stars: {
      type: Number,
      default: 0,
    },
    forks: {
      type: Number,
      default: 0,
    },
    openIssues: {
      type: Number,
      default: 0,
    },
    settings: {
      hasIssues: {
        type: Boolean,
        default: true,
      },
      hasWiki: {
        type: Boolean,
        default: false,
      },
      hasProjects: {
        type: Boolean,
        default: false,
      },
      allowMergeCommits: {
        type: Boolean,
        default: true,
      },
      allowSquashMerge: {
        type: Boolean,
        default: true,
      },
      allowRebaseMerge: {
        type: Boolean,
        default: true,
      },
    },
    initialization: {
      withReadme: {
        type: Boolean,
        default: false,
      },
      gitignoreTemplate: {
        type: String,
        default: null,
      },
      licenseTemplate: {
        type: String,
        default: null,
      },
    },
    lastPushAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
repositorySchema.index({ ownerId: 1, name: 1 });
repositorySchema.index({ visibility: 1 });
repositorySchema.index({ createdAt: -1 });

// Pre-save middleware to generate fullName
repositorySchema.pre("save", async function (next) {
  if (this.isNew || this.isModified("name") || this.isModified("ownerId")) {
    const User = mongoose.model("User");
    const owner = await User.findById(this.ownerId);
    if (owner) {
      this.fullName = `${owner.username}/${this.name}`;
    }
  }
  next();
});

// Virtual for workflows
repositorySchema.virtual("workflows", {
  ref: "Workflow",
  localField: "_id",
  foreignField: "repoId",
});

module.exports = mongoose.model("Repository", repositorySchema);
