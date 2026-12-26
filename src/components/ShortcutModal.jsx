import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Zap, BookOpen, AlertTriangle, Sparkles, Loader2, Lightbulb } from 'lucide-react';
import { fetchShortcutExplanation } from '../lib/apiClient';
import { useApp } from '../context/AppContext';

export default function ShortcutModal({ open, question, userIndex = null, onClose }) {
  const { isPro, proCode, language, freeRemaining, consumeFreeCredit, openUpgradeModal, showToast } = useApp();
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showHindi, setShowHindi] = useState(false);

  useEffect(() => {
    if (open) {
      setAiData(null);
      setErrorMsg('');
      setShowHindi(false);
    }
  }, [open, question?.id]);

  if (!open || !question) return null;

  const correctLabel = `${String.fromCharCode(65 + Number(question.correctIndex))}) ${
    question.options?.[question.correctIndex] || ''
  }`;

  async function handleFetchDeeper() {
    if (!isPro && freeRemaining <= 0) {
      openUpgradeModal(
        'You have used all 10 free smart explanations for today. Unlock Pro Access for unlimited instant resets.'
      );
      return;
    }

    setErrorMsg('');
    setLoading(true);
    try {
      const data = await fetchShortcutExplanation({
        question,
        userIndex,
        bilingual: Boolean(isPro || language === 'hi'),
        language,
        proCode: isPro ? proCode : '',
      });
      setAiData(data);
      if (!isPro) {
        consumeFreeCredit();
      }
      showToast('Smart 10-second shortcut ready!', 'success', 2400);
    } catch (err) {
      if (err?.code === 'DAILY_LIMIT') {
        openUpgradeModal(err.message);
      } else {
        setErrorMsg(err?.message || 'Unable to load extra breakdown right now.');
      }
    } finally {
      setLoading(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[78] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="10-Second Exam Shortcut"
    >
      <div className="animate-rp-scale w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50/70 dark:bg-slate-800/40">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                10-Second Shortcut & Solution
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {question.section} • {question.topic || 'Core Concept'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-4">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
              {question.question}
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              Correct: {correctLabel}
            </div>
          </div>

          {/* Built-in quick shortcut */}
          <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-4">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Zap className="h-3.5 w-3.5" />
                {aiData ? 'Smart Coach 10-Second Shortcut' : 'Quick Exam Shortcut'}
              </div>
              {aiData?.shortcutHi && (
                <button
                  type="button"
                  onClick={() => setShowHindi((s) => !s)}
                  className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {showHindi ? 'View English' : 'हिन्दी में देखें'}
                </button>
              )}
            </div>
            <p className="text-sm font-medium text-amber-950 dark:text-amber-100 leading-relaxed">
              {aiData
                ? showHindi && aiData.shortcutHi
                  ? aiData.shortcutHi
                  : aiData.shortcut
                : question.shortcut || 'Check units, ratio clues, and eliminate extreme choices first.'}
            </p>
          </div>

          {/* Standard method */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800/40 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
              <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
              Step-by-Step Method
            </div>
            {aiData?.standardSteps?.length > 0 ? (
              <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-decimal list-inside leading-relaxed">
                {(showHindi && aiData.standardStepsHi?.length > 0
                  ? aiData.standardStepsHi
                  : aiData.standardSteps
                ).map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {question.explanation}
              </p>
            )}
          </div>

          {aiData?.trapWarning && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/30 p-3.5 flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
              <div className="text-xs leading-relaxed text-rose-900 dark:text-rose-200">
                <span className="font-bold">Trap to avoid: </span>
                {aiData.trapWarning}
              </div>
            </div>
          )}

          {aiData?.memoryTip && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-3.5 flex items-start gap-2.5">
              <Lightbulb className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
              <div className="text-xs leading-relaxed text-indigo-900 dark:text-indigo-200">
                <span className="font-bold">Memory hook: </span>
                {aiData.memoryTip}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isPro
              ? 'Pro Active • Unlimited breakdowns'
              : `${freeRemaining} of 10 free smart explanations left today`}
          </div>
          <button
            type="button"
            onClick={handleFetchDeeper}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 px-4 py-2 text-sm font-bold text-white transition-colors"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {aiData ? 'Regenerate Fresh Trick' : 'Explain Deeper Shortcut'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
