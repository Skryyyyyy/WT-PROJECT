require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const cron = require("node-cron");

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3001",
      "http://localhost:3000",
      "http://127.0.0.1:3001",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve React build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client/build")));
}

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    initializeScheduler();
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Import Routes
const authRoutes = require("./routes/auth");
const workflowRoutes = require("./routes/workflows");
const executionRoutes = require("./routes/executions");
const webhookRoutes = require("./routes/webhooks");
const logsRoutes = require("./routes/logs");
const settingsRoutes = require("./routes/settings");
const repositoryRoutes = require("./routes/repositories");
const integrationRoutes = require("./routes/integrations");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/workflows", workflowRoutes);
app.use("/api/executions", executionRoutes);
app.use("/api/webhooks", webhookRoutes);
app.use("/api/logs", logsRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/repositories", repositoryRoutes);
app.use("/api/integrations", integrationRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

// Serve React app in production
if (process.env.NODE_ENV === "production") {
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client/build", "index.html"));
  });
}

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Workflow Scheduler
function initializeScheduler() {
  const Workflow = require("./models/Workflow");

  // Check for scheduled workflows every minute
  cron.schedule("* * * * *", async () => {
    try {
      const workflows = await Workflow.find({ enabled: true });
      const now = new Date();

      workflows.forEach(async (workflow) => {
        const scheduleNode = workflow.nodes?.find(
          (n) => n.data?.type === "schedule"
        );
        if (scheduleNode) {
          const config = scheduleNode.data.config || {};
          const cronExpression = config.schedule || "0 * * * *";

          // Simple cron matching (enhance as needed)
          const shouldRun = checkCronExpression(cronExpression, now);
          if (shouldRun) {
            console.log(`⏰ Running scheduled workflow: ${workflow.name}`);
            // Trigger workflow execution here
            const workflowExecutor = require("./services/workflowExecutor");
            await workflowExecutor.execute(workflow);
          }
        }
      });
    } catch (error) {
      console.error("Scheduler error:", error);
    }
  });

  console.log("⏰ Workflow scheduler initialized");
}

function checkCronExpression(expression, date) {
  // Basic cron check - returns true on hour boundaries for simplicity
  // In production, use a proper cron parser
  return date.getMinutes() === 0;
}

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 GitFlow Automator running on http://localhost:${PORT}`);
});
