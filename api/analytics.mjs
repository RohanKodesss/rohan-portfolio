import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'rohan_analytics_session';
const SESSION_SECONDS = 8 * 60 * 60;

const send = (res, status, body, headers = {}) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  res.end(JSON.stringify(body));
};

const secretReady = () => process.env.ANALYTICS_PASSWORD && process.env.ANALYTICS_SESSION_SECRET;
const sign = (value) => createHmac('sha256', process.env.ANALYTICS_SESSION_SECRET).update(value).digest('base64url');
const makeCookie = () => {
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })).toString('base64url');
  return `${payload}.${sign(payload)}`;
};
const validSession = (req) => {
  if (!secretReady()) return false;
  const cookies = Object.fromEntries((req.headers.cookie || '').split(';').map((part) => {
    const index = part.indexOf('=');
    return index < 0 ? ['', ''] : [part.slice(0, index).trim(), part.slice(index + 1).trim()];
  }));
  const [payload, signature, extra] = (cookies[COOKIE] || '').split('.');
  if (!payload || !signature || extra) return false;
  const expected = Buffer.from(sign(payload));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return false;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
};

const readBody = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
};

const sameOrigin = (req) => {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
};

const dateRange = (range) => {
  const endAt = Date.now();
  if (!['today', '7d', '30d', '90d'].includes(range)) return null;
  if (range === 'today') {
    const indiaOffset = 330 * 60 * 1000;
    const local = new Date(endAt + indiaOffset);
    return { startAt: Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - indiaOffset, endAt };
  }
  const duration = Number(range.replace('d', '')) * 24 * 60 * 60 * 1000;
  return { startAt: endAt - duration, endAt };
};

async function umami(path, params) {
  const endpoint = `${(process.env.UMAMI_API_URL || 'https://api.umami.is/v1').replace(/\/$/, '')}${path}`;
  const url = new URL(endpoint);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.UMAMI_API_KEY}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(12_000)
  });
  if (!response.ok) throw new Error(`Umami returned ${response.status}`);
  return response.json();
}

export default async function handler(req, res) {
  const url = new URL(req.url || '/', `https://${req.headers.host || 'localhost'}`);
  const action = url.searchParams.get('action') || 'session';

  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (!sameOrigin(req)) return send(res, 403, { error: 'forbidden' });

  if (req.method === 'POST' && action === 'login') {
    if (!secretReady()) return send(res, 503, { error: 'setup_required' });
    try {
      const body = await readBody(req);
      const submitted = Buffer.from(String(body.password || ''));
      const configured = Buffer.from(process.env.ANALYTICS_PASSWORD);
      const valid = submitted.length === configured.length && timingSafeEqual(submitted, configured);
      if (!valid) return send(res, 401, { error: 'invalid_credentials' });
      const secure = req.headers['x-forwarded-proto'] === 'https' || !/(^|\.)localhost(?::\d+)?$|^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host || '');
      return send(res, 200, { authenticated: true }, {
        'Set-Cookie': `${COOKIE}=${makeCookie()}; HttpOnly; ${secure ? 'Secure; ' : ''}SameSite=Strict; Path=/api/analytics; Max-Age=${SESSION_SECONDS}`
      });
    } catch {
      return send(res, 400, { error: 'invalid_request' });
    }
  }

  if (req.method === 'POST' && action === 'logout') {
    const secure = req.headers['x-forwarded-proto'] === 'https' || !/(^|\.)localhost(?::\d+)?$|^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host || '');
    return send(res, 200, { authenticated: false }, {
      'Set-Cookie': `${COOKIE}=; HttpOnly; ${secure ? 'Secure; ' : ''}SameSite=Strict; Path=/api/analytics; Max-Age=0`
    });
  }

  if (req.method !== 'GET') return send(res, 405, { error: 'method_not_allowed' }, { Allow: 'GET, POST, OPTIONS' });
  if (action === 'session' && !secretReady()) return send(res, 503, { error: 'setup_required' });
  if (!validSession(req)) return send(res, 401, { error: 'unauthorized' });
  if (action !== 'data') return send(res, 200, { authenticated: true });
  if (!process.env.UMAMI_API_KEY || !process.env.UMAMI_WEBSITE_ID) return send(res, 503, { error: 'setup_required' });

  const range = dateRange(url.searchParams.get('range') || '7d');
  if (!range) return send(res, 400, { error: 'invalid_range' });
  const common = { ...range, timezone: 'Asia/Kolkata' };
  const website = encodeURIComponent(process.env.UMAMI_WEBSITE_ID);
  try {
    const [stats, pageviews, pages, referrers, devices, browsers, events] = await Promise.all([
      umami(`/websites/${website}/stats`, common),
      umami(`/websites/${website}/pageviews`, { ...common, unit: url.searchParams.get('range') === 'today' ? 'hour' : 'day' }),
      umami(`/websites/${website}/metrics`, { ...common, type: 'path', limit: 8 }),
      umami(`/websites/${website}/metrics`, { ...common, type: 'referrer', limit: 6 }),
      umami(`/websites/${website}/metrics`, { ...common, type: 'device', limit: 6 }),
      umami(`/websites/${website}/metrics`, { ...common, type: 'browser', limit: 6 }),
      umami(`/websites/${website}/metrics`, { ...common, type: 'event', eventType: 2, limit: 12 })
    ]);
    return send(res, 200, { stats, pageviews, pages, referrers, devices, browsers, events, range: url.searchParams.get('range') || '7d' });
  } catch (error) {
    console.error('Analytics upstream request failed:', error.message);
    return send(res, 502, { error: 'upstream_unavailable' });
  }
}
