import { track } from '@vercel/analytics';

/**
 * Fires privacy-friendly custom events to Vercel Analytics without ever throwing.
 * Supported events:
 * - mock_started
 * - mock_completed
 * - pdf_converted
 * - formula_viewed
 * - duel_created
 * - pro_modal_opened
 * - pro_email_clicked
 * - pro_unlocked
 */
export function trackEvent(eventName, props = {}) {
  try {
    const cleanProps = {};
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null) continue;
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        cleanProps[k] = typeof v === 'string' ? v.slice(0, 80) : v;
      }
    }
    track(eventName, cleanProps);
  } catch {
    // Ignore analytics errors (e.g., blocked by ad blockers or offline mode)
  }
}

export const ANALYTICS_EVENTS = {
  MOCK_STARTED: 'mock_started',
  MOCK_COMPLETED: 'mock_completed',
  PDF_CONVERTED: 'pdf_converted',
  FORMULA_VIEWED: 'formula_viewed',
  DUEL_CREATED: 'duel_created',
  PRO_MODAL_OPENED: 'pro_modal_opened',
  PRO_EMAIL_CLICKED: 'pro_email_clicked',
  PRO_UNLOCKED: 'pro_unlocked',
};
