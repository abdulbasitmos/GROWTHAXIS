import fs from 'node:fs';
import path from 'node:path';
import { buildBrandedEmailContent } from './emailTemplates.mjs';

const DEFAULT_TARGET_EMAIL = 'growthaxis01@gmail.com';
const DEFAULT_SENDER_NAME = 'GrowthAxis';
const DEFAULT_TO_NAME = 'GrowthAxis Team';
const DEFAULT_BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INLINE_LOGO_FILENAME = 'growthaxis-logo.png';

let cachedLogoBase64 = null;

function getInlineLogoAttachment() {
  if (cachedLogoBase64 !== null) {
    return cachedLogoBase64
      ? [{ name: INLINE_LOGO_FILENAME, content: cachedLogoBase64 }]
      : null;
  }

  const candidates = [
    path.resolve(process.cwd(), 'public/images', INLINE_LOGO_FILENAME),
    path.resolve(process.cwd(), 'dist/images', INLINE_LOGO_FILENAME),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      cachedLogoBase64 = fs.readFileSync(filePath).toString('base64');
      return [{ name: INLINE_LOGO_FILENAME, content: cachedLogoBase64 }];
    }
  }

  cachedLogoBase64 = '';
  return null;
}

let cachedEnvLoaded = false;

/**
 * Loads key=value pairs from .env / .env.local into process.env
 * only when the variable is not already defined in the environment.
 */
export function loadProjectEnv(rootDir = process.cwd()) {
  if (cachedEnvLoaded) return;
  cachedEnvLoaded = true;

  for (const filename of ['.env.local', '.env']) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function cleanText(value, maxLen = 2000) {
  return String(value ?? '').trim().slice(0, maxLen);
}

function resolveBrevoApiKey(rawValue) {
  const cleaned = cleanText(rawValue, 512);
  if (!cleaned) return '';

  // Support Brevo base64-encoded JSON credential wrappers (e.g. {"api_key":"xkeysib-..."})
  if (cleaned.startsWith('eyJ')) {
    try {
      const parsed = JSON.parse(Buffer.from(cleaned, 'base64').toString('utf8'));
      if (parsed && typeof parsed.api_key === 'string') {
        return cleanText(parsed.api_key, 256);
      }
    } catch {
      // Ignore malformed base64 and fall back to raw token
    }
  }

  return cleaned;
}

function isPlaceholderKey(apiKey) {
  return (
    !apiKey ||
    apiKey.includes('YOUR_') ||
    apiKey.includes('your_') ||
    apiKey.length < 16
  );
}

export function isBrevoConfigured(env = process.env) {
  loadProjectEnv();
  const resolvedKey = resolveBrevoApiKey(env.BREVO_API_KEY);
  return !isPlaceholderKey(resolvedKey);
}

function isLoopbackHost(hostname) {
  const host = String(hostname ?? '').toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host.startsWith('localhost:') ||
    host.startsWith('127.0.0.1:')
  );
}

/**
 * Resolves a publicly reachable HTTPS logo URL when configured or served behind HTTPS.
 * Returns null on localhost so Gmail displays the email-safe CSS brand badge without broken links.
 */
export function resolveEmailLogoUrl(req, env = process.env) {
  const explicitLogoUrl = cleanText(env.BREVO_LOGO_URL, 500);
  if (explicitLogoUrl && /^https?:\/\//i.test(explicitLogoUrl)) {
    return explicitLogoUrl;
  }

  const configuredSiteUrl = cleanText(
    env.PUBLIC_SITE_URL || env.SITE_URL,
    400
  ).replace(/\/+$/, '');
  if (configuredSiteUrl && /^https:\/\//i.test(configuredSiteUrl)) {
    return `${configuredSiteUrl}/images/growthaxis-logo.png`;
  }

  if (req?.headers) {
    const rawOrigin = cleanText(req.headers.origin || '', 300).replace(/\/+$/, '');
    if (rawOrigin) {
      try {
        const parsed = new URL(rawOrigin);
        if (parsed.protocol === 'https:' && !isLoopbackHost(parsed.host)) {
          return `${parsed.origin}/images/growthaxis-logo.png`;
        }
      } catch {
        // Ignore invalid Origin header
      }
    }

    const fwdHost = cleanText(req.headers['x-forwarded-host'] || '', 240).split(',')[0].trim();
    const fwdProto = cleanText(req.headers['x-forwarded-proto'] || '', 30).split(',')[0].trim().toLowerCase();
    if (fwdHost && fwdProto === 'https' && !isLoopbackHost(fwdHost)) {
      return `https://${fwdHost}/images/growthaxis-logo.png`;
    }
  }

  return null;
}

