// Arrowspace Technology: receives the Contact and Quote forms and emails them, using Google Apps Script.
// Paste this file into a project at https://script.google.com and deploy it as a web app (see README.md).

var MAIL_TO = 'YOUR-EMAIL@example.com'; // where enquiries arrive: put your address here in the Apps Script editor
var COMPANY_PHONE = '+1 (813) 810-1331';
var AUTO_REPLY = true; // false stops the "we received it" email to visitors
var MAX_FILE_MB = 20;
var PER_SENDER_LIMIT = 6; // forms per address in 10 minutes
var QUOTA_KEPT_FOR_TEAM = 20; // acknowledgements stop when the daily email allowance gets this low
var ALLOWED_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'zip', 'xlsx', 'doc', 'docx'];
var LOGO_URL = 'https://raw.githubusercontent.com/yuvarajcleverbuck/arrowspacetech/main/public/assets/aistudio/arrowspace-logo.png';

function doGet() {
  return reply({ ok: true, service: 'arrowspace-forms' });
}

function doPost(e) {
  try {
    var request = JSON.parse(e.postData.contents);
    var fields = request.fields || {};
    // A hidden field that real visitors never fill in; bots usually do.
    if (fields.website) return reply({ ok: true }); // pretend success, send nothing

    var result = request.form === 'quote' ? quote(fields, request.file) : contact(fields);
    if (result.errors) return reply({ ok: false, error: result.errors.file === 'too_large' ? 'file_too_large' : 'invalid', fields: result.errors });

    var cache = CacheService.getScriptCache();
    var senderKey = 'sent:' + result.replyTo.toLowerCase();
    var sent = Number(cache.get(senderKey) || 0);
    if (sent >= PER_SENDER_LIMIT) return reply({ ok: false, error: 'too_many_requests' });
    if (MailApp.getRemainingDailyQuota() < 1) return reply({ ok: false, error: 'send_failed' });
    cache.put(senderKey, String(sent + 1), 600);

    deliver(result);
    try {
      acknowledge(result, cache);
    } catch (ackError) {
      console.error('Acknowledgement failed: ' + ackError);
    }
    return reply({ ok: true });
  } catch (error) {
    console.error('Form failed: ' + error);
    return reply({ ok: false, error: 'send_failed' });
  }
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- reading the two forms ----------
function clean(value, max) { // single-line fields
  return String(value == null ? '' : value).replace(/[\r\n\u0000]+/g, ' ').trim().slice(0, max || 200);
}
function cleanText(value) { // messages keep line breaks
  return String(value == null ? '' : value).replace(/\u0000/g, '').trim().slice(0, 5000);
}
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function contact(f) {
  var name = clean(f.name, 120);
  var email = clean(f.email);
  var topic = clean(f.topic, 120) || 'General Consultation';
  var message = cleanText(f.message);
  var errors = {};
  if (!name) errors.name = 'required';
  if (!EMAIL.test(email)) errors.email = 'invalid';
  if (message.length < 10) errors.message = 'too_short';
  if (Object.keys(errors).length) return { errors: errors };
  return {
    kind: 'Inquiry',
    subject: 'New inquiry from Arrowspace website - ' + name,
    preview: topic + ': ' + message.replace(/\s+/g, ' ').slice(0, 90),
    headline: name + ' wrote about ' + topic,
    replyTo: email,
    ackName: name,
    ackLines: [['Topic', topic]],
    rows: [['Name', name], ['Email', email], ['Phone', clean(f.phone, 60)], ['Topic', topic]],
    note: ['Message', message]
  };
}

function quote(f, file) {
  var name = clean(f.name, 120);
  var email = clean(f.email);
  var category = clean(f.category, 120);
  var projectType = clean(f.projectType);
  var scope = cleanText(f.scope);
  var errors = {};
  if (!name) errors.name = 'required';
  if (!EMAIL.test(email)) errors.email = 'invalid';
  if (!projectType) errors.projectType = 'required';
  if (scope.length < 15) errors.scope = 'too_short';

  var attachment = null;
  var filename = '';
  if (file && file.data) {
    filename = String(file.name || 'file').split(/[\\\/]/).pop().replace(/[^\w.\- ()]/g, '_');
    var extension = filename.split('.').pop().toLowerCase();
    if (ALLOWED_EXTENSIONS.indexOf(extension) === -1) errors.file = 'bad_type';
    else if (file.data.length * 0.75 > MAX_FILE_MB * 1024 * 1024 + 2) errors.file = 'too_large';
    else attachment = Utilities.newBlob(Utilities.base64Decode(file.data), 'application/octet-stream', filename);
  }
  if (Object.keys(errors).length) return { errors: errors };
  var company = clean(f.organization, 160);
  return {
    kind: 'Quote request',
    subject: 'New quote request from Arrowspace website - ' + name,
    preview: projectType + (category ? ' · ' + category : '') + (attachment ? ' · file attached' : ''),
    headline: name + (company ? ' at ' + company : '') + ' needs ' + projectType,
    replyTo: email,
    ackName: name,
    ackLines: [['Service', category], ['Project type', projectType], ['Attachment', attachment ? filename : '']],
    rows: [['Name', name], ['Company', company], ['Email', email], ['Phone', clean(f.phone, 60)], ['Service', category], ['Project type', projectType], ['Wanted by', clean(f.timeline, 120)]],
    note: ['Project details', scope],
    attachment: attachment,
    filename: attachment ? filename : ''
  };
}

// ---------- the two emails ----------
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}

