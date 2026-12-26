import crypto from 'node:crypto';

const burstWindows = new Map();
const dailyFreeUsage = new Map();

export const FREE_DAILY_LIMIT = 10;

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

export function parseProCodes(rawCodes = process.env.PRO_ACCESS_CODES) {
  if (!rawCodes || typeof rawCodes !== 'string') {
    return [];
  }
  return rawCodes
    .split(',')
    .map((item) => item.trim().toUpperCase())
    .filter(Boolean);
}

export function verifyProCodeValue(candidateCode, rawCodes = process.env.PRO_ACCESS_CODES) {
  const validCodes = parseProCodes(rawCodes);
  if (validCodes.length === 0) {
    return { valid: false, configured: false };
  }

  const normalized = typeof candidateCode === 'string' ? candidateCode.trim().toUpperCase() : '';
  if (!normalized || normalized.length > 128) {
    return { valid: false, configured: true };
  }

  const candidateDigest = sha256(normalized);
  let matched = false;
  for (const code of validCodes) {
    const codeDigest = sha256(code);
    if (crypto.timingSafeEqual(candidateDigest, codeDigest)) {
      matched = true;
    }
  }

  return { valid: matched, configured: true };
}

export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function getFreeUsageRemaining(req) {
  const ip = getClientIp(req);
  const key = `${ip}:${getTodayKey()}`;
  const used = dailyFreeUsage.get(key) || 0;
  return {
    used,
    remaining: Math.max(0, FREE_DAILY_LIMIT - used),
    key,
  };
}

export function consumeFreeUsage(req) {
  const { used, key } = getFreeUsageRemaining(req);
  dailyFreeUsage.set(key, used + 1);
  // Prune stale days opportunistically
  if (dailyFreeUsage.size > 2000) {
    const today = getTodayKey();
    for (const k of dailyFreeUsage.keys()) {
      if (!k.endsWith(`:${today}`)) {
        dailyFreeUsage.delete(k);
      }
    }
  }
}

export function checkBurstLimit(req, isPro) {
  const ip = getClientIp(req);
  const now = Date.now();
  const limitPerMin = isPro ? 45 : 15;
  const recent = (burstWindows.get(ip) || []).filter((ts) => now - ts < 60_000);

  if (recent.length >= limitPerMin) {
    return {
      allowed: false,
      status: 429,
      message: 'You are sending requests very quickly. Please wait a few seconds and try again.',
    };
  }

  recent.push(now);
  burstWindows.set(ip, recent);
  return { allowed: true };
}

export function ensurePostMethod(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).json({});
    return false;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'This action is not supported.' });
    return false;
  }
  return true;
}

export function parseRequestBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body;
  }
  return {};
}

export function cleanText(value, maxLen = 4000) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}