/**
 * Sends a structured contact or booking submission through the Brevo v3 SMTP API.
 */
export async function sendBrevoSubmission(body, env = process.env, options = {}) {
  loadProjectEnv();

  const honeypot = cleanText(body?.honeypot ?? body?._honey, 200);
  if (honeypot.length > 0) {
    return { statusCode: 200, body: { ok: true, status: 'sent' } };
  }

  const type = cleanText(body?.type, 40);
  const publicLogoUrl =
    options?.logoUrl !== undefined ? options.logoUrl : resolveEmailLogoUrl(null, env);

  const inlineAttachment = publicLogoUrl ? null : getInlineLogoAttachment();
  const logoSrc = publicLogoUrl || (inlineAttachment ? `cid:${INLINE_LOGO_FILENAME}` : null);

  const built = buildBrandedEmailContent(type, body || {}, {
    logoSrc,
    emailRegex: EMAIL_REGEX,
  });
  if (built.error) {
    return {
      statusCode: 400,
      body: { ok: false, status: 'error', reason: 'validation' },
    };
  }

  const apiKey = resolveBrevoApiKey(env.BREVO_API_KEY);
  if (isPlaceholderKey(apiKey)) {
    return {
      statusCode: 503,
      body: { ok: false, status: 'not-configured' },
    };
  }

  const senderEmail = cleanText(env.BREVO_SENDER_EMAIL, 200) || DEFAULT_TARGET_EMAIL;
  const senderName = cleanText(env.BREVO_SENDER_NAME, 120) || DEFAULT_SENDER_NAME;
  const toEmail = cleanText(env.BREVO_TO_EMAIL, 200) || DEFAULT_TARGET_EMAIL;
  const toName = cleanText(env.BREVO_TO_NAME, 120) || DEFAULT_TO_NAME;
  const brevoUrl = cleanText(env.BREVO_API_URL, 300) || DEFAULT_BREVO_URL;

  try {
    const brevoPayload = {
      sender: { name: senderName, email: senderEmail },
      to: [{ name: toName, email: toEmail }],
      replyTo: built.replyTo,
      subject: built.subject,
      htmlContent: built.htmlContent,
      textContent: built.textContent,
      tags: built.tags,
      ...(inlineAttachment ? { attachment: inlineAttachment } : {}),
    };

    const response = await fetch(brevoUrl, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(brevoPayload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`[Brevo API Error ${response.status}]:`, errorText);
      return {
        statusCode: 502,
        body: { ok: false, status: 'error', reason: 'provider' },
      };
    }

    const data = await response.json().catch(() => ({}));
    return {
      statusCode: 200,
      body: {
        ok: true,
        status: 'sent',
        messageId: data?.messageId || null,
      },
    };
  } catch (err) {
    console.error('[Brevo Network Error]:', err);
    return {
      statusCode: 502,
      body: { ok: false, status: 'error', reason: 'network' },
    };
  }
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload);
  }
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

/**
 * Shared HTTP request handler for Vite middleware, Node server, and Vercel serverless functions.
 */
export async function handleEmailApiRequest(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, status: 'error', reason: 'method' });
  }

  try {
    const body = await readJsonBody(req);
    const logoUrl = resolveEmailLogoUrl(req);
    const result = await sendBrevoSubmission(body, process.env, { logoUrl });
    return sendJson(res, result.statusCode, result.body);
  } catch (err) {
    const code = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    return sendJson(res, code, { ok: false, status: 'error', reason: 'bad-request' });
  }
}
