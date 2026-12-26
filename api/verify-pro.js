import {
  ensurePostMethod,
  parseRequestBody,
  verifyProCodeValue,
} from './_lib/security.js';

export default async function handler(req, res) {
  if (!ensurePostMethod(req, res)) {
    return;
  }

  const body = parseRequestBody(req);
  const candidate = body.proCode ?? body.code ?? '';

  if (typeof candidate !== 'string' || !candidate.trim()) {
    res.status(200).json({
      valid: false,
      message: 'Please enter a valid Pro Access Code.',
    });
    return;
  }

  const result = verifyProCodeValue(candidate);
  if (!result.configured) {
    res.status(200).json({
      valid: false,
      message:
        'Pro Access Codes are not configured on this site yet. Please reach out to request activation.',
    });
    return;
  }

  if (!result.valid) {
    res.status(200).json({
      valid: false,
      message: 'That access code was not recognized. Please double-check for typos and try again.',
    });
    return;
  }

  res.status(200).json({
    valid: true,
    plan: 'pro',
    message: 'Pro Access unlocked! You now have unlimited daily resets and all premium study tools.',
  });
}
