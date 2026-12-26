import React, { useState } from 'react';
import {
  Crown,
  Check,
  Minus,
  KeyRound,
  Mail,
  Copy,
  Loader2,
  Sparkles,
  Infinity as InfinityIcon,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRO_MAILTO_HREF, PRO_REQUEST_EMAIL } from '../components/UpgradeModal';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';

const COMPARISON_ROWS = [
  {
    feature: 'Built-in Offline Mocks (6 Packs • 300 Bilingual Qs)',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: '1v1 Live Quiz Duel & Scientific Calculator',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'TCS iON Full-Screen Exam Engine & Timer',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Mistake Notebook, Time Traps & Scorecard PNG',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Quick Revision Formula Vault & RTO Codes',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Daily Smart Generation & Shortcut Limit',
    free: '10 / day (midnight reset)',
    pro: 'Unlimited Reset',
  },
  {
    feature: 'PDF / Notes-to-CBT Paper Length',
    free: 'Up to 15 questions',
    pro: 'Up to 100 questions',
  },
  {
    feature: 'Bilingual English + हिन्दी Mode',
    free: false,
    pro: true,
  },
  {
    feature: 'Targeted Weakness Drill Generator (15–20 Qs)',
    free: false,
    pro: true,
  },
  {
    feature: '1-on-1 Contextual Question Doubt Tutor',
    free: false,
    pro: true,
  },
  {
    feature: 'Priority Deeper Study Coach',
    free: false,
    pro: true,
  },
];

export default function ProAccess() {
  const { isPro, unlockProCode, clearProCode, freeRemaining, dailyLimit, resetCountdown, showToast } =
    useApp();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    if (!code.trim()) {
      setErrorMsg('Please enter your Pro Access Code.');
      return;
    }
    setLoading(true);
    try {
      const res = await unlockProCode(code);
      if (res?.valid) {
        setCode('');
      } else {
        setErrorMsg(res?.message || 'Code not recognized. Please check and try again.');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Could not verify code right now.');
    } finally {
      setLoading(false);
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

  return (
    <div className="space-y-8 animate-rp-in max-w-5xl mx-auto">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 px-6 py-8 sm:px-10 sm:py-10 text-white shadow-soft">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-amber-200 mb-3">
            <Crown className="h-3.5 w-3.5" />
            RankPulse Pro Access
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Zero daily limits. Maximum exam speed.
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-indigo-100/90 leading-relaxed">
            Unlock full 100-question expected papers, bilingual English + Hindi toggle, targeted
            weakness drills, unlimited resets, and your personal 1-on-1 question doubt tutor.
          </p>
        </div>
      </section>

      {/* Unlock / Active Card + Request Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-card flex flex-col justify-between space-y-5">
          {isPro ? (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                <InfinityIcon className="h-4 w-4" />
                Pro Active • Unlimited Reset
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                All premium features are unlocked
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Your Pro Access Code is verified securely on every study request. Enjoy unlimited
                daily resets, bilingual English/Hindi papers, Weakness Drills, and Doubt Tutoring.
              </p>
              <button
                type="button"
                onClick={clearProCode}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Remove Pro Code from this Browser
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Enter Pro Access Code
                </h2>
                <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                  {freeRemaining}/{dailyLimit} free left today
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Already received an access code? Enter it below to verify securely and enable
                unlimited resets instantly. Free counter resets in{' '}
                <strong className="tabular-nums">{resetCountdown}</strong>.
              </p>
              <div className="relative">
                <KeyRound className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter your Pro Access Code"
                  autoComplete="off"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-3 text-sm font-semibold tracking-wider text-slate-900 dark:text-white placeholder:font-normal placeholder:tracking-normal focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              {errorMsg && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 px-5 py-3 text-sm font-extrabold text-white transition-colors"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Verify &amp; Unlock Pro
              </button>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Codes are checked privately on the server — never stored in plain page code.
              </div>
            </form>
          )}
        </div>

        {/* Request Access Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-card flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Request Pro Access
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Need a personal Pro Access Code for RRB NTPC, RRB JE, SSC, or Banking prep? Send a
              quick email directly to Pawan and receive your activation code.
            </p>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 select-all">
              {PRO_REQUEST_EMAIL}
            </div>
          </div>

          <div className="space-y-2.5">
            <a
              href={PRO_MAILTO_HREF}
              onClick={() => trackEvent(ANALYTICS_EVENTS.PRO_EMAIL_CLICKED, { source: 'pro_page' })}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 px-5 py-3 text-sm font-bold text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              Request Pro Access
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <Copy className="h-4 w-4 shrink-0" />
              Copy Email ({PRO_REQUEST_EMAIL})
            </button>
          </div>
        </div>
      </section>

      {/* Free vs Pro Comparison Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Free vs. Pro Comparison
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Everything essential works offline for free forever — upgrade only when you want full
            speed coaching.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-3.5 font-bold text-slate-600 dark:text-slate-300">
                  Capability
                </th>
                <th className="px-4 py-3.5 text-center font-bold text-slate-600 dark:text-slate-300 w-44">
                  Free
                </th>
                <th className="px-6 py-3.5 text-center font-extrabold text-indigo-700 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-950/35 w-48">
                  <span className="inline-flex items-center gap-1">
                    <Crown className="h-3.5 w-3.5 text-amber-500" />
                    RankPulse Pro
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-6 py-3.5 font-semibold text-slate-800 dark:text-slate-100">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3.5 text-center text-slate-500 dark:text-slate-400">
                    {row.free === true ? (
                      <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                    ) : row.free === false ? (
                      <Minus className="h-4 w-4 text-slate-300 dark:text-slate-600 mx-auto" />
                    ) : (
                      <span className="text-xs font-semibold">{row.free}</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-center bg-indigo-50/40 dark:bg-indigo-950/20 font-bold text-indigo-700 dark:text-indigo-300">
                    {row.pro === true ? (
                      <Check className="h-4 w-4 text-emerald-500 mx-auto stroke-[2.5]" />
                    ) : (
                      <span className="text-xs font-extrabold">{row.pro}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
