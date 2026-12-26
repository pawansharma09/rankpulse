import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  Bookmark,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Flag,
  RotateCcw,
  Send,
  LayoutGrid,
  X,
  AlertTriangle,
  Check,
  Languages,
  LogOut,
  User,
  Calculator,
  HelpCircle,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ScientificCalculator from '../components/ScientificCalculator';
import { useApp } from '../context/AppContext';
import { localizeOptions, localizeText, t } from '../lib/i18n';
import {
  countPaletteStates,
  formatClock,
  formatPenalty,
  getQuestionState,
  TIME_TRAP_THRESHOLD_SEC,
} from '../lib/scoring';

function PaletteBadgeShape({ state, number, active }) {
  const ring = active ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900' : '';

  if (state === 'answered') {
    return (
      <span
        className={`relative inline-flex h-9 w-9 items-center justify-center text-xs font-extrabold text-white bg-emerald-600 cbt-shape-answered transition-transform hover:scale-105 ${ring}`}
      >
        {number}
      </span>
    );
  }
  if (state === 'not_answered') {
    return (
      <span
        className={`relative inline-flex h-9 w-9 items-center justify-center text-xs font-extrabold text-white bg-rose-500 cbt-shape-not-answered transition-transform hover:scale-105 ${ring}`}
      >
        {number}
      </span>
    );
  }
  if (state === 'marked') {
    return (
      <span
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-white bg-violet-600 transition-transform hover:scale-105 ${ring}`}
      >
        {number}
      </span>
    );
  }
  if (state === 'answered_marked') {
    return (
      <span
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-white bg-violet-600 transition-transform hover:scale-105 ${ring}`}
      >
        {number}
        <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 border border-white dark:border-slate-900">
          <Check className="h-2.5 w-2.5 text-white stroke-[3]" />
        </span>
      </span>
    );
  }
  return (
    <span
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-transform hover:scale-105 ${ring}`}
    >
      {number}
    </span>
  );
}

const SHORTCUT_LIST = [
  { keys: '1 – 4', desc: 'Select option A, B, C, or D' },
  { keys: 'Enter', desc: 'Save answer & go to next question' },
  { keys: 'N  /  →', desc: 'Next question' },
  { keys: 'P  /  ←', desc: 'Previous question' },
  { keys: 'M', desc: 'Mark for Review & Next' },
  { keys: 'C', desc: 'Clear selected response' },
  { keys: '?', desc: 'Toggle this shortcut guide' },
];

export default function ExamEngine() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const {
    activeSession,
    storageReady,
    updateActiveSession,
    submitExamSession,
    discardActiveSession,
    profileName,
    language,
    setLanguage,
    showToast,
  } = useApp();

  const [readyChecked, setReadyChecked] = useState(false);
  const [fontScale, setFontScale] = useState('md');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showAllSections, setShowAllSections] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [shortcutHintOpen, setShortcutHintOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const sessionRef = useRef(activeSession);
  sessionRef.current = activeSession;

  const hasValidSession = Boolean(activeSession && activeSession.id === sessionId);
  const started = Boolean(hasValidSession && activeSession.acknowledgedInstructions);

  const questions = activeSession?.questions || [];
  const sections = activeSession?.sections || [];
  const currentIndex = activeSession?.currentIndex || 0;
  const currentQuestion = questions[currentIndex] || null;
  const currentResponse = currentQuestion ? activeSession?.responses?.[currentQuestion.id] || {} : {};

  // Listen to fullscreen state changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      showToast('Full-screen mode is restricted on this browser window.', 'info');
    }
  }, [showToast]);

  const finishExam = useCallback(
    async (isAutoTimeout = false) => {
      if (submitting || !sessionRef.current) return;
      setSubmitting(true);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen?.().catch(() => {});
        }
        const attempt = await submitExamSession(sessionRef.current);
        if (attempt) {
          if (isAutoTimeout) {
            showToast('Time is up! Your test has been submitted automatically.', 'info', 4500);
          } else {
            showToast('Exam submitted! Generating your performance report…', 'success', 3000);
          }
          navigate(`/results/${attempt.id}`, { replace: true });
        }
      } finally {
        setSubmitting(false);
      }
    },
    [navigate, showToast, submitExamSession, submitting]
  );

  // Live countdown + cumulative per-question time tracker (never reset by language toggle!)
  useEffect(() => {
    if (!started || submitting) return undefined;
    const timer = setInterval(() => {
      updateActiveSession((prev) => {
        if (!prev || !prev.acknowledgedInstructions) return prev;
        const nextRemaining = Math.max(0, (prev.remainingSeconds || 0) - 1);
        const nextElapsed = (prev.elapsedSeconds || 0) + 1;
        const q = prev.questions[prev.currentIndex];
        let nextResponses = prev.responses;
        if (q) {
          const prevResp = prev.responses[q.id] || {};
          nextResponses = {
            ...prev.responses,
            [q.id]: {
              ...prevResp,
              visited: true,
              timeSec: (prevResp.timeSec || 0) + 1,
            },
          };
        }
        return {
          ...prev,
          remainingSeconds: nextRemaining,
          elapsedSeconds: nextElapsed,
          responses: nextResponses,
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitting, updateActiveSession]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (started && !submitting && activeSession && activeSession.remainingSeconds <= 0) {
      finishExam(true);
    }
  }, [started, submitting, activeSession?.remainingSeconds, finishExam]);

  const goToIndex = useCallback(
    (idx) => {
      if (idx < 0 || idx >= questions.length) return;
      updateActiveSession((prev) => {
        if (!prev) return prev;
        const targetQ = prev.questions[idx];
        const prevResp = prev.responses[targetQ.id] || {};
        return {
          ...prev,
          currentIndex: idx,
          responses: {
            ...prev.responses,
            [targetQ.id]: {
              ...prevResp,
              visited: true,
            },
          },
        };
      });
      setPaletteOpen(false);
    },
    [questions.length, updateActiveSession]
  );

  const selectOption = useCallback(
    (optIndex) => {
      if (!currentQuestion) return;
      updateActiveSession((prev) => {
        if (!prev) return prev;
        const q = prev.questions[prev.currentIndex];
        const prevResp = prev.responses[q.id] || {};
        return {
          ...prev,
          responses: {
            ...prev.responses,
            [q.id]: {
              ...prevResp,
              visited: true,
              selectedIndex: optIndex,
            },
          },
        };
      });
    },
    [currentQuestion, updateActiveSession]
  );

  const clearResponse = useCallback(() => {
    if (!currentQuestion) return;
    updateActiveSession((prev) => {
      if (!prev) return prev;
      const q = prev.questions[prev.currentIndex];
      const prevResp = prev.responses[q.id] || {};
      return {
        ...prev,
        responses: {
          ...prev.responses,
          [q.id]: {
            ...prevResp,
            visited: true,
            selectedIndex: null,
          },
        },
      };
    });
  }, [currentQuestion, updateActiveSession]);

  const toggleMarkAndNext = useCallback(() => {
    if (!currentQuestion) return;
    updateActiveSession((prev) => {
      if (!prev) return prev;
      const q = prev.questions[prev.currentIndex];
      const prevResp = prev.responses[q.id] || {};
      const nextIdx =
        prev.currentIndex < prev.questions.length - 1 ? prev.currentIndex + 1 : prev.currentIndex;
      const nextQ = prev.questions[nextIdx];
      const nextResp = prev.responses[nextQ.id] || {};
      return {
        ...prev,
        currentIndex: nextIdx,
        responses: {
          ...prev.responses,
          [q.id]: {
            ...prevResp,
            visited: true,
            markedForReview: true,
          },
          ...(nextIdx !== prev.currentIndex
            ? { [nextQ.id]: { ...nextResp, visited: true } }
            : {}),
        },
      };
    });
  }, [currentQuestion, updateActiveSession]);

  const saveAndNext = useCallback(() => {
    if (!currentQuestion) return;
    updateActiveSession((prev) => {
      if (!prev) return prev;
      const q = prev.questions[prev.currentIndex];
      const prevResp = prev.responses[q.id] || {};
      const hasAnswer =
        prevResp.selectedIndex !== null &&
        prevResp.selectedIndex !== undefined &&
        prevResp.selectedIndex >= 0;
      const nextIdx =
        prev.currentIndex < prev.questions.length - 1 ? prev.currentIndex + 1 : prev.currentIndex;
      const nextQ = prev.questions[nextIdx];
      const nextResp = prev.responses[nextQ.id] || {};
      return {
        ...prev,
        currentIndex: nextIdx,
        responses: {
          ...prev.responses,
          [q.id]: {
            ...prevResp,
            visited: true,
            markedForReview: hasAnswer ? false : prevResp.markedForReview,
          },
          ...(nextIdx !== prev.currentIndex
            ? { [nextQ.id]: { ...nextResp, visited: true } }
            : {}),
        },
      };
    });
  }, [currentQuestion, updateActiveSession]);

  const toggleBookmark = useCallback(() => {
    if (!currentQuestion) return;
    updateActiveSession((prev) => {
      if (!prev) return prev;
      const q = prev.questions[prev.currentIndex];
      const prevResp = prev.responses[q.id] || {};
      return {
        ...prev,
        responses: {
          ...prev.responses,
          [q.id]: {
            ...prevResp,
            visited: true,
            bookmarked: !prevResp.bookmarked,
          },
        },
      };
    });
  }, [currentQuestion, updateActiveSession]);

  // Exact v2.0 CBT Keyboard Shortcuts: 1-4 select, N Next, P Previous, M Mark, C Clear, Enter Save & Next, ? Hints
  useEffect(() => {
    if (!started || confirmSubmitOpen || confirmExitOpen) return undefined;
    function onKeyDown(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '?') {
        e.preventDefault();
        setShortcutHintOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setShortcutHintOpen(false);
        return;
      }
      if (shortcutHintOpen) return;

      const key = e.key.toLowerCase();
      if (key === '1') selectOption(0);
      else if (key === '2') selectOption(1);
      else if (key === '3') selectOption(2);
      else if (key === '4') selectOption(3);
      else if (key === 'enter') {
        e.preventDefault();
        saveAndNext();
      } else if (key === 'n' || key === 'arrowright') {
        e.preventDefault();
        goToIndex(currentIndex + 1);
      } else if (key === 'p' || key === 'arrowleft') {
        e.preventDefault();
        goToIndex(currentIndex - 1);
      } else if (key === 'm') {
        e.preventDefault();
        toggleMarkAndNext();
      } else if (key === 'c') {
        e.preventDefault();
        clearResponse();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    started,
    confirmSubmitOpen,
    confirmExitOpen,
    shortcutHintOpen,
    selectOption,
    clearResponse,
    saveAndNext,
    goToIndex,
    currentIndex,
    toggleMarkAndNext,
  ]);

  const counts = useMemo(
    () => (hasValidSession ? countPaletteStates(questions, activeSession.responses || {}) : null),
    [hasValidSession, questions, activeSession?.responses]
  );

  const sectionStats = useMemo(() => {
    if (!hasValidSession) return [];
    return sections.map((secName) => {
      const indices = [];
      questions.forEach((q, idx) => {
        if ((q.section || q.subject || 'General') === secName) indices.push(idx);
      });
      const qs = indices.map((i) => questions[i]);
      return {
        name: secName,
        indices,
        counts: countPaletteStates(qs, activeSession.responses || {}),
      };
    });
  }, [hasValidSession, sections, questions, activeSession?.responses]);

  if (!storageReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-sm font-semibold text-slate-500">Loading exam environment…</div>
      </div>
    );
  }

  if (!hasValidSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-soft">
          <BrandLogo showText />
          <h1 className="mt-5 text-xl font-extrabold text-slate-900 dark:text-white">
            Exam session not found
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            This test may have already been submitted or cleared from this browser.
          </p>
          <Link
            to="/mocks"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white"
          >
            Back to Mock Library
          </Link>
        </div>
      </div>
    );
  }

  const activeLang = language;

  // --- Phase 1: Instructions Screen ---
  if (!started) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 flex items-center justify-between">
          <BrandLogo size={30} subtitle="Computer-Based Test Simulator" />
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-lg px-2 py-1 ${activeLang === 'en' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`rounded-lg px-2 py-1 font-deva ${activeLang === 'hi' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                हिंदी
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('/mocks')}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              ← Back
            </button>
          </div>
        </header>

        <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  {activeSession.examTag} • Candidate Instructions
                </div>
                <h1 className="text-xl font-extrabold mt-0.5">{activeSession.mockTitle}</h1>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
                <span className="rounded-lg bg-white/10 px-3 py-1.5">
                  {questions.length} Qs
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-1.5">
                  {Math.round(activeSession.durationSeconds / 60)} Mins
                </span>
                <span className="rounded-lg bg-rose-500/25 text-rose-200 px-3 py-1.5">
                  +1 / {formatPenalty(activeSession.negativeMark)}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <h2 className="font-extrabold text-slate-900 dark:text-white mb-2">
                  {t(activeLang, 'instructionsTitle')}
                </h2>
                <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    Total duration is{' '}
                    <strong>{Math.round(activeSession.durationSeconds / 60)} minutes</strong>. The
                    clock runs continuously and auto-submits at 00:00.
                  </li>
                  <li>
                    Each correct answer awards <strong>+1 mark</strong>. Wrong answers deduct{' '}
                    <strong>{formatPenalty(activeSession.negativeMark)} marks</strong>.
                  </li>
                  <li>
                    <strong>Answered &amp; Marked for Review</strong> questions are{' '}
                    <strong>evaluated in your final score</strong> just like real TCS iON exams.
                  </li>
                  <li>
                    Use the top-bar <strong>EN | हिंदी</strong> toggle anytime to switch question
                    language without losing progress or timer state.
                  </li>
                  <li>
                    Includes an on-screen <strong>Scientific Calculator</strong> (ideal for RRB JE
                    CBT-II) and full keyboard shortcuts (press <strong>?</strong> during the exam).
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Question Palette Symbol Guide
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                  <div className="flex items-center gap-3">
                    <PaletteBadgeShape state="not_visited" number="1" />
                    <span>{t(activeLang, 'notVisited')}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PaletteBadgeShape state="not_answered" number="2" />
                    <span>{t(activeLang, 'notAnswered')}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PaletteBadgeShape state="answered" number="3" />
                    <span>{t(activeLang, 'answered')}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PaletteBadgeShape state="marked" number="4" />
                    <span>{t(activeLang, 'marked')}</span>
                  </div>
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <PaletteBadgeShape state="answered_marked" number="5" />
                    <span>{t(activeLang, 'answeredMarked')}</span>
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/60 dark:bg-indigo-950/30 p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={readyChecked}
                  onChange={(e) => setReadyChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-indigo-600"
                />
                <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  {t(activeLang, 'readyAck')}
                </span>
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen (Recommended)'}
                </button>
                <button
                  type="button"
                  disabled={!readyChecked}
                  onClick={() => {
                    const firstQ = questions[0];
                    updateActiveSession((prev) => ({
                      ...prev,
                      acknowledgedInstructions: true,
                      currentIndex: 0,
                      responses: firstQ
                        ? {
                            ...prev.responses,
                            [firstQ.id]: {
                              ...(prev.responses[firstQ.id] || {}),
                              visited: true,
                            },
                          }
                        : prev.responses,
                    }));
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed px-6 py-3 text-sm font-bold text-white shadow-sm transition-all"
                >
                  {t(activeLang, 'readyBegin')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Phase 2: Live CBT Exam Interface ---
  const activeSectionName = currentQuestion?.section || currentQuestion?.subject || sections[0] || 'General';
  const currentSecStat = sectionStats.find((s) => s.name === activeSectionName);
  const displayedIndices = showAllSections
    ? questions.map((_, idx) => idx)
    : currentSecStat?.indices || questions.map((_, idx) => idx);

  const remSec = activeSession.remainingSeconds || 0;
  const timerTone =
    remSec <= 60
      ? 'bg-rose-600 text-white animate-pulse-soft'
      : remSec <= 300
        ? 'bg-amber-500 text-white'
        : 'bg-slate-900 dark:bg-slate-800 text-white';

  const qTime = Math.round(currentResponse.timeSec || 0);
  const isOverTime = qTime > TIME_TRAP_THRESHOLD_SEC;
  const fontClass =
    fontScale === 'sm' ? 'text-[14px]' : fontScale === 'lg' ? 'text-[19px]' : 'text-[16px]';

  const displayQuestion = localizeText(
    currentQuestion?.questionEn || currentQuestion?.question,
    currentQuestion?.questionHi,
    activeLang
  );
  const displayOptions = localizeOptions(
    currentQuestion?.optionsEn || currentQuestion?.options,
    currentQuestion?.optionsHi,
    activeLang
  );

  const renderPaletteContent = () => (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3 bg-slate-50 dark:bg-slate-800/50">
        <div className="h-10 w-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
          {profileName?.slice(0, 1).toUpperCase() || <User className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {profileName}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {activeSession.examTag} Candidate
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaletteOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
          aria-label="Close palette"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 border-b border-slate-200 dark:border-slate-800 px-4 py-3 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <PaletteBadgeShape state="answered" number={counts.answered} />
          <span>{t(activeLang, 'answered')}</span>
        </div>
        <div className="flex items-center gap-2">
          <PaletteBadgeShape state="not_answered" number={counts.not_answered} />
          <span>{t(activeLang, 'notAnswered')}</span>
        </div>
        <div className="flex items-center gap-2">
          <PaletteBadgeShape state="not_visited" number={counts.not_visited} />
          <span>{t(activeLang, 'notVisited')}</span>
        </div>
        <div className="flex items-center gap-2">
          <PaletteBadgeShape state="marked" number={counts.marked} />
          <span>{t(activeLang, 'marked')}</span>
        </div>
        <div className="col-span-2 flex items-center gap-2">
          <PaletteBadgeShape state="answered_marked" number={counts.answered_marked} />
          <span className="leading-tight">{t(activeLang, 'answeredMarked')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between bg-indigo-600 text-white px-4 py-2 text-xs font-bold">
        <span className="truncate">
          {showAllSections ? t(activeLang, 'allQuestions') : activeSectionName}
        </span>
        {sections.length > 1 && (
          <button
            type="button"
            onClick={() => setShowAllSections((v) => !v)}
            className="text-[10px] underline decoration-indigo-200 hover:text-indigo-100 shrink-0 ml-2"
          >
            {showAllSections ? t(activeLang, 'sectionOnly') : t(activeLang, 'showAll')}
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
          {t(activeLang, 'chooseQuestion')}
        </div>
        <div className="grid grid-cols-5 gap-2.5">
          {displayedIndices.map((idx) => {
            const q = questions[idx];
            const st = getQuestionState(activeSession.responses?.[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => goToIndex(idx)}
                className="flex items-center justify-center focus:outline-none"
                title={`Q${idx + 1} (${st.replace('_', ' ')})`}
              >
                <PaletteBadgeShape state={st} number={idx + 1} active={idx === currentIndex} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-800/40">
        <button
          type="button"
          onClick={() => setConfirmSubmitOpen(true)}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition-colors"
        >
          <Send className="h-4 w-4" />
          {t(activeLang, 'submitExam')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 sm:h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo size={28} showText={false} />
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
              {activeSession.mockTitle}
            </h1>
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span>{activeSession.examTag}</span>
              <span>•</span>
              <span>+1 / {formatPenalty(activeSession.negativeMark)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Seamless EN | हिंदी Toggle inside Exam Header */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Toggle exam language"
          >
            <Languages className="h-3 w-3 text-indigo-500 ml-1 mr-0.5 hidden sm:block" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded px-1.5 py-1 transition-colors ${
                activeLang === 'en'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`rounded px-1.5 py-1 font-deva transition-colors ${
                activeLang === 'hi'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Font Scale */}
          <div className="hidden xl:inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
            {[
              { id: 'sm', label: 'A−' },
              { id: 'md', label: 'A' },
              { id: 'lg', label: 'A+' },
            ].map((sz) => (
              <button
                key={sz.id}
                type="button"
                onClick={() => setFontScale(sz.id)}
                className={`rounded px-2 py-1 ${
                  fontScale === sz.id ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>

          {/* Virtual Scientific Calculator Toggle */}
          <button
            type="button"
            onClick={() => setCalcOpen((v) => !v)}
            className={`inline-flex h-9 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold transition-colors ${
              calcOpen
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title={t(activeLang, 'calculator')}
            aria-label="Toggle virtual scientific calculator"
          >
            <Calculator className="h-4 w-4" />
            <span className="hidden md:inline">{t(activeLang, 'calculator')}</span>
          </button>

          {/* Shortcut Hints (?) */}
          <button
            type="button"
            onClick={() => setShortcutHintOpen(true)}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Keyboard shortcuts (?)"
            aria-label="Keyboard shortcuts"
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          {/* Countdown Timer */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-extrabold tabular-nums shadow-sm ${timerTone}`}
            aria-label="Time remaining"
          >
            <Clock className="h-4 w-4" />
            <span>{formatClock(remSec)}</span>
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setConfirmExitOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            title="Pause / Exit test"
            aria-label="Pause or exit test"
          >
            <LogOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white"
            aria-label="Open question palette"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Section Switcher Bar */}
          <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-4 py-2 shrink-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
              {t(activeLang, 'sections')}
            </span>
            {sectionStats.map((sec) => {
              const isActive = sec.name === activeSectionName;
              const secDone = sec.counts.answered + sec.counts.answered_marked;
              return (
                <button
                  key={sec.name}
                  type="button"
                  onClick={() => goToIndex(sec.indices[0])}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{sec.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {secDone}/{sec.indices.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Question Content */}
          {currentQuestion && (
            <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-950/60 px-4 sm:px-8 py-5 sm:py-6">
              <div className="max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {t(activeLang, 'questionNo')} {currentIndex + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {t(activeLang, 'of')} {questions.length}
                    </span>
                    {currentQuestion.difficulty && (
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        {currentQuestion.difficulty}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums ${
                        isOverTime
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isOverTime && <AlertTriangle className="h-3 w-3" />}
                      <Clock className="h-3 w-3" />
                      {qTime}s
                    </span>

                    <span className="hidden sm:inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      +1
                    </span>
                    <span className="hidden sm:inline-flex rounded-full bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300 tabular-nums">
                      {formatPenalty(activeSession.negativeMark)}
                    </span>

                    <button
                      type="button"
                      onClick={toggleBookmark}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                        currentResponse.bookmarked
                          ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-600 dark:hover:text-amber-400'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${currentResponse.bookmarked ? 'fill-current' : ''}`}
                      />
                      <span className="hidden sm:inline">
                        {currentResponse.bookmarked ? t(activeLang, 'saved') : t(activeLang, 'save')}
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  className={`mt-5 leading-relaxed font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line ${fontClass} ${
                    activeLang === 'hi' ? 'font-deva' : ''
                  }`}
                >
                  {displayQuestion}
                </div>

                <div className="mt-6 space-y-3">
                  {displayOptions.map((opt, optIdx) => {
                    const selected = currentResponse.selectedIndex === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => selectOption(optIdx)}
                        className={`w-full text-left flex items-start gap-3.5 rounded-2xl border p-4 transition-all ${
                          selected
                            ? 'border-indigo-600 bg-indigo-50/80 dark:border-indigo-500 dark:bg-indigo-950/45 ring-2 ring-indigo-500/20'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-extrabold shrink-0 transition-colors ${
                            selected
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-300'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <div className={`flex-1 font-medium text-slate-800 dark:text-slate-100 ${fontClass} ${activeLang === 'hi' ? 'font-deva' : ''}`}>
                          {opt}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Bar */}
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMarkAndNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/50 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-violet-700 dark:text-violet-300 transition-colors"
              >
                <Flag className="h-4 w-4" />
                <span className="hidden sm:inline">{t(activeLang, 'markForReview')}</span>
                <span className="sm:hidden">{t(activeLang, 'markShort')}</span>
              </button>
              <button
                type="button"
                onClick={clearResponse}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">{t(activeLang, 'clearResponse')}</span>
                <span className="sm:hidden">{t(activeLang, 'clearShort')}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => goToIndex(currentIndex - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 disabled:opacity-40 px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{t(activeLang, 'previous')}</span>
              </button>
              {currentIndex === questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white"
                >
                  <Send className="h-4 w-4" />
                  {t(activeLang, 'submitExam')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={saveAndNext}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white"
                >
                  {t(activeLang, 'saveAndNext')}
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </footer>
        </div>

        <aside className="hidden lg:block lg:w-72 xl:w-80 border-l border-slate-200 dark:border-slate-800 shrink-0">
          {renderPaletteContent()}
        </aside>
      </div>

      {/* Draggable Scientific Virtual Calculator */}
      <ScientificCalculator open={calcOpen} onClose={() => setCalcOpen(false)} />

      {/* Mobile Palette Drawer */}
      {paletteOpen &&
        createPortal(
          <div className="fixed inset-0 z-[85] lg:hidden flex justify-end">
            <div className="fixed inset-0 bg-slate-950/60" onClick={() => setPaletteOpen(false)} />
            <div className="relative w-80 max-w-[90vw] h-full shadow-2xl z-10 animate-rp-in">
              {renderPaletteContent()}
            </div>
          </div>,
          document.body
        )}

      {/* Keyboard Shortcuts Hint Modal */}
      {shortcutHintOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[92] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            onClick={() => setShortcutHintOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Keyboard Shortcuts"
              className="animate-rp-scale w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Keyboard Shortcuts
                </h3>
                <button
                  type="button"
                  onClick={() => setShortcutHintOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {SHORTCUT_LIST.map((item) => (
                  <div key={item.keys} className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">{item.desc}</span>
                    <kbd className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-extrabold text-slate-800 dark:text-slate-100">
                      {item.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Pre-Submit Summary Modal */}
      {confirmSubmitOpen &&
        createPortal(
          <div className="fixed inset-0 z-[88] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
            <div className="animate-rp-scale w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {t(activeLang, 'examSummary')}
                </h3>
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 space-y-4 overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-3 font-bold">Section</th>
                      <th className="py-2 px-2 text-center font-bold">Total</th>
                      <th className="py-2 px-2 text-center font-bold text-emerald-600">{t(activeLang, 'answered')}</th>
                      <th className="py-2 px-2 text-center font-bold text-violet-600">Ans+Mark</th>
                      <th className="py-2 px-2 text-center font-bold text-rose-500">Skipped</th>
                      <th className="py-2 pl-2 text-center font-bold">{t(activeLang, 'notVisited')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                    {sectionStats.map((sec) => (
                      <tr key={sec.name}>
                        <td className="py-2.5 pr-3 font-semibold text-slate-800 dark:text-slate-100">
                          {sec.name}
                        </td>
                        <td className="py-2.5 px-2 text-center">{sec.counts.total}</td>
                        <td className="py-2.5 px-2 text-center font-bold text-emerald-600">
                          {sec.counts.answered}
                        </td>
                        <td className="py-2.5 px-2 text-center font-bold text-violet-600">
                          {sec.counts.answered_marked}
                        </td>
                        <td className="py-2.5 px-2 text-center font-bold text-rose-500">
                          {sec.counts.not_answered + sec.counts.marked}
                        </td>
                        <td className="py-2.5 pl-2 text-center text-slate-500">
                          {sec.counts.not_visited}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Both <strong>Answered</strong> and <strong>Answered &amp; Marked for Review</strong>{' '}
                  questions ({counts.answered + counts.answered_marked} total) will be evaluated.
                </p>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setConfirmSubmitOpen(false)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    {t(activeLang, 'returnToTest')}
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => finishExam(false)}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-5 py-2.5 text-sm font-extrabold text-white"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Evaluating…' : t(activeLang, 'confirmSubmit')}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Exit Modal */}
      {confirmExitOpen &&
        createPortal(
          <div className="fixed inset-0 z-[88] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
            <div className="animate-rp-scale w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Pause or leave exam?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Your answers and timer are saved automatically. You can resume right from the
                Dashboard anytime, or discard this attempt.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    if (document.fullscreenElement) {
                      await document.exitFullscreen?.().catch(() => {});
                    }
                    navigate('/');
                  }}
                  className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white"
                >
                  Save &amp; Return to Dashboard
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (document.fullscreenElement) {
                      await document.exitFullscreen?.().catch(() => {});
                    }
                    await discardActiveSession();
                    navigate('/mocks');
                  }}
                  className="w-full rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-4 py-2.5 text-sm font-bold"
                >
                  Discard Attempt
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExitOpen(false)}
                  className="w-full rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 py-2 text-xs font-bold"
                >
                  Keep Taking Exam
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
