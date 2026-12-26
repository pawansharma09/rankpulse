export const FREE_MODELS = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest'];
export const PRO_MODELS = ['gemini-helium', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export class StudyCoachError extends Error {
  constructor(message, statusCode = 500, code = 'SERVICE_ERROR') {
    super(message);
    this.name = 'StudyCoachError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

function isRetryableStatus(status, upstreamStatus = '', message = '') {
  if (status === 429 || status === 408 || status === 404 || (status >= 500 && status <= 599)) {
    return true;
  }
  const upper = String(upstreamStatus).toUpperCase();
  if (
    upper === 'RESOURCE_EXHAUSTED' ||
    upper === 'UNAVAILABLE' ||
    upper === 'DEADLINE_EXCEEDED' ||
    upper === 'INTERNAL' ||
    upper === 'NOT_FOUND'
  ) {
    return true;
  }
  const lower = String(message).toLowerCase();
  return (
    lower.includes('rate limit') ||
    lower.includes('quota') ||
    lower.includes('overloaded') ||
    lower.includes('temporarily unavailable') ||
    lower.includes('not found') ||
    lower.includes('not supported')
  );
}

function extractCandidateText(data) {
  const candidates = data?.candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) {
    return {
      text: '',
      blocked: Boolean(data?.promptFeedback?.blockReason),
    };
  }
  const first = candidates[0];
  const parts = first?.content?.parts;
  if (!Array.isArray(parts)) {
    return {
      text: '',
      blocked: first?.finishReason === 'SAFETY' || first?.finishReason === 'RECITATION',
    };
  }
  const text = parts
    .map((part) => (typeof part?.text === 'string' ? part.text : ''))
    .join('')
    .trim();

  return {
    text,
    blocked: first?.finishReason === 'SAFETY' || first?.finishReason === 'RECITATION',
  };
}

/**
 * Strips BOM, markdown fences, prose wrappers, and trailing commas
 * before parsing structured model output safely.
 */
export function extractStructuredObject(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Empty structured response.');
  }

  let candidate = rawText
    .replace(/^\uFEFF/, '')
    .trim();

  // Pull out fenced code block contents if present
  const fenceMatch = candidate.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    candidate = fenceMatch[1].trim();
  }

  const attempts = [candidate];

  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    const sliced = candidate.slice(firstBrace, lastBrace + 1);
    attempts.push(sliced);
    // Remove illegal trailing commas before } or ]
    attempts.push(sliced.replace(/,\s*([}\]])/g, '$1'));
  }

  for (const str of attempts) {
    try {
      const parsed = JSON.parse(str);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      // try next recovery strategy
    }
  }

  throw new Error('Could not parse structured response cleanly.');
}

async function callSingleModel({
  model,
  apiKey,
  systemInstruction,
  contents,
  generationConfig,
  timeoutMs = 50_000,
}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const body = {
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 8192,
      ...generationConfig,
    },
  };

  if (systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  try {
    const response = await fetch(`${BASE_URL}/${model}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const upstream = data?.error || {};
      const err = new Error(upstream.message || `Upstream ${response.status}`);
      err.status = response.status;
      err.retryable = isRetryableStatus(response.status, upstream.status, upstream.message);
      throw err;
    }

    const { text, blocked } = extractCandidateText(data);
    if (blocked) {
      throw new StudyCoachError(
        'The study coach could not process part of this content due to safety checks. Please remove personal details and try again.',
        400,
        'SAFETY_BLOCKED'
      );
    }

    if (!text) {
      const err = new Error('Empty response received');
      err.status = 502;
      err.retryable = true;
      throw err;
    }

    return text;
  } catch (err) {
    if (err instanceof StudyCoachError) {
      throw err;
    }
    if (err?.name === 'AbortError') {
      const timeoutErr = new Error('Timed out waiting for reply');
      timeoutErr.status = 504;
      timeoutErr.retryable = true;
      throw timeoutErr;
    }
    if (typeof err?.retryable === 'boolean') {
      throw err;
    }
    const netErr = new Error(err?.message || 'Connection failed');
    netErr.status = 503;
    netErr.retryable = true;
    throw netErr;
  } finally {
    clearTimeout(timer);
  }
}

export async function runWithTierRouting({
  isPro,
  systemInstruction,
  contents,
  generationConfig,
  parseStructured = false,
  timeoutMs = 50_000,
}) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'your_gemini_key_here') {
    throw new StudyCoachError(
      'Smart Study Coach is not connected yet on this deployment. You can still use all built-in mock tests, 1v1 Live Duel, Mistake Notebook, and Formula Vault offline.',
      503,
      'NOT_CONFIGURED'
    );
  }

  const models = isPro ? PRO_MODELS : FREE_MODELS;
  let lastError = null;

  for (let i = 0; i < models.length; i += 1) {
    try {
      const text = await callSingleModel({
        model: models[i],
        apiKey,
        systemInstruction,
        contents,
        generationConfig,
        timeoutMs,
      });

      if (parseStructured) {
        const data = extractStructuredObject(text);
        return { data, tier: isPro ? 'pro' : 'free' };
      }

      return { text, tier: isPro ? 'pro' : 'free' };
    } catch (err) {
      if (err instanceof StudyCoachError) {
        throw err;
      }
      lastError = err;
      if (err?.status === 401 || err?.status === 403) {
        break;
      }
      if (i >= models.length - 1) {
        break;
      }
    }
  }

  if (lastError?.status === 401 || lastError?.status === 403) {
    throw new StudyCoachError(
      'Smart Study Coach could not verify its access key right now. Please contact support to finish setup.',
      503,
      'AUTH_ERROR'
    );
  }

  if (lastError?.status === 429) {
    throw new StudyCoachError(
      'The Smart Study Coach is busy right now due to high demand. Please wait a few seconds and try again.',
      429,
      'RATE_LIMITED'
    );
  }

  throw new StudyCoachError(
    'Smart Study Coach could not finish your request just now. Please try again in a moment.',
    503,
    'UNAVAILABLE'
  );
}
