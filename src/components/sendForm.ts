import { APPS_SCRIPT_URL, FORM_SERVER_URL } from '../config';

// Sends a form to the Arrowspace server. When the website is served by the server itself (or run locally) the address is
// relative; when it is published elsewhere (Google AI Studio) the forms go to FORM_SERVER_URL.
const host = typeof window !== 'undefined' ? window.location.hostname : '';
const sameServer = /^(localhost|127\.|\[::1\])/i.test(host) || host === new URL(FORM_SERVER_URL).hostname;
const API = ((import.meta.env.VITE_API_URL as string | undefined) || (sameServer ? '' : FORM_SERVER_URL)).replace(/\/$/, '');

export type SendResult =
  | { ok: true }
  | { ok: false; reason: 'unreachable' | 'not_configured' | 'too_many' | 'file_too_large' | 'invalid' | 'failed' };

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

// Apps Script takes one JSON body, with any file inside it. Sending it as plain text avoids a browser
// pre-check that Apps Script cannot answer.
const sendToScript = async (path: string, body: FormData | Record<string, string>, signal: AbortSignal): Promise<SendResult> => {
  const fields: Record<string, string> = {};
  let file: { name: string; data: string } | undefined;
  if (body instanceof FormData) {
    for (const [key, value] of Array.from(body.entries())) {
      if (typeof value === 'string') fields[key] = value;
      else if (value.size > 20 * 1024 * 1024) return { ok: false, reason: 'file_too_large' };
      else file = { name: value.name, data: await toBase64(value) };
    }
  } else Object.assign(fields, body);

  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ form: path === '/api/quote' ? 'quote' : 'contact', fields, file }),
  });
  const data = await response.json().catch(() => null);
  if (data?.ok === true) return { ok: true };
  if (data?.error === 'too_many_requests') return { ok: false, reason: 'too_many' };
  if (data?.error === 'file_too_large') return { ok: false, reason: 'file_too_large' };
  if (data?.error === 'invalid') return { ok: false, reason: 'invalid' };
  return { ok: false, reason: data ? 'failed' : 'unreachable' };
};

export const sendForm = async (path: '/api/contact' | '/api/quote', body: FormData | Record<string, string>): Promise<SendResult> => {
  const controller = new AbortController();
  // a large attachment takes longer to upload to Apps Script
  const timer = window.setTimeout(() => controller.abort(), APPS_SCRIPT_URL ? 120000 : 30000);
  try {
    if (APPS_SCRIPT_URL) return await sendToScript(path, body, controller.signal);
    const isFiles = body instanceof FormData;
    const response = await fetch(`${API}${path}`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        // Skips ngrok's free-plan warning page, which would otherwise answer instead of the server
        ...(API ? { 'ngrok-skip-browser-warning': '1' } : {}),
        ...(isFiles ? {} : { 'Content-Type': 'application/json' }),
      },
      body: isFiles ? body : JSON.stringify(body),
    });
    const data = await response.json().catch(() => null);
    // Only a proper reply from our server counts: a hosting page answering "OK" is not a delivery
    if (response.ok) return data?.ok === true ? { ok: true } : { ok: false, reason: 'unreachable' };
    if (!data) return { ok: false, reason: response.status === 429 ? 'too_many' : 'unreachable' };
    if (data.error === 'mail_not_configured') return { ok: false, reason: 'not_configured' };
    if (data.error === 'too_many_requests' || response.status === 429) return { ok: false, reason: 'too_many' };
    if (data.error === 'file_too_large') return { ok: false, reason: 'file_too_large' };
    if (data.error === 'invalid') return { ok: false, reason: 'invalid' };
    // The website is hosted without this server (the request reached a page, not the API)
    if (response.status === 404 || response.status === 405) return { ok: false, reason: 'unreachable' };
    return { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'unreachable' };
  } finally {
    window.clearTimeout(timer);
  }
};
