
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed." });
  }

  try {
    const { firstName, lastName, email, subject, message } = req.body || {};

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Telegram environment variables are missing.");
      return res.status(500).json({
        message: "Server configuration is incomplete.",
      });
    }

    const esc = (value = "") =>
      String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const text =
      "<b>📩 New website inquiry</b>\n\n" +
      `<b>Name:</b> ${esc(firstName)} ${esc(lastName)}\n` +
      `<b>Email:</b> ${esc(email)}\n` +
      `<b>Request:</b> ${esc(subject || "Not specified")}\n\n` +
      `<b>Message:</b>\n${esc(message)}`;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error("Telegram API error:", result);
      return res.status(502).json({
        message: "Telegram could not accept the message.",
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Contact endpoint error:", error);

    return res.status(500).json({
      message: "An unexpected server error occurred.",
    });
  }
}