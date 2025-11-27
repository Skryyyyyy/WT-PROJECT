const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/auth");
const giteaService = require("../services/giteaService");
const Repository = require("../models/Repository");

// Get all repositories for authenticated user
router.get("/", authMiddleware, async (req, res) => {
  try {
    // Get repos from MongoDB (synced from Gitea)
    const repos = await Repository.find({ ownerId: req.user.id }).sort({
      updatedAt: -1,
    });

    res.json({
      success: true,
      count: repos.length,
      repositories: repos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Sync repositories from Gitea
router.post("/sync", authMiddleware, async (req, res) => {
  try {
    // Get repos from Gitea
    const giteaResult = await giteaService.getRepositories();

    if (!giteaResult.success) {
      return res.status(500).json({
        success: false,
        error: "Failed to fetch repositories from Gitea",
      });
    }

    const giteaRepos = giteaResult.data;
    let syncedCount = 0;

    // Sync each repository to MongoDB
    for (const giteaRepo of giteaRepos) {
      await Repository.findOneAndUpdate(
        { giteaId: giteaRepo.id },
        {
          name: giteaRepo.name,
          fullName: giteaRepo.full_name,
          description: giteaRepo.description || "",
          ownerId: req.user.id,
          giteaId: giteaRepo.id,
          giteaOwner: giteaRepo.owner.login,
          language: giteaRepo.language || "",
          isPrivate: giteaRepo.private,
          stars: giteaRepo.stars_count || 0,
          forks: giteaRepo.forks_count || 0,
          watchers: giteaRepo.watchers_count || 0,
          openIssues: giteaRepo.open_issues_count || 0,
          cloneUrl: giteaRepo.clone_url,
          sshUrl: giteaRepo.ssh_url,
          htmlUrl: giteaRepo.html_url,
          defaultBranch: giteaRepo.default_branch || "main",
          size: giteaRepo.size || 0,
          lastPushedAt: giteaRepo.updated_at,
        },
        { upsert: true, new: true }
      );
      syncedCount++;
    }

    res.json({
      success: true,
      message: `Synced ${syncedCount} repositories`,
      count: syncedCount,
    });
  } catch (error) {
    console.error("Sync error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Create new repository
router.post("/", authMiddleware, async (req, res) => {
  try {
    console.log("Creating repository:", req.body);
    console.log("User from auth:", req.user);

    const { name, description, isPrivate, autoInit } = req.body;

    // Validate input
    if (!name) {
      return res.status(400).json({
        success: false,
        error: "Repository name is required",
      });
    }

    // Try to create in Gitea if configured
    let giteaData = null;
    if (process.env.GITEA_URL && process.env.GITEA_API_TOKEN) {
      try {
        const giteaResult = await giteaService.createRepository({
          name,
          description,
          private: isPrivate || false,
          autoInit: autoInit !== false,
        });

        if (giteaResult.success) {
          giteaData = giteaResult.data;
        }
      } catch (giteaError) {
        console.warn(
          "Gitea not configured, creating repo in MongoDB only:",
          giteaError.message
        );
      }
    }

    // Save to MongoDB (with or without Gitea data)
    const User = require("../models/User");
    const currentUser = await User.findById(req.user.id);
    const username = currentUser?.username || "user";

    const repository = new Repository({
      name,
      fullName: giteaData?.full_name || `${username}/${name}`,
      description: description || "",
      ownerId: req.user.id,
      giteaId: giteaData?.id || null,
      giteaOwner: giteaData?.owner?.login || username,
      giteaRepoUrl: giteaData?.html_url || null,
      language: giteaData?.language || "",
      visibility: isPrivate ? "private" : "public",
      cloneUrl:
        giteaData?.clone_url || `http://localhost:3000/${username}/${name}.git`,
      sshUrl:
        giteaData?.ssh_url || `git@localhost:2222:${username}/${name}.git`,
      defaultBranch: giteaData?.default_branch || "main",
      settings: {
        hasIssues: true,
        hasWiki: false,
        hasPullRequests: true,
      },
      initialization: {
        withReadme: autoInit !== false,
        withGitignore: false,
        withLicense: null,
      },
    });

    await repository.save();
    console.log("Repository saved:", repository._id);

    // Trigger automation workflow for repository creation
    try {
      const {
        triggerRepositoryCreatedWorkflows,
      } = require("../services/automationService");
      await triggerRepositoryCreatedWorkflows(repository, req.user);
    } catch (automationError) {
      console.error("Automation trigger error:", automationError.message);
      // Don't fail the repo creation if automation fails
    }

    res.status(201).json({
      success: true,
      message: "Repository created successfully",
      data: repository,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository details
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    res.json({
      success: true,
      data: repository,
    });
  } catch (error) {
    console.error("Error fetching repository:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Delete repository
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    // Delete from Gitea
    const giteaResult = await giteaService.deleteRepository(
      repository.giteaOwner,
      repository.name
    );

    if (!giteaResult.success) {
      return res.status(500).json({
        success: false,
        error: giteaResult.error,
      });
    }

    // Delete from MongoDB
    await Repository.deleteOne({ _id: req.params.id });

    res.json({
      success: true,
      message: "Repository deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository commits
router.get("/:id/commits", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    const branch = req.query.branch || repository.defaultBranch;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;

    console.log("Fetching commits:", {
      giteaOwner: repository.giteaOwner,
      name: repository.name,
      branch: branch,
    });

    // Get commits from Gitea
    const commitsResult = await giteaService.getCommits(
      repository.giteaOwner,
      repository.name,
      branch,
      page,
      limit
    );

    if (!commitsResult.success) {
      return res.status(500).json({
        success: false,
        error: commitsResult.error,
      });
    }

    res.json({
      success: true,
      data: commitsResult.data,
      repository: {
        id: repository._id,
        name: repository.name,
        branch: branch,
      },
    });
  } catch (error) {
    console.error("Error in commits route:", error.message);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository branches
router.get("/:id/branches", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    // Get branches from Gitea
    const branchesResult = await giteaService.getBranches(
      repository.giteaOwner,
      repository.name
    );

    if (!branchesResult.success) {
      return res.status(500).json({
        success: false,
        error: branchesResult.error,
      });
    }

    res.json({
      success: true,
      data: branchesResult.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Create webhook for repository
router.post("/:id/webhook", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    const webhookUrl = `${
      process.env.APP_URL || "http://localhost:3000"
    }/api/webhook/gitea`;

    // Create webhook in Gitea
    const webhookResult = await giteaService.createWebhook(
      repository.giteaOwner,
      repository.name,
      webhookUrl
    );

    if (!webhookResult.success) {
      return res.status(500).json({
        success: false,
        error: webhookResult.error,
      });
    }

    // Update repository in MongoDB
    repository.webhookId = webhookResult.data.id;
    repository.webhookActive = true;
    await repository.save();

    res.json({
      success: true,
      message: "Webhook created successfully",
      data: webhookResult.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository commits
router.get("/:id/commits", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    const User = require("../models/User");
    const owner = await User.findById(repository.ownerId);
    const result = await giteaService.getCommits(
      owner.username,
      repository.name,
      repository.defaultBranch || "master"
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository file tree
router.get("/:id/contents", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    const User = require("../models/User");
    const owner = await User.findById(repository.ownerId);
    const path = req.query.path || "";

    const result = await giteaService.getContents(
      owner.username,
      repository.name,
      path
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get repository branches
router.get("/:id/branches", authMiddleware, async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        error: "Repository not found",
      });
    }

    const User = require("../models/User");
    const owner = await User.findById(repository.ownerId);
    const result = await giteaService.getBranches(
      owner.username,
      repository.name
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Test Gitea connection
router.get("/test/connection", authMiddleware, async (req, res) => {
  try {
    const result = await giteaService.testConnection();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
