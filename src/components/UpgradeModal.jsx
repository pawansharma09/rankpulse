import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Crown,
  Check,
  X,
  Mail,
  Copy,
  Sparkles,
  KeyRound,
  Loader2,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';

export const PRO_REQUEST_EMAIL = 'boychoclate2003@gmail.com';
export const PRO_MAILTO_HREF =
  'mailto:boychoclate2003@gmail.com?subject=RankPulse%20Pro%20Access%20Request&body=Hi%20Pawan%2C%20I%20would%20like%20to%20request%20a%20Pro%20Access%20Code%20for%20RankPulse.';

const PRO_HIGHLIGHTS = [
  'Unlimited daily smart study resets',
  'Full Expected Papers (up to 100 questions)',
  'Bilingual English + Hindi exam toggle',
  'Targeted Weakness Drill Generator',
  '1-on-1 Question Doubt Tutor',
];

export default function UpgradeModal() {
  const { upgradeModal, closeUpgradeModal, unlockProCode, isPro, showToast } = useApp();
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!upgradeModal.open) return null;

  async function handleUnlock(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!code.trim()) {
      setErrorMsg('Please enter your Pro Access Code.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await unlockProCode(code);
      if (res?.valid) {
        setCode('');
        closeUpgradeModal();
      } else {
        setErrorMsg(res?.message || 'That code was not recognized. Please try again.');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Could not verify that code right now.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PRO_REQUEST_EMAIL);
      showToast(`Email copied: ${PRO_REQUEST_EMAIL}`, 'success');
    } catch {
      showToast(`Copy manually: ${PRO_REQUEST_EMAIL}`, 'info');
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Unlock RankPulse Pro"
    >
      <div className="animate-rp-scale relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-6 text-white">
          <button
            type="button"
            onClick={closeUpgradeModal}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-indigo-100 hover:bg-white/10 transition-colors"
            aria-label="Close upgrade modal"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-100 mb-3">
            <Crown className="h-3.5 w-3.5 text-amber-300" />
            RankPulse Pro
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            {isPro ? 'Pro Access is Active' : 'Unlock Your Full Exam Edge'}
          </h2>
          <p className="mt-1.5 text-sm text-indigo-100/90 leading-relaxed">
            {upgradeModal.reason ||
              'Go beyond daily limits with unlimited resets, bilingual Hindi papers, targeted weakness drills, and personal doubt mentoring.'}
          </p>
        </div>

        <div className="p-6 space-y-5">
          {isPro ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/40 p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <InfinityIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-emerald-900 dark:text-emerald-200">
                  Unlimited Reset Enabled
                </div>
                <p className="text-xs text-emerald-700 dark:text-emerald-300/90">
                  All Pro study tools, 100-question papers, bilingual mode, and doubt mentoring are unlocked.
                </p>
              </div>
            </div>
          ) : (
            <>
              <ul className="space-y-2.5">
                {PRO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-300 shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <form onSubmit={handleUnlock} className="space-y-2.5 pt-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Enter Pro Access Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <KeyRound className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Enter your access code"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 pl-9 pr-3 py-2.5 text-sm font-semibold tracking-wider text-slate-900 dark:text-white placeholder:font-normal placeholder:tracking-normal focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      autoComplete="off"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    Unlock
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
                )}
              </form>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  Don&apos;t have a code yet? Request instant activation from Pawan:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PRO_MAILTO_HREF}
                    onClick={() => trackEvent(ANALYTICS_EVENTS.PRO_EMAIL_CLICKED, { source: 'modal' })}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Request Pro Access
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    <Copy className="h-4 w-4 shrink-0" />
                    <span className="truncate">Copy Email</span>
                  </button>
                </div>
                <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 select-all">
                  {PRO_REQUEST_EMAIL}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
