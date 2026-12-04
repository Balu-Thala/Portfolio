import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
import { list } from '@vercel/blob';
import { handleUpload } from '@vercel/blob/client';

const COOKIE = 'balaji_resume_admin';
const SESSION_SECONDS = 8 * 60 * 60;
const MAX_RESUME_BYTES = 10 * 1024 * 1024;
const CURRENT_RESUME = 'resume/current.pdf';

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function cookieValue(req) {
  const raw = req.headers.cookie || '';
  const item = raw.split(';').map(part => part.trim()).find(part => part.startsWith(`${COOKIE}=`));
  return item ? decodeURIComponent(item.slice(COOKIE.length + 1)) : '';
}

function signature(value) {
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET || '').update(value).digest('base64url');
}

function isAdmin(req) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return false;
  const [issuedAt, provided = ''] = cookieValue(req).split('.');
  if (!/^\d+$/.test(issuedAt || '')) return false;
  const age = Math.floor(Date.now() / 1000) - Number(issuedAt);
  if (age < 0 || age > SESSION_SECONDS) return false;
  const expected = signature(issuedAt);
  if (provided.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(provided));
}

function setSession(res) {
  const issuedAt = String(Math.floor(Date.now() / 1000));
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(`${issuedAt}.${signature(issuedAt)}`)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`);
}

function clearSession(res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`);
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

async function currentBlob() {
  const { blobs } = await list({ prefix: CURRENT_RESUME, limit: 1 });
  return blobs.find(blob => blob.pathname === CURRENT_RESUME) || null;
}

export default async function resumeApi(req, res) {
  const action = new URL(req.url, `https://${req.headers.host || 'localhost'}`).searchParams.get('action');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'GET' && action === 'session') {
    if (!isAdmin(req)) return send(res, 200, { authenticated: false });
    try {
      const blob = await currentBlob();
      return send(res, 200, { authenticated: true, filename: blob ? 'Latest uploaded résumé' : 'Balaji_Resume.pdf' });
    } catch { return send(res, 200, { authenticated: true, filename: 'Balaji_Resume.pdf' }); }
  }

  if (req.method === 'POST' && action === 'login') {
    if (!sameOrigin(req)) return send(res, 403, { error: 'Request could not be verified.' });
    const supplied = String(req.body?.password || '');
    const expected = String(process.env.ADMIN_PASSWORD || '');
    if (!expected) return send(res, 503, { error: 'Admin sign-in is not configured yet.' });
    const suppliedHash = createHash('sha256').update(supplied).digest();
    const expectedHash = createHash('sha256').update(expected).digest();
    if (!timingSafeEqual(suppliedHash, expectedHash)) return send(res, 401, { error: 'That password did not match.' });
    setSession(res);
    try {
      const blob = await currentBlob();
      return send(res, 200, { authenticated: true, filename: blob ? 'Latest uploaded résumé' : 'Balaji_Resume.pdf' });
    } catch { return send(res, 200, { authenticated: true, filename: 'Balaji_Resume.pdf' }); }
  }

  if (req.method === 'POST' && action === 'logout') {
    if (!sameOrigin(req)) return send(res, 403, { error: 'Request could not be verified.' });
    clearSession(res);
    return send(res, 200, { authenticated: false });
  }

  if (req.method === 'POST' && action === 'upload') {
    const body = req.body;
    const isCompletionCallback = body?.type === 'blob.upload-completed';
    if (!isCompletionCallback) {
      if (!sameOrigin(req)) return send(res, 403, { error: 'Request could not be verified.' });
      if (!isAdmin(req)) return send(res, 401, { error: 'Sign in again to upload your résumé.' });
    }
    try {
      const result = await handleUpload({
        request: req,
        body,
        onBeforeGenerateToken: async pathname => {
          if (pathname !== CURRENT_RESUME) throw new Error('Invalid résumé destination.');
          return {
            allowedContentTypes: ['application/pdf'],
            maximumSizeInBytes: MAX_RESUME_BYTES,
            addRandomSuffix: false,
            allowOverwrite: true,
            cacheControlMaxAge: 60,
          };
        },
      });
      return send(res, 200, result);
    } catch {
      return send(res, 400, { error: 'The résumé upload could not be authorized.' });
    }
  }

  if (req.method === 'GET') {
    try {
      const blob = await currentBlob();
      if (blob) {
        res.statusCode = 302;
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Location', blob.downloadUrl);
        return res.end();
      }
    } catch { /* Use the included résumé until the first admin upload. */ }
    res.statusCode = 302;
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Location', '/resume.pdf');
    return res.end();
  }

  res.setHeader('Allow', 'GET, POST');
  return send(res, 405, { error: 'Method not allowed.' });
}
