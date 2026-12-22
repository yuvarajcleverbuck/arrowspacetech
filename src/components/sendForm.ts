// Sends a form to the Arrowspace server. Set VITE_API_URL only if the server runs at another address than the website.
const API = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export type SendResult =
  | { ok: true }
  | { ok: false; reason: 'unreachable' | 'not_configured' | 'too_many' | 'file_too_large' | 'invalid' | 'failed' };

export const sendForm = async (path: '/api/contact' | '/api/quote', body: FormData | Record<string, string>): Promise<SendResult> => {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 30000);
  try {
    const isFiles = body instanceof FormData;
    const response = await fetch(`${API}${path}`, {
      method: 'POST',
      signal: controller.signal,
      headers: isFiles ? undefined : { 'Content-Type': 'application/json' },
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
