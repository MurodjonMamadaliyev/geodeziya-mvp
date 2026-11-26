// Telegram contact-form backend
// Install: npm install express cors dotenv
// Run: node server.js

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json({ limit: "20kb" }));

// In production, set FRONTEND_ORIGIN to your website origin.
// Example: https://example.uz
const allowedOrigin = process.env.FRONTEND_ORIGIN;
if (allowedOrigin) {
  app.use(cors({ origin: allowedOrigin }));
} else {
  // Development only. Restrict this before deploying publicly.
  app.use(cors());
}

app.post("/api/contact", async (req, res) => {
  try {
    const { firstName, lastName, email, subject, message } = req.body || {};

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Telegram environment variables are missing.");
      return res.status(500).json({ message: "Server configuration is incomplete." });
    }

    // Escape Telegram HTML special characters from user-provided values.
    const esc = (value = "") =>
      String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const text =
      "<b>📩 New website inquiry</b>\n\n" +
      `<b>Name:</b> ${esc(firstName)} ${esc(lastName)}\n` +
      `<b>Email:</b> ${esc(email)}\n` +
      `<b>Request:</b> ${esc(subject || "Not specified")}\n\n` +
      `<b>Message:</b>\n${esc(message)}`;

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error("Telegram API error:", telegramResult);
      return res.status(502).json({ message: "Telegram could not accept the message. Please try again later." });
    }

    return res.json({ ok: true });
  } catch (error) {
    console.error("Contact endpoint error:", error);
    return res.status(500).json({ message: "An unexpected server error occurred." });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Contact backend is running on port ${port}`);
});
