const nodemailer = require("nodemailer");
const axios = require("axios");
const Workflow = require("../models/Workflow");
const Log = require("../models/Log");

// Trigger workflows when a repository is created
async function triggerRepositoryCreatedWorkflows(repository, user) {
  try {
    console.log(`🔔 Repository created: ${repository.name}`);

    // Send email notification
    await sendRepositoryCreatedEmail(repository, user);

    // Send Discord notification
    await sendRepositoryCreatedDiscord(repository, user);

    // Log the automation
    await Log.create({
      level: "info",
      message: `Repository created automation triggered: ${repository.name}`,
      metadata: {
        repositoryId: repository._id,
        userId: user.id,
        repositoryName: repository.name,
      },
    });

    console.log(`✅ Automation completed for repository: ${repository.name}`);
  } catch (error) {
    console.error("Automation error:", error);
    await Log.create({
      level: "error",
      message: `Repository automation failed: ${error.message}`,
      metadata: { repositoryId: repository._id },
    });
  }
}

// Send email notification
async function sendRepositoryCreatedEmail(repository, user) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const emailContent = `
Hello ${user.username || user.email},

A new repository has been created:

📦 Repository Name: ${repository.name}
🔗 Full Name: ${repository.fullName}
📝 Description: ${repository.description || "No description provided"}
🔒 Visibility: ${repository.visibility}
🌿 Default Branch: ${repository.defaultBranch}
🔗 Clone URL: ${repository.cloneUrl}

You can start pushing code to this repository using:
git remote add origin ${repository.cloneUrl}
git push -u origin ${repository.defaultBranch}

Happy coding!

---
GitFlow Automator
    `.trim();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: `✅ Repository Created: ${repository.name}`,
      text: emailContent,
    });

    console.log(`📧 Email sent to ${user.email}`);
  } catch (error) {
    console.error("Email error:", error);
    // Don't throw, just log
  }
}

// Send Discord notification
async function sendRepositoryCreatedDiscord(repository, user) {
  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl || webhookUrl.includes("your-webhook-url")) {
      console.log("⚠️ Discord webhook not configured, skipping");
      return;
    }

    const message = {
      embeds: [
        {
          title: "🎉 New Repository Created!",
          color: 5814783, // Green color
          fields: [
            {
              name: "📦 Repository",
              value: repository.fullName,
              inline: true,
            },
            {
              name: "👤 Owner",
              value: user.username || user.email,
              inline: true,
            },
            {
              name: "🔒 Visibility",
              value: repository.visibility,
              inline: true,
            },
            {
              name: "📝 Description",
              value: repository.description || "No description",
              inline: false,
            },
            {
              name: "🔗 Clone URL",
              value: `\`${repository.cloneUrl}\``,
              inline: false,
            },
            {
              name: "🌿 Default Branch",
              value: repository.defaultBranch,
              inline: true,
            },
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "GitFlow Automator",
          },
        },
      ],
    };

    await axios.post(webhookUrl, message);

    console.log(`💬 Discord notification sent`);
  } catch (error) {
    console.error("Discord error:", error);
    // Don't throw, just log
  }
}

module.exports = {
  triggerRepositoryCreatedWorkflows,
  sendRepositoryCreatedEmail,
  sendRepositoryCreatedDiscord,
};