// Top of both emails: the logo centred on white, then a navy band with the title
function header(kicker, title, sub) {
  return '<div style="padding:22px 28px;text-align:center;background:#fff"><img src="' + LOGO_URL + '" alt="Arrowspace Technology" width="190" style="display:inline-block;width:190px;max-width:100%;height:auto;border:0"></div>' +
    '<div style="background:#142D49;padding:20px 28px;text-align:center">' +
    '<div style="color:#6FD3F5;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700">' + kicker + '</div>' +
    '<div style="color:#ffffff;font-size:22px;font-weight:700;margin-top:6px;line-height:1.3">' + title + '</div>' +
    (sub ? '<div style="color:#BFD3E6;font-size:14px;margin-top:6px;line-height:1.5">' + sub + '</div>' : '') +
    '</div>';
}

function deliver(m) {
  var when = Utilities.formatDate(new Date(), 'America/New_York', "MMM d, yyyy, h:mm a") + ' ET';
  var facts = m.rows.filter(function (row) { return row[1] && row[1] !== '-'; });
  var text = [m.kind + ': ' + m.headline, '']
    .concat(facts.map(function (row) { return row[0] + ': ' + row[1]; }))
    .concat(m.filename ? ['Attachment: ' + m.filename] : [])
    .concat(['', m.note[0] + ':', m.note[1], '', 'Reply to this email to answer ' + m.replyTo + '. Received ' + when + '.'])
    .join('\n');
  var rows = facts.map(function (row) {
    return '<tr><td style="padding:7px 18px 7px 0;color:#667487;font-size:13px;white-space:nowrap;vertical-align:top">' + escapeHtml(row[0]) + '</td><td style="padding:7px 0;color:#142D49;font-size:14px;font-weight:600">' + escapeHtml(row[1]) + '</td></tr>';
  }).join('');
  var html = '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F1F5F9">' + escapeHtml(m.preview) + new Array(41).join('&zwnj;&nbsp;') + '</div>' +
    '<div style="background:#F1F5F9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:620px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">' +
    header('Arrowspace Technology &middot; Website', 'New ' + escapeHtml(m.kind.toLowerCase()), escapeHtml(m.headline)) +
    '<div style="padding:16px 28px 8px"><table style="border-collapse:collapse;width:100%">' + rows + '</table></div>' +
    (m.filename ? '<div style="margin:6px 28px 0;padding:10px 14px;background:#EAF3FB;border-radius:8px;color:#142D49;font-size:13px">&#128206; Attached: <strong>' + escapeHtml(m.filename) + '</strong></div>' : '') +
    '<div style="padding:18px 28px 6px"><div style="color:#667487;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px">' + escapeHtml(m.note[0]) + '</div>' +
    '<div style="border-left:3px solid #2563A6;background:#F8FAFC;padding:12px 16px;color:#263445;font-size:14px;line-height:1.6;white-space:pre-wrap">' + escapeHtml(m.note[1]) + '</div></div>' +
    '<div style="padding:20px 28px 28px"><a href="mailto:' + escapeHtml(m.replyTo) + '" style="display:inline-block;background:#2563A6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:11px 22px;border-radius:8px">Reply to ' + escapeHtml(m.replyTo) + '</a>' +
    '<div style="color:#8A97A8;font-size:12px;margin-top:14px">Received ' + escapeHtml(when) + '. Pressing Reply in your mail app also goes straight to the sender.</div></div>' +
    '</div></div>';
  var message = { to: MAIL_TO, replyTo: m.replyTo, name: 'Arrowspace Website', subject: m.subject, body: text, htmlBody: html };
  if (m.attachment) message.attachments = [m.attachment];
  MailApp.sendEmail(message);
}

