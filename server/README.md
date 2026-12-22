# Arrowspace form server

Receives the **Contact** and **Quote** forms and emails them to the sales desk. It also serves the built website, so one address covers both the site and the API.

## One-time setup

1. Copy `.env.example` to `.env` (in the project root) and fill in:
   - `SMTP_USER` / `SMTP_PASS`: the mailbox that sends the email.
     Gmail needs an **App password** (Google Account > Security > 2-Step Verification > App passwords), not the normal password.
   - `MAIL_TO`: where inquiries arrive.
2. Check it without sending anything: set `MAIL_DRY_RUN=true`, run the server, submit a form. The email is printed in the console.

## Run it

```powershell
npm run build      # builds the website into dist/
npm run server     # starts http://localhost:8787 (site + API)
ngrok http 8787    # in a second terminal: gives a public https address
```

Open the ngrok address and use the forms. `http://localhost:8787/api/health` shows whether mail is configured.

## While developing the website

`npm run dev` (port 3000) forwards `/api` to the server on 8787, so run `npm run server` beside it.

## What it protects against

- Fields are length-limited and checked again on the server; line breaks are stripped from subject and name (no header injection).
- Quote files: one file, 20 MB at most (`MAX_FILE_MB`), PDF/DWG/DXF/ZIP/Excel/Word only.
- Limit of 6 submissions per visitor per 10 minutes (`RATE_LIMIT`).
- A hidden "website" field that bots fill in; those submissions are silently dropped.

If the server can't be reached or mail isn't configured, the forms show the visitor Gmail, Outlook, Copy and "open my email app" options instead of a false "sent".
