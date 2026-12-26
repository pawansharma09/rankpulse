import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  FileUp,
  BookX,
  Calculator,
  Crown,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Flame,
  Swords,
} from 'lucide-react';
import { BUILT_IN_MOCKS, TOTAL_BUILT_IN_QUESTIONS } from '../data/builtInMocks';
import { useApp } from '../context/AppContext';
import LaunchMockModal from '../components/LaunchMockModal';
import { formatDurationCompact } from '../lib/scoring';
import { getLocalDateKey } from '../lib/storage';
import { localizeText } from '../lib/i18n';

function MasteryRadarChart({ masteryData }) {
  if (!masteryData || masteryData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <Target className="h-8 w-8 text-slate-300 dark:text-slate-700" />
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 max-w-xs">
          Complete 1 mock test to unlock your live Subject Mastery breakdown.
        </p>
      </div>
    );
  }

  // Render crisp radar polygon if >= 3 subjects, else crisp horizontal mastery bars
  const showRadar = masteryData.length >= 3;
  const topSubjects = masteryData.slice(0, 6);
  const size = 250;
  const cx = size / 2;
  const cy = size / 2;
  const rMax = 84;

  const angleFor = (idx, total) => -Math.PI / 2 + (idx * 2 * Math.PI) / total;
  const pointAt = (ratio, idx, total) => {
    const a = angleFor(idx, total);
    return `${(cx + rMax * ratio * Math.cos(a)).toFixed(1)},${(cy + rMax * ratio * Math.sin(a)).toFixed(1)}`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      {showRadar && (
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[230px] mx-auto h-auto select-none">
          {[0.25, 0.5, 0.75, 1].map((level) => (
            <polygon
              key={level}
              points={topSubjects.map((_, i) => pointAt(level, i, topSubjects.length)).join(' ')}
              fill="none"
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-700"
              strokeWidth="1"
            />
          ))}
          {topSubjects.map((sub, i) => {
            const a = angleFor(i, topSubjects.length);
            const lx = cx + (rMax + 24) * Math.cos(a);
            const ly = cy + (rMax + 24) * Math.sin(a);
            return (
              <g key={sub.subject}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + rMax * Math.cos(a)}
                  y2={cy + rMax * Math.sin(a)}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
                <text
                  x={lx}
                  y={ly + 3}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  className="fill-slate-600 dark:fill-slate-300"
                >
                  {sub.shortLabel}
                </text>
              </g>
            );
          })}
          <polygon
            points={topSubjects
              .map((s, i) => pointAt(Math.max(0.08, s.accuracy / 100), i, topSubjects.length))
              .join(' ')}
            fill="rgba(79, 70, 229, 0.25)"
            stroke="#4f46e5"
            strokeWidth="2.2"
          />
          {topSubjects.map((s, i) => {
            const [px, py] = pointAt(Math.max(0.08, s.accuracy / 100), i, topSubjects.length).split(',');
            return <circle key={s.subject} cx={px} cy={py} r="3.5" fill="#4f46e5" stroke="#fff" strokeWidth="1.2" />;
          })}
        </svg>
      )}

      <div className={`space-y-2.5 ${showRadar ? '' : 'sm:col-span-2'}`}>
        {topSubjects.map((s) => (
          <div key={s.subject} className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold">
              <span className="text-slate-700 dark:text-slate-200 truncate">{s.subject}</span>
              <span className="tabular-nums text-indigo-600 dark:text-indigo-400">
                {s.accuracy}% ({s.correct}/{s.attempted})
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  s.accuracy >= 75
                    ? 'bg-emerald-500'
                    : s.accuracy >= 50
                      ? 'bg-indigo-500'
                      : 'bg-amber-500'
                }`}
                style={{ width: `${Math.max(4, s.accuracy)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    profileName,
    language,
    attempts,
    mistakes,
    customMocks,
    activeSession,
    studyActivity,
    streakDays,
    startExamSession,
    discardActiveSession,
    isPro,
    openUpgradeModal,
  } = useApp();

  const [selectedMock, setSelectedMock] = useState(null);

  const stats = useMemo(() => {
    const totalTests = attempts.length;
    const avgAccuracy =
      totalTests > 0
        ? Math.round(
            attempts.reduce((acc, a) => acc + (a.result?.accuracyPercent || 0), 0) / totalTests
          )
        : 0;
    const totalTimeTraps = attempts.reduce((acc, a) => acc + (a.result?.timeTrapsCount || 0), 0);
    const unresolvedMistakes = mistakes.filter((m) => m.wrongCount > 0 && !m.mastered).length;
    return { totalTests, avgAccuracy, totalTimeTraps, unresolvedMistakes };
  }, [attempts, mistakes]);

  const heatmapDays = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const key = getLocalDateKey(-i);
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const label = dt.toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 2);
      const entry = studyActivity?.[key] || { count: 0, tests: 0 };
      days.push({ key, label, count: entry.count || 0, tests: entry.tests || 0, isToday: i === 0 });
    }
    return days;
  }, [studyActivity]);

  const masteryData = useMemo(() => {
    const map = new Map();
    for (const att of attempts) {
      for (const sec of att.result?.sectionBreakdown || []) {
        if (!sec.attempted) continue;
        const name = sec.section || 'General';
        const prev = map.get(name) || { correct: 0, attempted: 0 };
        map.set(name, {
          correct: prev.correct + (sec.correct || 0),
          attempted: prev.attempted + (sec.attempted || 0),
        });
      }
    }
    return Array.from(map.entries())
      .map(([subject, data]) => ({
        subject,
        shortLabel: subject.split(' ')[0].slice(0, 9),
        correct: data.correct,
        attempted: data.attempted,
        accuracy: data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0,
      }))
      .sort((a, b) => b.attempted - a.attempted);
  }, [attempts]);

  async function handleLaunch(options) {
    if (!selectedMock) return;
    const session = await startExamSession(selectedMock, options);
    setSelectedMock(null);
    navigate(`/exam/${session.id}`);
  }

  return (
    <div className="space-y-7 animate-rp-in">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-8 sm:px-9 sm:py-10 text-white shadow-soft">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200 mb-3">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              RankPulse v2.0 • Welcome back, {profileName}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              300 Bilingual Exam Questions.{' '}
              <span className="text-indigo-300">Live 1v1 Duels. Zero Lag.</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Train with TCS iON-style timed mocks, on-screen Scientific Calculator, PDF-to-Mock
              conversion, and real-time head-to-head friend challenges.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedMock(BUILT_IN_MOCKS[0])}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-900/40 transition-all"
              >
                <Play className="h-4 w-4 fill-current" />
                Start NTPC Full Mock
              </button>
              <Link
                to="/duel"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition-colors"
              >
                <Swords className="h-4 w-4" />
                1v1 Live Duel
              </Link>
              <Link
                to="/converter"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3 text-sm font-semibold text-white transition-colors"
              >
                <FileUp className="h-4 w-4" />
                PDF to Mock
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:w-72 shrink-0">
            <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xs p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Offline Bank
              </div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums">
                {TOTAL_BUILT_IN_QUESTIONS} Qs
              </div>
              <div className="text-[10px] text-emerald-300 font-semibold">
                {BUILT_IN_MOCKS.length} Bilingual Packs
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xs p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Custom Saved
              </div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums">{customMocks.length}</div>
              <div className="text-[10px] text-indigo-200 font-semibold">Saved Locally</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xs p-4 col-span-2 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                  Study Streak
                </div>
                <div className="mt-0.5 text-2xl font-extrabold tabular-nums flex items-center gap-1.5">
                  <Flame className="h-5 w-5 text-amber-400" />
                  {streakDays} {streakDays === 1 ? 'Day' : 'Days'}
                </div>
              </div>
              <div className="flex gap-1.5">
                {heatmapDays.map((d) => (
                  <div
                    key={d.key}
                    title={`${d.key}: ${d.count} actions`}
                    className={`h-6 w-3 rounded-sm ${
                      d.count >= 3
                        ? 'bg-emerald-400'
                        : d.count > 0
                          ? 'bg-indigo-400'
                          : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Exam Resume Banner */}
      {activeSession && (
        <section className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/35 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shrink-0">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Unfinished Exam Found
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {activeSession.mockTitle} ({activeSession.questions?.length || 0} questions)
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={discardActiveSession}
              className="rounded-xl border border-amber-300 dark:border-amber-700 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-200"
            >
              Discard
            </button>
            <Link
              to={`/exam/${activeSession.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-bold text-white"
            >
              Resume Test <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}

      {/* KPI Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Mocks Completed
            </span>
            <CheckCircle2 className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold tabular-nums">{stats.totalTests}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Avg Accuracy
            </span>
            <Target className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold tabular-nums">
            {stats.totalTests > 0 ? `${stats.avgAccuracy}%` : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Open Mistakes
            </span>
            <BookX className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold tabular-nums">{stats.unresolvedMistakes}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Time Traps (&gt;60s)
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold tabular-nums">{stats.totalTimeTraps}</div>
        </div>
      </section>

      {/* Streak Heatmap + Topic Mastery Radar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                7-Day Readiness Heatmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Daily tests, formula cards &amp; mistake drills tracked locally.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 px-2.5 py-1 text-xs font-extrabold text-amber-700 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5" /> {streakDays}d
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 pt-2">
            {heatmapDays.map((d) => {
              const tone =
                d.count >= 5
                  ? 'bg-emerald-600 text-white'
                  : d.count >= 3
                    ? 'bg-emerald-500 text-white'
                    : d.count >= 1
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400';
              return (
                <div key={d.key} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-full aspect-square rounded-xl flex items-center justify-center text-xs font-extrabold tabular-nums transition-all ${tone} ${
                      d.isToday ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900' : ''
                    }`}
                    title={`${d.key}: ${d.tests} mock(s), ${d.count} points`}
                  >
                    {d.count > 0 ? d.count : '·'}
                  </div>
                  <span className={`text-[10px] font-bold ${d.isToday ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 pt-1">
            <span>Less active</span>
            <div className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-100 dark:bg-slate-800" />
              <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" />
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
            </div>
            <span>Exam ready</span>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Subject Mastery Radar
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Combined accuracy across every mock test you complete.
            </p>
          </div>
          <MasteryRadarChart masteryData={masteryData} />
        </div>
      </section>

      {/* 6 Built-in Offline Question Packs */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              6 Offline Bilingual Packs ({TOTAL_BUILT_IN_QUESTIONS} Verified Qs)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Switch English ↔ हिंदी anytime inside any test — zero waiting.
            </p>
          </div>
          <Link
            to="/mocks"
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {BUILT_IN_MOCKS.map((mock) => (
            <div
              key={mock.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card hover:shadow-soft hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  {mock.examTag}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  EN / हिंदी
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {localizeText(mock.titleEn, mock.titleHi, language)}
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                {localizeText(mock.descriptionEn, mock.descriptionHi, language)}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  {mock.questions.length} Qs • {mock.defaultDurationMin} min
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMock(mock)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 px-3.5 py-2 text-xs font-bold text-white transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Toolkit & Recent Attempts */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Study Toolkit</h2>
          <Link
            to="/duel"
            className="flex items-center gap-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-slate-900 p-4 hover:border-emerald-400 transition-all shadow-card"
          >
            <div className="h-11 w-11 rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Swords className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-slate-900 dark:text-white">1v1 Live Duel</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Challenge friends head-to-head with a room code
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-emerald-500" />
          </Link>
          <Link
            to="/converter"
            className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-indigo-300 transition-all shadow-card"
          >
            <div className="h-11 w-11 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <FileUp className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                PDF / Notes to Mock
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Upload PDFs or paste notes to build a timed exam
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            to="/formulas"
            className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-emerald-300 transition-all shadow-card"
          >
            <div className="h-11 w-11 rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Calculator className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Formula Vault (Free)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Shortcuts, Mensuration, Calendar &amp; 36 States/RTO codes
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          {!isPro && (
            <button
              type="button"
              onClick={() =>
                openUpgradeModal('Unlock Weakness Drills, 100-question papers, and 1-on-1 Doubt Tutor.')
              }
              className="w-full text-left flex items-center gap-4 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-gradient-to-r from-amber-50 to-indigo-50 dark:from-amber-950/30 dark:to-indigo-950/40 p-4 hover:shadow-soft transition-all"
            >
              <div className="h-11 w-11 rounded-xl bg-amber-400/25 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                <Crown className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Unlock RankPulse Pro
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  Unlimited resets, targeted drills &amp; personal tutor
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-indigo-500" />
            </button>
          )}
        </div>

        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Recent Attempts
            </h2>
            {attempts.length > 0 && (
              <Link to="/history" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                Full history
              </Link>
            )}
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
            {attempts.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <Target className="h-8 w-8 text-slate-300 mx-auto" />
                <h3 className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-100">
                  No completed mocks yet
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                  Start any of the 6 bilingual packs above to build your mastery radar and streak.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {attempts.slice(0, 5).map((att) => (
                  <Link
                    key={att.id}
                    to={`/results/${att.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {att.mockTitle}
                        </span>
                        <span className="shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                          {att.examTag}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {new Date(att.completedAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}{' '}
                        • {formatDurationCompact(att.result?.elapsedSeconds)} •{' '}
                        {Math.round(att.result?.accuracyPercent || 0)}% accuracy
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-extrabold tabular-nums text-indigo-600 dark:text-indigo-400">
                        {att.result?.score} / {att.result?.maxScore}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-400">View report →</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <LaunchMockModal
        mock={selectedMock}
        onClose={() => setSelectedMock(null)}
        onLaunch={handleLaunch}
      />
    </div>
  );
}
