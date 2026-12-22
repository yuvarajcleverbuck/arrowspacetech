// Arrowspace Technology: receives the Contact and Quote forms and emails them to the sales desk.
// Also serves the built website (the `dist` folder), so one address covers site and API.
import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import multer from 'multer';
import nodemailer from 'nodemailer';
import { rateLimit } from 'express-rate-limit';

const env = process.env;
const PORT = Number(env.PORT) || 8787;
const MAIL_TO = env.MAIL_TO || 'sales@arrowspace.com';
const MAX_FILE_MB = Number(env.MAX_FILE_MB) || 20; // most email providers stop at about 25 MB in total
const DRY_RUN = env.MAIL_DRY_RUN === 'true';
const AUTO_REPLY = env.AUTO_REPLY !== 'false'; // set AUTO_REPLY=false to stop acknowledging visitors
const COMPANY_PHONE = env.COMPANY_PHONE || '+1 (813) 810-1331';
const AUTO_REPLY_DAILY_CAP = Number(env.AUTO_REPLY_DAILY_CAP) || 100;
const CORS_ORIGINS = (env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const ALLOWED_EXTENSIONS = ['.pdf', '.dwg', '.dxf', '.zip', '.xlsx', '.doc', '.docx'];
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
// The logo is attached inside the email (shown in the header), so it works without hosting it anywhere.
const LOGO_FILE = path.join(ROOT, 'public', 'assets', 'aistudio', 'arrowspace-logo.png');
const LOGO = fs.existsSync(LOGO_FILE) ? { filename: 'arrowspace-logo.png', path: LOGO_FILE, cid: 'arrowspace-logo', contentDisposition: 'inline' } : null;
const logoHtml = LOGO
  ? '<div style="background:#fff;padding:16px 24px;border-bottom:1px solid #E2E8F0"><img src="cid:arrowspace-logo" alt="Arrowspace Technology" width="190" style="display:block;width:190px;height:auto;border:0"></div>'
  : '';

const smtpReady = Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
const transport = smtpReady
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT) || 587,
      secure: env.SMTP_SECURE === 'true', // true for port 465, false for 587
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    })
  : null;
const FROM = env.MAIL_FROM || (env.SMTP_USER ? `"Arrowspace Website" <${env.SMTP_USER}>` : 'website@localhost');

const app = express();
app.set('trust proxy', 1); // behind ngrok or another proxy, so rate limits see the visitor's address
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// Only needed if the website itself is hosted on a different address than this server.
app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && CORS_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: '100kb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_MB * 1024 * 1024, files: 1, fields: 20 },
});

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: Number(env.RATE_LIMIT) || 6,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'too_many_requests' },
});

// ---------- helpers ----------
const clean = (value, max = 200) => String(value ?? '').replace(/[\r\n\u0000]+/g, ' ').trim().slice(0, max); // single-line fields
const cleanText = (value, max = 5000) => String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max); // messages keep line breaks
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const when = () =>
  new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' }) + ' ET';

