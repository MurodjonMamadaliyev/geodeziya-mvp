# Giodeziya MVP

React frontend for the Geodesy and Geoinformatics website.

## Local development

```bash
npm install
npm start
```

Copy `.env.example` to `.env` and set `TELEGRAM_BOT_TOKEN` and
`TELEGRAM_CHAT_ID`. Run the contact backend in a second terminal:

```bash
npm run server
```

For a VPS, use PM2 so the backend continues running after terminal or server restarts:

```bash
npm install -g pm2
pm2 start src/pages/Contact/server.js --name giodeziya-api
pm2 startup
pm2 save
```

Revoke any Telegram bot token that was committed or exposed in an earlier `.env`
file, create a new token in BotFather, and use the new value only in environment variables.

## Vercel deployment

`vercel.json` configures client-side routes. `API/contact.js` provides the
`/api/contact` serverless endpoint.

Add these Vercel environment variables:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `FRONTEND_ORIGIN` (optional final website URL)

Redeploy after changing environment variables. The frontend and API use the
same domain, so no separate frontend API URL is required.
