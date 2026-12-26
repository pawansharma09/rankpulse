import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookX,
  Play,
  Search,
  Zap,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Bookmark,
  AlertTriangle,
  Crown,
  Loader2,
  Lock,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateWeaknessDrill } from '../lib/apiClient';
import ShortcutModal from '../components/ShortcutModal';
import DoubtTutorDrawer from '../components/DoubtTutorDrawer';
import LaunchMockModal from '../components/LaunchMockModal';

export default function MistakeNotebook() {
  const navigate = useNavigate();
  const {
    mistakes,
    updateMistake,
    removeMistake,
    startExamSession,
    saveCustomMock,
    isPro,
    proCode,
    language,
    openUpgradeModal,
    showToast,
  } = useApp();

  const [tab, setTab] = useState('unresolved'); // 'all' | 'unresolved' | 'bookmarked' | 'traps' | 'mastered'
  const [sectionFilter, setSectionFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [shortcutTarget, setShortcutTarget] = useState(null);
  const [tutorTarget, setTutorTarget] = useState(null);
  const [launchQuizMock, setLaunchQuizMock] = useState(null);
  const [drillLoading, setDrillLoading] = useState(false);

  const sections = useMemo(() => {
    const s = new Set();
    for (const m of mistakes) {
      if (m.question?.section) s.add(m.question.section);
    }
    return ['all', ...Array.from(s)];
  }, [mistakes]);

  const counts = useMemo(() => {
    return {
      all: mistakes.length,
      unresolved: mistakes.filter((m) => m.wrongCount > 0 && !m.mastered).length,
      bookmarked: mistakes.filter((m) => m.bookmarked).length,
      traps: mistakes.filter((m) => m.isTimeTrap).length,
      mastered: mistakes.filter((m) => m.mastered).length,
    };
  }, [mistakes]);

  const filtered = useMemo(() => {
    return mistakes.filter((m) => {
      if (tab === 'unresolved' && !(m.wrongCount > 0 && !m.mastered)) return false;
      if (tab === 'bookmarked' && !m.bookmarked) return false;
      if (tab === 'traps' && !m.isTimeTrap) return false;
      if (tab === 'mastered' && !m.mastered) return false;
      if (sectionFilter !== 'all' && m.question?.section !== sectionFilter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${m.question?.question || ''} ${m.question?.topic || ''} ${m.question?.section || ''} ${m.note || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mistakes, tab, sectionFilter, query]);

  function openReattemptQuiz() {
    const pool = filtered.length > 0 ? filtered : mistakes.filter((m) => !m.mastered);
    if (pool.length === 0) {
      showToast('No unresolved mistakes to quiz right now!', 'info');
      return;
    }
    setLaunchQuizMock({
      id: `mistake-quiz-${Date.now()}`,
      title: `Mistake Notebook Quiz (${pool.length} Qs)`,
      examTag: 'Mistake Quiz',
      defaultNegativeMark: 1 / 3,
      defaultDurationMin: Math.max(4, pool.length),
      questions: pool.map((m) => m.question),
    });
  }

  async function handleWeaknessDrill() {
    if (!isPro) {
      openUpgradeModal(
        'Turn your Mistake Notebook into a brand-new 15-question Weakness Drill with RankPulse Pro.'
      );
      return;
    }
    const candidates = mistakes.filter((m) => m.wrongCount > 0 || m.isTimeTrap).slice(0, 20);
    if (candidates.length === 0) {
      showToast('Add a few wrong or slow questions first by completing a mock test.', 'info');
      return;
    }

    setDrillLoading(true);
    try {
      const drill = await generateWeaknessDrill({
        weakQuestions: candidates.map((m) => ({
          section: m.question?.section,
          topic: m.question?.topic,
          question: m.question?.questionEn || m.question?.question,
          wrong: m.wrongCount > 0,
          timeSec: m.lastTimeSec || 0,
        })),
        examTarget: 'RRB NTPC & SSC',
        questionCount: 15,
        bilingual: language === 'hi',
        language,
        proCode,
      });

      const saved = await saveCustomMock({
        title: drill.title || 'Targeted Weakness Speed Drill',
        subtitle: drill.weaknessSummary,
        examTag: 'Weakness Drill',
        difficulty: 'Adaptive',
        description: drill.weaknessSummary,
        defaultDurationMin: drill.questions.length,
        defaultNegativeMark: 1 / 3,
        sections: Array.from(new Set(drill.questions.map((q) => q.section || 'Mixed'))),
        questions: drill.questions,
      });

      const session = await startExamSession(saved, {
        negativeMark: 1 / 3,
        durationMin: saved.defaultDurationMin,
      });
      navigate(`/exam/${session.id}`);
    } catch (err) {
      if (err?.code === 'PRO_REQUIRED') {
        openUpgradeModal(err.message);
      } else {
        showToast(err?.message || 'Unable to create Weakness Drill right now.', 'error');
      }
    } finally {
      setDrillLoading(false);
    }
  }

  async function handleLaunchQuiz(options) {
    if (!launchQuizMock) return;
    const session = await startExamSession(launchQuizMock, {
      ...options,
      isMistakeReattempt: true,
    });
    setLaunchQuizMock(null);
    navigate(`/exam/${session.id}`);
  }

  return (
    <div className="space-y-6 animate-rp-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Mistake Notebook
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Every wrong and bookmarked question is saved here automatically. Re-attempt to mark them
            mastered.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={mistakes.length === 0}
            onClick={openReattemptQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
          >
            <Play className="h-4 w-4 fill-current" />
            Re-attempt Mistakes as Timed Quiz
          </button>
          <button
            type="button"
            disabled={drillLoading}
            onClick={handleWeaknessDrill}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 disabled:opacity-60 px-4 py-2.5 text-sm font-bold text-white transition-colors"
          >
            {drillLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPro ? (
              <Sparkles className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4 text-amber-300 dark:text-slate-900" />
            )}
            Weakness Drill
          </button>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'unresolved', label: `Unresolved (${counts.unresolved})` },
            { id: 'all', label: `All Saved (${counts.all})` },
            { id: 'bookmarked', label: `Bookmarked (${counts.bookmarked})` },
            { id: 'traps', label: `Time Traps (${counts.traps})` },
            { id: 'mastered', label: `Mastered (${counts.mastered})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {sections.length > 2 && (
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {sections.map((sec) => (
                <option key={sec} value={sec}>
                  {sec === 'all' ? 'All Subjects' : sec}
                </option>
              ))}
            </select>
          )}
          <div className="relative flex-1 sm:w-56">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mistakes…"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-xs sm:text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-12 text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
            <BookX className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-800 dark:text-slate-100">
            {mistakes.length === 0 ? 'Your Mistake Notebook is spotless' : 'No cards in this filter'}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {mistakes.length === 0
              ? 'Take any mock test or bookmark tricky questions during practice. They will automatically collect here for rapid revision.'
              : 'Switch tabs or clear your search to see other saved questions.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const q = item.question;
            if (!q) return null;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      {q.section}
                    </span>
                    {item.wrongCount > 0 && (
                      <span className="rounded-full bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                        Wrong {item.wrongCount}×
                      </span>
                    )}
                    {item.isTimeTrap && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-900/50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        <AlertTriangle className="h-3 w-3" /> {item.lastTimeSec}s Trap
                      </span>
                    )}
                    {item.bookmarked && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                        <Bookmark className="h-3 w-3 fill-current" /> Saved
                      </span>
                    )}
                    {item.mastered && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Mastered
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateMistake(item.id, { mastered: !item.mastered })}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        item.mastered
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.mastered ? 'Mastered' : 'Mark Mastered'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeMistake(item.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      title="Delete from notebook"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isRight = idx === Number(q.correctIndex);
                    const wasWrong = idx === item.lastWrongIndex && !isRight;
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border px-3 py-2 text-xs sm:text-sm ${
                          isRight
                            ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : wasWrong
                              ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300 line-through'
                              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-bold mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                        {opt}
                      </div>
                    );
                  })}
                </div>

                {/* Personal Revision Note */}
                <div className="flex items-start gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 px-3 py-2">
                  <StickyNote className="h-4 w-4 text-slate-400 mt-1.5 shrink-0" />
                  <input
                    type="text"
                    value={item.note || ''}
                    onChange={(e) => updateMistake(item.id, { note: e.target.value })}
                    placeholder="Add a personal takeaway (e.g., 'Always check units first!')"
                    className="w-full bg-transparent py-1 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-slate-400">
                    From: {item.sourceMockTitle || 'Practice Mock'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setShortcutTarget({ question: q, userIndex: item.lastWrongIndex })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      Explain Shortcut
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isPro) {
                          openUpgradeModal(
                            'Ask unlimited follow-up doubts on any saved mistake with the Pro 1-on-1 Doubt Tutor.'
                          );
                          return;
                        }
                        setTutorTarget({ question: q, userIndex: item.lastWrongIndex });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Ask Tutor
                      {!isPro && <Crown className="h-3 w-3 text-amber-300" />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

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
        mock={launchQuizMock}
        isMistakeReattempt
        onClose={() => setLaunchQuizMock(null)}
        onLaunch={handleLaunchQuiz}
      />
    </div>
  );
}
