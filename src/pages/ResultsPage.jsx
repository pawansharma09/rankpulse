import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  MinusCircle,
  AlertTriangle,
  Clock,
  Bookmark,
  Zap,
  MessageSquare,
  Crown,
  Gauge,
  Target,
  TrendingDown,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { localizeOptions, localizeText, t } from '../lib/i18n';
import { formatDurationCompact, formatPenalty, TIME_TRAP_THRESHOLD_SEC } from '../lib/scoring';
import { getMistakeSignature } from '../lib/storage';
import ScorecardModal from '../components/ScorecardModal';
import ShortcutModal from '../components/ShortcutModal';
import DoubtTutorDrawer from '../components/DoubtTutorDrawer';
import LaunchMockModal from '../components/LaunchMockModal';

function SpeedAccuracyScatter({ questionAnalysis, questions, onSelectQuestion }) {
  const [hovered, setHovered] = useState(null);
  const w = 540;
  const h = 215;
  const padL = 44;
  const padR = 16;
  const padT = 22;
  const padB = 30;

  const maxTime = Math.max(90, ...questionAnalysis.map((qa) => qa.timeSec + 10));
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xPos = (t) => padL + (Math.min(maxTime, Math.max(0, t)) / maxTime) * plotW;
  const yPos = (outcome) => {
    if (outcome === 'correct') return padT + plotH * 0.24;
    if (outcome === 'wrong') return padT + plotH * 0.56;
    return padT + plotH * 0.84;
  };

  const trapX = xPos(TIME_TRAP_THRESHOLD_SEC);

  return (
    <div className="relative">
      <div className="w-full">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto select-none block">
          {/* Time trap danger zone */}
          <rect
            x={trapX}
            y={padT}
            width={Math.max(0, w - padR - trapX)}
            height={plotH}
            fill="rgba(245, 158, 11, 0.1)"
            rx="6"
          />
          <line
            x1={trapX}
            y1={padT}
            x2={trapX}
            y2={padT + plotH}
            stroke="#f59e0b"
            strokeDasharray="5 4"
            strokeWidth="1.5"
          />
          <text
            x={w - padR - 6}
            y={padT - 7}
            textAnchor="end"
            fill="#d97706"
            fontSize="10"
            fontWeight="700"
          >
            Time Trap Zone (&gt;60s)
          </text>

          {/* Horizontal lane guides */}
          {[
            { label: 'Right', y: yPos('correct'), color: '#10b981' },
            { label: 'Wrong', y: yPos('wrong'), color: '#f43f5e' },
            { label: 'Skip', y: yPos('unattempted'), color: '#94a3b8' },
          ].map((lane) => (
            <g key={lane.label}>
              <line
                x1={padL}
                y1={lane.y}
                x2={w - padR}
                y2={lane.y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={lane.y + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fill={lane.color}
              >
                {lane.label}
              </text>
            </g>
          ))}

          {/* X-axis ticks */}
          {[0, 30, 60, 90, maxTime]
            .filter((v, i, arr) => v <= maxTime && arr.indexOf(v) === i)
            .sort((a, b) => a - b)
            .map((tick) => (
              <text
                key={tick}
                x={xPos(tick)}
                y={h - 10}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                className="fill-slate-400"
              >
                {tick}s
              </text>
            ))}

          {/* Dots */}
          {questionAnalysis.map((qa) => {
            const jitter = ((qa.index % 5) - 2) * 5.5;
            const cx = xPos(qa.timeSec);
            const cy = yPos(qa.outcome) + jitter;
            const fill =
              qa.outcome === 'correct'
                ? '#10b981'
                : qa.outcome === 'wrong'
                  ? '#f43f5e'
                  : '#94a3b8';
            const isHovered = hovered?.index === qa.index;
            return (
              <circle
                key={qa.questionId}
                cx={cx}
                cy={cy}
                r={isHovered ? 8.5 : 6.2}
                fill={fill}
                fillOpacity={isHovered ? 1 : 0.82}
                stroke={qa.isTimeTrap ? '#f59e0b' : '#ffffff'}
                strokeWidth={qa.isTimeTrap ? 2.2 : 1.3}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHovered(qa)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectQuestion(qa.index)}
              />
            );
          })}
        </svg>
      </div>

      {hovered && (
        <div className="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="font-semibold text-slate-800 dark:text-slate-100 truncate max-w-lg">
            Q{hovered.index + 1}: {questions[hovered.index]?.question}
          </div>
          <div className="flex items-center gap-2 font-bold tabular-nums shrink-0">
            <span className="text-slate-500">{hovered.section}</span>
            <span>•</span>
            <span className={hovered.isTimeTrap ? 'text-amber-600' : 'text-indigo-600 dark:text-indigo-400'}>
              {hovered.timeSec}s
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const {
    attempts,
    mistakes,
    storageReady,
    toggleBookmarkGlobal,
    startExamSession,
    isPro,
    language,
    openUpgradeModal,
  } = useApp();

  const [reviewFilter, setReviewFilter] = useState('all');
  const [scorecardOpen, setScorecardOpen] = useState(false);
  const [shortcutTarget, setShortcutTarget] = useState(null);
  const [tutorTarget, setTutorTarget] = useState(null);
  const [launchConfigMock, setLaunchConfigMock] = useState(null);

  const attempt = useMemo(
    () => attempts.find((a) => a.id === attemptId) || null,
    [attempts, attemptId]
  );

  const bookmarkedSet = useMemo(() => {
    const s = new Set();
    for (const m of mistakes) {
      if (m.bookmarked) s.add(m.id);
    }
    return s;
  }, [mistakes]);

  const filteredItems = useMemo(() => {
    if (!attempt) return [];
    const analysis = attempt.result?.questionAnalysis || [];
    return analysis.filter((qa) => {
      const q = attempt.questions[qa.index];
      const isBm = q ? bookmarkedSet.has(getMistakeSignature(q)) || qa.bookmarked : false;
      if (reviewFilter === 'wrong') return qa.outcome === 'wrong';
      if (reviewFilter === 'correct') return qa.outcome === 'correct';
      if (reviewFilter === 'skipped') return qa.outcome === 'unattempted';
      if (reviewFilter === 'traps') return qa.isTimeTrap;
      if (reviewFilter === 'bookmarked') return isBm;
      return true;
    });
  }, [attempt, reviewFilter, bookmarkedSet]);

  if (!storageReady) {
    return <div className="py-16 text-center text-sm text-slate-500">Loading report…</div>;
  }

  if (!attempt) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Result report not found
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          This attempt may have been deleted from your browser storage.
        </p>
        <Link
          to="/history"
          className="inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          View Attempt History
        </Link>
      </div>
    );
  }

  const r = attempt.result || {};
  const wrongQuestions = (r.questionAnalysis || [])
    .filter((qa) => qa.outcome === 'wrong')
    .map((qa) => attempt.questions[qa.index])
    .filter(Boolean);

  function scrollToQuestion(idx) {
    setReviewFilter('all');
    setTimeout(() => {
      document.getElementById(`review-q-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }

  async function handleLaunch(options) {
    if (!launchConfigMock) return;
    const session = await startExamSession(launchConfigMock, options);
    setLaunchConfigMock(null);
    navigate(`/exam/${session.id}`);
  }

  return (
    <div className="space-y-7 animate-rp-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Attempts
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {attempt.mockTitle}
            </h1>
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              {attempt.examTag}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Completed{' '}
            {new Date(attempt.completedAt).toLocaleString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}{' '}
            • Penalty rule: {formatPenalty(r.negativeMark)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 print-hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Printer className="h-4 w-4" />
            {t(language, 'exportSolutionSheet')}
          </button>
          <button
            type="button"
            onClick={() => setScorecardOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
          >
            <Share2 className="h-4 w-4" />
            Share Scorecard PNG
          </button>
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setLaunchConfigMock({
                  id: `retry-wrong-${attempt.id}`,
                  title: `Re-attempt Wrong (${wrongQuestions.length} Qs)`,
                  examTag: attempt.examTag,
                  defaultNegativeMark: r.negativeMark,
                  defaultDurationMin: Math.max(5, wrongQuestions.length),
                  questions: wrongQuestions,
                  _isMistake: true,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 px-4 py-2.5 text-sm font-bold text-rose-700 dark:text-rose-300 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Retry {wrongQuestions.length} Wrong
            </button>
          )}
        </div>
      </div>

      {/* Hero Score Card */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            Final Score
          </div>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-5xl sm:text-6xl font-extrabold">{r.score}</span>
            <span className="text-2xl font-bold text-slate-400">/ {r.maxScore}</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-300">
              Practice Percentile Band: {r.estimatedPercentile}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-100">
              {formatDurationCompact(r.elapsedSeconds)} total
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <Target className="h-4 w-4 text-emerald-300" />
            <div className="mt-2 text-2xl font-extrabold tabular-nums">
              {Math.round(r.accuracyPercent || 0)}%
            </div>
            <div className="text-[11px] text-slate-300 font-semibold">Accuracy</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <Gauge className="h-4 w-4 text-indigo-300" />
            <div className="mt-2 text-2xl font-extrabold tabular-nums">
              {Math.round(r.attemptRatePercent || 0)}%
            </div>
            <div className="text-[11px] text-slate-300 font-semibold">Attempt Rate</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <TrendingDown className="h-4 w-4 text-rose-300" />
            <div className="mt-2 text-2xl font-extrabold tabular-nums text-rose-200">
              −{r.negativeMarksLost ?? 0}
            </div>
            <div className="text-[11px] text-slate-300 font-semibold">Negative Lost</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <Clock className="h-4 w-4 text-amber-300" />
            <div className="mt-2 text-2xl font-extrabold tabular-nums">
              {r.avgTimePerQuestion || 0}s
            </div>
            <div className="text-[11px] text-slate-300 font-semibold">Avg / Question</div>
          </div>
        </div>
      </section>

      {/* Time Trap & Rush Alert Strip */}
      {(r.timeTrapsCount > 0 || r.sillyRushesCount > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {r.timeTrapsCount > 0 && (
            <div className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/35 p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-extrabold text-amber-950 dark:text-amber-100">
                    {r.timeTrapsCount} Time Trap{r.timeTrapsCount > 1 ? 's' : ''} Flagged (&gt;60s)
                  </div>
                  <p className="text-xs text-amber-800/85 dark:text-amber-300/90 mt-0.5">
                    Review shortcuts for slow questions so you bank extra minutes on exam day.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReviewFilter('traps')}
                className="rounded-xl bg-amber-600 hover:bg-amber-700 px-3 py-1.5 text-xs font-bold text-white shrink-0"
              >
                Inspect
              </button>
            </div>
          )}
          {r.sillyRushesCount > 0 && (
            <div className="rounded-2xl border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/35 p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-extrabold text-rose-950 dark:text-rose-100">
                    {r.sillyRushesCount} Silly Rush{r.sillyRushesCount > 1 ? 'es' : ''} (&lt;10s &amp; Wrong)
                  </div>
                  <p className="text-xs text-rose-800/85 dark:text-rose-300/90 mt-0.5">
                    Slow down by 3–4 seconds to re-read units and negation words.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 px-3 py-1.5 text-xs font-bold text-white shrink-0"
              >
                Review
              </button>
            </div>
          )}
        </section>
      )}

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section Breakdown Bar Charts */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Section-wise Breakdown
            </h2>
            <div className="flex items-center gap-3 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Right ({r.correct})
              </span>
              <span className="flex items-center gap-1 text-rose-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> Wrong ({r.wrong})
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-300 dark:bg-slate-600" /> Skip ({r.unattempted})
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {(r.sectionBreakdown || []).map((sec) => {
              const pRight = sec.total > 0 ? (sec.correct / sec.total) * 100 : 0;
              const pWrong = sec.total > 0 ? (sec.wrong / sec.total) * 100 : 0;
              const pSkip = sec.total > 0 ? (sec.unattempted / sec.total) * 100 : 0;
              return (
                <div key={sec.section} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-bold text-slate-800 dark:text-slate-100 truncate">
                      {sec.section}
                    </span>
                    <span className="font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                      Score {sec.score}/{sec.total} • {Math.round(sec.accuracyPercent)}% acc • avg {sec.avgTimeSec}s
                    </span>
                  </div>
                  <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    {pRight > 0 && (
                      <div
                        className="bg-emerald-500 h-full transition-all"
                        style={{ width: `${pRight}%` }}
                        title={`${sec.correct} correct`}
                      />
                    )}
                    {pWrong > 0 && (
                      <div
                        className="bg-rose-500 h-full transition-all"
                        style={{ width: `${pWrong}%` }}
                        title={`${sec.wrong} wrong`}
                      />
                    )}
                    {pSkip > 0 && (
                      <div
                        className="bg-slate-300 dark:bg-slate-600 h-full transition-all"
                        style={{ width: `${pSkip}%` }}
                        title={`${sec.unattempted} skipped`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Speed vs Accuracy Map */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Speed vs. Accuracy Map
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hover any dot to inspect time taken, or click to jump directly to its solution.
            </p>
          </div>
          <SpeedAccuracyScatter
            questionAnalysis={r.questionAnalysis || []}
            questions={attempt.questions}
            onSelectQuestion={scrollToQuestion}
          />
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Detailed Question Review
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All (${r.totalQuestions})` },
              { id: 'wrong', label: `Wrong (${r.wrong})` },
              { id: 'correct', label: `Right (${r.correct})` },
              { id: 'skipped', label: `Skipped (${r.unattempted})` },
              { id: 'traps', label: `Time Traps (${r.timeTrapsCount})` },
              { id: 'bookmarked', label: 'Bookmarked' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setReviewFilter(pill.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  reviewFilter === pill.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500">
              No questions match this filter.
            </div>
          ) : (
            filteredItems.map((qa) => {
              const q = attempt.questions[qa.index];
              if (!q) return null;
              const sig = getMistakeSignature(q);
              const isBookmarked = bookmarkedSet.has(sig);

              return (
                <article
                  id={`review-q-${qa.index}`}
                  key={qa.questionId}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-7 px-2.5 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                        Q{qa.index + 1}
                      </span>
                      {qa.outcome === 'correct' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct (+1)
                        </span>
                      )}
                      {qa.outcome === 'wrong' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                          <XCircle className="h-3.5 w-3.5" /> Wrong ({qa.marksAwarded})
                        </span>
                      )}
                      {qa.outcome === 'unattempted' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                          <MinusCircle className="h-3.5 w-3.5" /> Skipped (0)
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-slate-500">
                        {qa.section} • {qa.topic}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums ${
                          qa.isTimeTrap
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {qa.isTimeTrap && <AlertTriangle className="h-3 w-3" />}
                        {qa.timeSec}s {qa.isTimeTrap ? '• Trap' : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmarkGlobal(q, {
                            sourceMockTitle: attempt.mockTitle,
                            examTag: attempt.examTag,
                            timeSec: qa.timeSec,
                          })
                        }
                        className={`inline-flex items-center justify-center h-8 w-8 rounded-lg border transition-colors ${
                          isBookmarked
                            ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-600'
                        }`}
                        title={isBookmarked ? 'Remove bookmark' : 'Save to Mistake Notebook'}
                      >
                        <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <p className={`text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed ${language === 'hi' ? 'font-deva' : ''}`}>
                    {localizeText(q.questionEn || q.question, q.questionHi, language)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {localizeOptions(q.optionsEn || q.options, q.optionsHi, language).map((opt, idx) => {
                      const isCorrect = idx === qa.correctIndex;
                      const isUserWrong = qa.selectedIndex === idx && !isCorrect;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200 font-semibold'
                              : isUserWrong
                                ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200 font-semibold'
                                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <span className="font-extrabold text-xs">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                          {isUserWrong && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  {q.shortcut && (
                    <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/50 px-4 py-2.5 text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                      <span className="font-extrabold text-amber-700 dark:text-amber-300">
                        ⚡ 10-Second Shortcut:{' '}
                      </span>
                      {q.shortcut}
                    </div>
                  )}

                  {(q.explanation || q.standardSolution) && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                      <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                        Solution:{' '}
                      </span>
                      {q.standardSolution || q.explanation}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1 print-hidden">
                    <button
                      type="button"
                      onClick={() => setShortcutTarget({ question: q, userIndex: qa.selectedIndex })}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 px-3.5 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 transition-colors"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      Explain Shortcut
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isPro) {
                          openUpgradeModal(
                            'Ask unlimited follow-up doubts on any question with the Pro 1-on-1 Doubt Tutor.'
                          );
                          return;
                        }
                        setTutorTarget({ question: q, userIndex: qa.selectedIndex });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white transition-colors"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Ask Tutor
                      {!isPro && <Crown className="h-3 w-3 text-amber-300" />}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <ScorecardModal open={scorecardOpen} attempt={attempt} onClose={() => setScorecardOpen(false)} />
      <ShortcutModal
        open={Boolean(shortcutTarget)}
        question={shortcutTarget?.question}
        userIndex={shortcutTarget?.userIndex}
        onClose={() => setShortcutTarget(null)}
      />
      <DoubtTutorDrawer
        open={Boolean(tutorTarget)}
        question={tutorTarget?.question}
        userIndex={tutorTarget?.userIndex}
        onClose={() => setTutorTarget(null)}
      />
      <LaunchMockModal
        mock={launchConfigMock}
        isMistakeReattempt={Boolean(launchConfigMock?._isMistake)}
        onClose={() => setLaunchConfigMock(null)}
        onLaunch={handleLaunch}
      />
    </div>
  );
}
