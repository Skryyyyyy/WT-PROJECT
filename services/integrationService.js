const Integration = require("../models/Integration");
const axios = require("axios");
const nodemailer = require("nodemailer");

class IntegrationService {
  // Discord
  static async sendDiscord(integrationId, message, context = {}) {
    const integration = await Integration.findById(integrationId);
    if (!integration || integration.type !== "discord") {
      throw new Error("Discord integration not found");
    }

    const payload = {
      content: this.replacePlaceholders(message, context),
      username: integration.config.username || "GitFlow Automator",
      avatar_url: integration.config.avatar_url,
    };

    await axios.post(integration.config.webhook_url, payload);

    integration.lastUsed = new Date();
    integration.usageCount += 1;
    await integration.save();
  }

  // Slack
  static async sendSlack(integrationId, message, context = {}) {
    const integration = await Integration.findById(integrationId);
    if (!integration || integration.type !== "slack") {
      throw new Error("Slack integration not found");
    }

    const payload = {
      text: this.replacePlaceholders(message, context),
      channel: integration.config.channel || "#general",
    };

    await axios.post(integration.config.webhook_url, payload);

    integration.lastUsed = new Date();
    integration.usageCount += 1;
    await integration.save();
  }

  // Email
  static async sendEmail(integrationId, to, subject, body, context = {}) {
    const integration = await Integration.findById(integrationId);
    if (!integration || integration.type !== "email") {
      throw new Error("Email integration not found");
    }

    const transporter = nodemailer.createTransporter({
      host: integration.config.smtp_host,
      port: integration.config.smtp_port,
      secure: integration.config.smtp_secure,
      auth: {
        user: integration.config.smtp_user,
        pass: integration.config.smtp_password,
      },
    });

    await transporter.sendMail({
      from: integration.config.from_email,
      to,
      subject: this.replacePlaceholders(subject, context),
      text: this.replacePlaceholders(body, context),
      html: this.replacePlaceholders(body, context),
    });

    integration.lastUsed = new Date();
    integration.usageCount += 1;
    await integration.save();
  }

  // Custom webhook
  static async triggerWebhook(integrationId, payload, context = {}) {
    const integration = await Integration.findById(integrationId);
    if (!integration || integration.type !== "webhook") {
      throw new Error("Webhook integration not found");
    }

    const config = integration.config;
    const headers = config.headers || {};

    if (config.token) {
      headers.Authorization = `Bearer ${config.token}`;
    }

    const response = await axios({
      method: config.method || "POST",
      url: config.webhook_url,
      headers,
      data: payload,
    });

    integration.lastUsed = new Date();
    integration.usageCount += 1;
    await integration.save();

    return response.data;
  }

  // Test integration
  static async testIntegration(integrationId) {
    const integration = await Integration.findById(integrationId);
    if (!integration) {
      throw new Error("Integration not found");
    }

    const testMessage = "🧪 Test message from GitFlow Automator";

    switch (integration.type) {
      case "discord":
        await this.sendDiscord(integrationId, testMessage);
        break;
      case "slack":
        await this.sendSlack(integrationId, testMessage);
        break;
      case "email":
        await this.sendEmail(
          integrationId,
          integration.ownerId.email,
          "Test Email",
          testMessage
        );
        break;
      case "webhook":
        await this.triggerWebhook(integrationId, { test: true });
        break;
      default:
        throw new Error(`Unknown integration type: ${integration.type}`);
    }

    return { success: true, message: "Test successful" };
  }

  // Helper: Replace {{placeholders}} in strings
  static replacePlaceholders(text, context) {
    if (!text) return "";

    return text.replace(/\{\{(.+?)\}\}/g, (match, key) => {
      const value = this.getNestedValue(context, key.trim());
      return value !== undefined ? value : match;
    });
  }

  // Helper: Get nested value from object
  static getNestedValue(obj, path) {
    return path.split(".").reduce((curr, prop) => curr?.[prop], obj);
  }
}

module.exports = IntegrationService;