// Anyone can type someone else's address into a form, so the acknowledgement goes out only after the team
// email succeeded, once per address and form per hour, and never when the daily allowance is nearly used.
function acknowledge(m, cache) {
  if (!AUTO_REPLY) return;
  var key = 'ack:' + m.kind + ':' + m.replyTo.toLowerCase();
  if (cache.get(key) || MailApp.getRemainingDailyQuota() <= QUOTA_KEPT_FOR_TEAM) return;
  cache.put(key, '1', 3600);

  var kind = m.kind.toLowerCase();
  var facts = m.ackLines.filter(function (row) { return row[1]; });
  var text = ['Hello ' + m.ackName + ',', '',
    'Thank you for contacting Arrowspace Technology. We have received your ' + kind + ' and our team will reply within one business day (Monday to Friday, 8 AM - 6 PM EST).', '']
    .concat(facts.map(function (row) { return row[0] + ': ' + row[1]; }))
    .concat(['', 'For anything urgent, call ' + COMPANY_PHONE + '.', '', 'Arrowspace Technology', '',
      "You are receiving this because this address was entered on the Arrowspace Technology website. If that wasn't you, you can ignore this email."])
    .join('\n');
  var html = '<div style="background:#F1F5F9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">' +
    header('Arrowspace Technology', 'We received your ' + escapeHtml(kind), '') +
    '<div style="padding:22px 28px 26px;color:#263445;font-size:14px;line-height:1.65">' +
    '<p style="margin:0 0 12px">Hello ' + escapeHtml(m.ackName) + ',</p>' +
    '<p style="margin:0 0 16px">Thank you for contacting us. We have received your ' + escapeHtml(kind) + ' and our team will reply within <strong>one business day</strong> (Monday to Friday, 8 AM &ndash; 6 PM EST).</p>' +
    (facts.length ? '<table style="border-collapse:collapse;margin:0 0 16px">' + facts.map(function (row) {
      return '<tr><td style="padding:4px 16px 4px 0;color:#667487;font-size:13px">' + escapeHtml(row[0]) + '</td><td style="padding:4px 0;color:#142D49;font-weight:600">' + escapeHtml(row[1]) + '</td></tr>';
    }).join('') + '</table>' : '') +
    '<p style="margin:0">For anything urgent, call <strong>' + escapeHtml(COMPANY_PHONE) + '</strong>.</p></div>' +
    '<div style="padding:14px 28px;background:#F8FAFC;color:#8A97A8;font-size:12px">You are receiving this because this address was entered on the Arrowspace Technology website. If that wasn\'t you, you can ignore this email.</div>' +
    '</div></div>';
  MailApp.sendEmail({ to: m.replyTo, replyTo: MAIL_TO, name: 'Arrowspace Technology', subject: 'We received your ' + kind + ' - Arrowspace Technology', body: text, htmlBody: html });
}