// kind: "Quote request" or "Inquiry"; rows: short facts; note: [label, long text]
const render = ({ kind, headline, rows, note, replyTo, attachmentName, preview }) => {
  const facts = rows.filter(([, v]) => v && v !== '-');
  const text = [
    `${kind}: ${headline}`,
    '',
    ...facts.map(([k, v]) => `${k}: ${v}`),
    attachmentName ? `Attachment: ${attachmentName}` : '',
    '',
    `${note[0]}:`,
    note[1],
    '',
    `Reply to this email to answer ${replyTo}. Received ${when()}.`,
  ].filter((line, i, all) => line !== '' || all[i - 1] !== '').join('\n');

  const rowHtml = facts
    .map(
      ([k, v]) =>
        `<tr><td style="padding:7px 18px 7px 0;color:#667487;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:7px 0;color:#142D49;font-size:14px;font-weight:600">${escapeHtml(v)}</td></tr>`,
    )
    .join('');
  // The grey line shown after the subject in the inbox list
  const preheader = `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F1F5F9">${escapeHtml(preview || headline)}${'&zwnj;&nbsp;'.repeat(40)}</div>`;
  const html = `${preheader}<div style="background:#F1F5F9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:620px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">
  ${logoHtml}
  <div style="background:#142D49;padding:18px 24px">
    <div style="color:#6FD3F5;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700">Arrowspace Technology &middot; Website</div>
    <div style="color:#fff;font-size:20px;font-weight:700;margin-top:6px">New ${escapeHtml(kind.toLowerCase())}</div>
    <div style="color:#BFD3E6;font-size:14px;margin-top:4px">${escapeHtml(headline)}</div>
  </div>
  <div style="padding:20px 24px 8px"><table style="border-collapse:collapse;width:100%">${rowHtml}</table></div>
  ${attachmentName ? `<div style="margin:6px 24px 0;padding:10px 14px;background:#EAF3FB;border-radius:8px;color:#142D49;font-size:13px">&#128206; Attached: <strong>${escapeHtml(attachmentName)}</strong></div>` : ''}
  <div style="padding:18px 24px 6px">
    <div style="color:#667487;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px">${escapeHtml(note[0])}</div>
    <div style="border-left:3px solid #2563A6;background:#F8FAFC;padding:12px 16px;color:#263445;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(note[1])}</div>
  </div>
  <div style="padding:20px 24px 24px">
    <a href="mailto:${escapeHtml(replyTo)}" style="display:inline-block;background:#2563A6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:11px 22px;border-radius:8px">Reply to ${escapeHtml(replyTo)}</a>
    <div style="color:#8A97A8;font-size:12px;margin-top:14px">Received ${escapeHtml(when())}. Pressing Reply in your mail app also goes straight to the sender.</div>
  </div>
</div></div>`;
  return { text, html };
};

async function deliver({ subject, replyTo, attachment, ackName: _a, ackLines: _l, ...content }) {
  const body = render({ ...content, replyTo, attachmentName: attachment?.filename });
  const id = crypto.randomBytes(3).toString('hex');
  if (DRY_RUN) {
    console.log(`\n[dry run ${id}] would send to ${MAIL_TO}\nSubject: ${subject}\nReply-To: ${replyTo}\n${body.text}${attachment ? `\n(file: ${attachment.filename}, ${attachment.content.length} bytes)` : ''}\n`);
    if (env.MAIL_PREVIEW_DIR) fs.writeFileSync(path.join(env.MAIL_PREVIEW_DIR, `mail-${id}.html`), LOGO ? body.html.replace('cid:arrowspace-logo', `data:image/png;base64,${fs.readFileSync(LOGO_FILE).toString('base64')}`) : body.html); // lets you look at the email in a browser
    return id;
  }
  if (!transport) throw Object.assign(new Error('mail_not_configured'), { code: 'mail_not_configured' });
  await transport.sendMail({
    from: FROM,
    to: MAIL_TO,
    replyTo,
    subject,
    text: body.text,
    html: body.html,
    attachments: [...(LOGO ? [LOGO] : []), ...(attachment ? [attachment] : [])],
  });
  console.log(`[mail ${id}] sent: ${subject}`);
  return id;
}

// ---------- acknowledgement to the visitor ----------
// Guards, because anyone can type someone else's address into a form: sent only after the team email
// succeeded, once per address per hour, and never more than a daily total.
const recentAcks = new Map();
let ackDay = '';
let ackCount = 0;

async function sendAutoReply({ replyTo, ackName, ackLines, kind }) {
  if (!AUTO_REPLY) return;
  const key = replyTo.toLowerCase();
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  if (today !== ackDay) { ackDay = today; ackCount = 0; }
  if (ackCount >= AUTO_REPLY_DAILY_CAP || now - (recentAcks.get(key) || 0) < 60 * 60 * 1000) return;
  recentAcks.set(key, now);
  ackCount += 1;
  for (const [k, t] of recentAcks) if (now - t > 60 * 60 * 1000) recentAcks.delete(k);

  const facts = ackLines.filter(([, v]) => v);
  const subject = `We received your ${kind.toLowerCase()} - Arrowspace Technology`;
  const text = [
    `Hello ${ackName},`,
    '',
    `Thank you for contacting Arrowspace Technology. We have received your ${kind.toLowerCase()} and our team will reply within one business day (Monday to Friday, 8 AM - 6 PM EST).`,
    '',
    ...facts.map(([k, v]) => `${k}: ${v}`),
    '',
    `For anything urgent, call ${COMPANY_PHONE}.`,
    '',
    'Arrowspace Technology',
    '',
    `You are receiving this because this address was entered on the Arrowspace Technology website. If that wasn't you, you can ignore this email.`,
  ].join('\n');
  const html = `<div style="background:#F1F5F9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">
  ${logoHtml}
  <div style="background:#142D49;padding:14px 24px;color:#fff;font-size:16px;font-weight:700">We received your ${escapeHtml(kind.toLowerCase())}</div>
  <div style="padding:24px;color:#263445;font-size:14px;line-height:1.65">
    <p style="margin:0 0 12px">Hello ${escapeHtml(ackName)},</p>
    <p style="margin:0 0 16px">Thank you for contacting us. We have received your ${escapeHtml(kind.toLowerCase())} and our team will reply within <strong>one business day</strong> (Monday to Friday, 8 AM &ndash; 6 PM EST).</p>
    ${facts.length ? `<table style="border-collapse:collapse;margin:0 0 16px">${facts.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#667487;font-size:13px">${escapeHtml(k)}</td><td style="padding:4px 0;color:#142D49;font-weight:600">${escapeHtml(v)}</td></tr>`).join('')}</table>` : ''}
    <p style="margin:0">For anything urgent, call <strong>${escapeHtml(COMPANY_PHONE)}</strong>.</p>
  </div>
  <div style="padding:14px 24px;background:#F8FAFC;color:#8A97A8;font-size:12px">You are receiving this because this address was entered on the Arrowspace Technology website. If that wasn't you, you can ignore this email.</div>
</div></div>`;

  if (DRY_RUN) return console.log(`[dry run] auto-reply to ${replyTo}\nSubject: ${subject}\n${text}\n`);
  await transport.sendMail({ from: FROM, to: replyTo, replyTo: MAIL_TO, subject, text, html, attachments: LOGO ? [LOGO] : [], headers: { 'Auto-Submitted': 'auto-replied' } });
  console.log(`[mail] acknowledgement sent to ${replyTo}`);
}

const fail = (res, status, error, extra = {}) => res.status(status).json({ ok: false, error, ...extra });

const handle = (build) => async (req, res) => {
  try {
    // A hidden field that real visitors never fill in; bots usually do.
    if (req.body?.website) return res.json({ ok: true }); // pretend success, send nothing
    const result = build(req);
    if (result.errors) return fail(res, 400, 'invalid', { fields: result.errors });
    await deliver(result);
    res.json({ ok: true });
    sendAutoReply(result).catch((error) => console.error('Acknowledgement failed:', error?.message || error));
  } catch (error) {
    if (error?.code === 'mail_not_configured') return fail(res, 503, 'mail_not_configured');
    console.error('Mail failed:', error?.message || error);
    fail(res, 502, 'send_failed');
  }
};

// ---------- routes ----------
app.get('/api/health', (_req, res) => res.json({ ok: true, mail: DRY_RUN ? 'dry-run' : smtpReady ? 'configured' : 'not-configured', maxFileMb: MAX_FILE_MB }));

app.post(
  '/api/contact',
  limiter,
  handle((req) => {
    const name = clean(req.body.name, 120);
    const email = clean(req.body.email, 200);
    const topic = clean(req.body.topic, 120) || 'General Consultation';
    const message = cleanText(req.body.message, 5000);
    const errors = {};
    if (!name) errors.name = 'required';
    if (!EMAIL.test(email)) errors.email = 'invalid';
    if (message.length < 10) errors.message = 'too_short';
    if (Object.keys(errors).length) return { errors };
    return {
      subject: `New inquiry from Arrowspace website - ${name}`,
      preview: `${topic}: ${message.replace(/\s+/g, ' ').slice(0, 90)}`,
      replyTo: email,
      kind: 'Inquiry',
      ackName: name,
      ackLines: [['Topic', topic]],
      headline: `${name} wrote about ${topic}`,
      rows: [['Name', name], ['Email', email], ['Phone', clean(req.body.phone, 60)], ['Topic', topic]],
      note: ['Message', message],
    };
  }),
);

app.post(
  '/api/quote',
  limiter,
  (req, res, next) =>
    upload.single('file')(req, res, (error) => {
      if (error?.code === 'LIMIT_FILE_SIZE') return fail(res, 413, 'file_too_large', { maxFileMb: MAX_FILE_MB });
      if (error) return fail(res, 400, 'bad_upload');
      next();
    }),
  handle((req) => {
    const name = clean(req.body.name, 120);
    const email = clean(req.body.email, 200);
    const category = clean(req.body.category, 120);
    const projectType = clean(req.body.projectType, 200);
    const scope = cleanText(req.body.scope, 5000);
    const errors = {};
    if (!name) errors.name = 'required';
    if (!EMAIL.test(email)) errors.email = 'invalid';
    if (!projectType) errors.projectType = 'required';
    if (scope.length < 15) errors.scope = 'too_short';

    let attachment;
    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();
      if (!ALLOWED_EXTENSIONS.includes(ext)) errors.file = 'bad_type';
      else attachment = { filename: path.basename(req.file.originalname).replace(/[^\w.\- ()]/g, '_'), content: req.file.buffer };
    }
    if (Object.keys(errors).length) return { errors };
    const company = clean(req.body.organization, 160);
    return {
      subject: `New quote request from Arrowspace website - ${name}`,
      preview: `${projectType}${category ? ` · ${category}` : ''}${attachment ? ' · file attached' : ''}`,
      replyTo: email,
      kind: 'Quote request',
      ackName: name,
      ackLines: [['Service', category], ['Project type', projectType], ['Attachment', attachment?.filename]],
      headline: `${name}${company ? ` at ${company}` : ''} needs ${projectType}`,
      rows: [
        ['Name', name],
        ['Company', company],
        ['Email', email],
        ['Phone', clean(req.body.phone, 60)],
        ['Service', category],
        ['Project type', projectType],
        ['Wanted by', clean(req.body.timeline, 120)],
      ],
      note: ['Project details', scope],
      attachment,
    };
  }),
);

app.use('/api', (_req, res) => fail(res, 404, 'not_found'));

// ---------- the website itself ----------
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST, { extensions: ['html'], maxAge: '1h', setHeaders: (res, file) => file.endsWith('.html') && res.setHeader('Cache-Control', 'no-cache') }));
  app.use((_req, res) => res.sendFile(path.join(DIST, 'index.html')));
} else {
  console.warn('No build found. Run "npm run build" first to serve the website from here (the API still works).');
}

app.listen(PORT, () => {
  console.log(`\nArrowspace server on http://localhost:${PORT}`);
  console.log(`Mail: ${DRY_RUN ? 'DRY RUN (nothing is sent, emails are printed here)' : smtpReady ? `SMTP ${env.SMTP_HOST} -> ${MAIL_TO}` : 'NOT CONFIGURED: add SMTP_* settings to .env'}`);
});
