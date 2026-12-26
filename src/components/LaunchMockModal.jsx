import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Play, Clock, ShieldAlert, Shuffle, Languages, Lock } from 'lucide-react';
import { NEGATIVE_MARK_OPTIONS } from '../lib/scoring';
import { useApp } from '../context/AppContext';

export default function LaunchMockModal({ mock, onClose, onLaunch, titleOverride, isMistakeReattempt = false }) {
  const { isPro, openUpgradeModal } = useApp();
  const hasHindi = Boolean(mock?.questions?.some((q) => q.questionHi && Array.isArray(q.optionsHi)));

  const [negativeMark, setNegativeMark] = useState(mock?.defaultNegativeMark ?? 1 / 3);
  const [durationMin, setDurationMin] = useState(
    mock?.defaultDurationMin ?? Math.max(5, mock?.questions?.length || 15)
  );
  const [shuffle, setShuffle] = useState(false);
  const [languageMode, setLanguageMode] = useState('en');

  useEffect(() => {
    if (mock) {
      setNegativeMark(mock.defaultNegativeMark ?? 1 / 3);
      setDurationMin(mock.defaultDurationMin ?? Math.max(5, mock.questions.length || 15));
      setShuffle(false);
      setLanguageMode('en');
    }
  }, [mock]);

  if (!mock) return null;

  const qCount = mock.questions?.length || 0;

  return createPortal(
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configure mock test"
    >
      <div className="animate-rp-scale w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              {mock.examTag || 'Practice Mock'} • {qCount} Qs
            </span>
            <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              {titleOverride || mock.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Negative marking */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              <ShieldAlert className="h-3.5 w-3.5" />
              Negative Marking Rule
            </label>
            <div className="grid grid-cols-3 gap-2">
              {NEGATIVE_MARK_OPTIONS.map((opt) => {
                const active = Math.abs(negativeMark - opt.value) < 0.001;
                return (
                  <button
                    key={opt.shortLabel}
                    type="button"
                    onClick={() => setNegativeMark(opt.value)}
                    className={`rounded-xl border px-2.5 py-2.5 text-center transition-all ${
                      active
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300 ring-2 ring-indigo-500/15'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    <div className="text-sm font-extrabold">{opt.shortLabel}</div>
                    <div className="text-[10px] font-medium opacity-75 mt-0.5">
                      {opt.value === 0 ? 'No Penalty' : opt.value === 0.25 ? 'SSC/Bank' : 'RRB'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                Timer Duration
              </label>
              <span className="text-sm font-extrabold tabular-nums text-indigo-600 dark:text-indigo-400">
                {durationMin} min
              </span>
            </div>
            <input
              type="range"
              min={Math.max(3, Math.floor(qCount * 0.4))}
              max={Math.max(30, qCount * 2)}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>Sprint ({Math.max(3, Math.floor(qCount * 0.4))}m)</span>
              <span>Standard ({mock.defaultDurationMin || qCount}m)</span>
              <span>Relaxed ({Math.max(30, qCount * 2)}m)</span>
            </div>
          </div>

          {/* Language toggle (when Hindi available or as Pro teaser) */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Languages className="h-4 w-4 text-indigo-500" />
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Bilingual Mode (English + हिन्दी)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {hasHindi
                    ? 'Switch or view both languages during exam'
                    : 'Available on generated bilingual papers'}
                </div>
              </div>
            </div>
            {isPro ? (
              <button
                type="button"
                disabled={!hasHindi}
                onClick={() => setLanguageMode((m) => (m === 'both' ? 'en' : 'both'))}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors disabled:opacity-40 ${
                  languageMode === 'both'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {languageMode === 'both' ? 'ON' : 'OFF'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  openUpgradeModal('Bilingual English + Hindi mode is included in RankPulse Pro.')
                }
                className="inline-flex items-center gap-1 rounded-lg bg-amber-100 dark:bg-amber-900/40 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300"
              >
                <Lock className="h-3 w-3" />
                Pro
              </button>
            )}
          </div>

          {/* Shuffle */}
          <label className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
            <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Shuffle className="h-4 w-4 text-slate-400" />
              Shuffle question order
            </span>
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(e) => setShuffle(e.target.checked)}
              className="h-4 w-4 rounded accent-indigo-600"
            />
          </label>

          <button
            type="button"
            onClick={() =>
              onLaunch({
                negativeMark,
                durationMin,
                shuffle,
                languageMode: isPro && hasHindi ? languageMode : 'en',
                isMistakeReattempt,
                titleOverride,
              })
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-indigo-600/20 transition-all"
          >
            <Play className="h-4 w-4 fill-current" />
            Launch Full-Screen Exam
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
