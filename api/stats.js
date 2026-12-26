import { parseRequestBody } from './_lib/security.js';

const ACTIVE_WINDOW_MS = 5 * 60 * 1000;
const ACTIVE_SET_KEY = 'rankpulse:active_sessions';
const TOTAL_TESTS_KEY = 'rankpulse:total_tests';

function getUpstashConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token || url.includes('your_upstash')) {
    return null;
  }
  return { url, token };
}

async function runRedisPipeline(config, commands) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch(`${config.url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commands),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Upstash ${response.status}`);
    }
    return response.json();
  } finally {
    clearTimeout(timer);
  }
}

function sanitizeSessionId(raw) {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).json({});
    return;
  }

  const config = getUpstashConfig();
  if (!config) {
    res.status(200).json({ enabled: false });
    return;
  }

  const now = Date.now();
  const cutoff = now - ACTIVE_WINDOW_MS;

  try {
    if (req.method === 'GET') {
      const results = await runRedisPipeline(config, [
        ['ZREMRANGEBYSCORE', ACTIVE_SET_KEY, '-inf', cutoff],
        ['ZCARD', ACTIVE_SET_KEY],
        ['GET', TOTAL_TESTS_KEY],
      ]);

      const activeUsers = Math.max(0, Number(results?.[1]?.result) || 0);
      const totalTests = Math.max(0, Number(results?.[2]?.result) || 0);

      res.status(200).json({
        enabled: true,
        activeUsers,
        totalTests,
      });
      return;
    }

    if (req.method === 'POST') {
      const body = parseRequestBody(req);
      const type = body.type === 'test_completed' ? 'test_completed' : body.type === 'ping' ? 'ping' : '';
      const sessionId = sanitizeSessionId(body.sessionId);

      if (!type) {
        res.status(400).json({ enabled: true, error: 'Unsupported activity type.' });
        return;
      }

      const commands = [['ZREMRANGEBYSCORE', ACTIVE_SET_KEY, '-inf', cutoff]];
      if (sessionId) {
        commands.push(['ZADD', ACTIVE_SET_KEY, now, sessionId]);
        commands.push(['EXPIRE', ACTIVE_SET_KEY, 600]);
      }
      if (type === 'test_completed') {
        commands.push(['INCR', TOTAL_TESTS_KEY]);
      }
      commands.push(['ZCARD', ACTIVE_SET_KEY]);
      commands.push(['GET', TOTAL_TESTS_KEY]);

      const results = await runRedisPipeline(config, commands);
      const activeUsers = Math.max(0, Number(results?.[results.length - 2]?.result) || 0);
      const totalTests = Math.max(0, Number(results?.[results.length - 1]?.result) || 0);

      res.status(200).json({
        enabled: true,
        activeUsers,
        totalTests,
      });
      return;
    }

    res.status(405).json({ enabled: false, error: 'Method not allowed.' });
  } catch {
    // Gracefully hide stats when the optional store is unreachable
    res.status(200).json({ enabled: false });
  }
}
