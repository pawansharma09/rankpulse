import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Play,
  Trash2,
  FileUp,
  Clock,
  BookOpen,
  Sparkles,
  Languages,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getMockSections, BUILT_IN_MOCKS } from '../data/builtInMocks';
import { localizeText } from '../lib/i18n';
import { formatPenalty } from '../lib/scoring';
import LaunchMockModal from '../components/LaunchMockModal';

export default function MockLibrary() {
  const navigate = useNavigate();
  const { allMocks, customMocks, deleteCustomMock, startExamSession, language } = useApp();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedMock, setSelectedMock] = useState(null);

  const filteredMocks = useMemo(() => {
    return allMocks.filter((mock) => {
      if (filter === 'builtin' && !mock.isBuiltIn) return false;
      if (filter === 'custom' && mock.isBuiltIn) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${mock.title} ${mock.examTag} ${mock.description || ''} ${(mock.sections || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allMocks, filter, query]);

  async function handleLaunch(options) {
    if (!selectedMock) return;
    const session = await startExamSession(selectedMock, options);
    setSelectedMock(null);
    navigate(`/exam/${session.id}`);
  }

  return (
    <div className="space-y-6 animate-rp-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Mock Test Library
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Launch verified offline mocks or replay custom papers saved on your device.
          </p>
        </div>
        <Link
          to="/converter"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors shrink-0"
        >
          <FileUp className="h-4 w-4" />
          Create Custom Mock
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          {[
            { id: 'all', label: `All (${allMocks.length})` },
            { id: 'builtin', label: `Built-In (${BUILT_IN_MOCKS.length} Packs)` },
            { id: 'custom', label: `My Custom (${customMocks.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                filter === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mocks, exams, subjects…"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredMocks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 p-12 text-center">
          <Sparkles className="h-8 w-8 text-indigo-400 mx-auto" />
          <h3 className="mt-3 text-base font-bold text-slate-800 dark:text-slate-100">
            No matching mocks yet
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {filter === 'custom'
              ? 'Upload a PDF or paste study notes to generate and save your first custom mock.'
              : 'Try clearing your search term.'}
          </p>
          {filter === 'custom' && (
            <Link
              to="/converter"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-sm font-bold text-white"
            >
              <FileUp className="h-4 w-4" />
              Open PDF-to-Mock Converter
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredMocks.map((mock) => {
            const sections = getMockSections(mock);
            const hasHindi = Boolean(mock.questions?.some((q) => q.questionHi));
            return (
              <div
                key={mock.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card hover:shadow-soft hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      {mock.examTag || 'Practice'}
                    </span>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        mock.isBuiltIn
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                      }`}
                    >
                      {mock.isBuiltIn ? 'Offline Ready' : 'Saved Custom'}
                    </span>
                    {hasHindi && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        <Languages className="h-2.5 w-2.5" /> EN/HI
                      </span>
                    )}
                  </div>
                  {!mock.isBuiltIn && (
                    <button
                      type="button"
                      onClick={() => deleteCustomMock(mock.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 transition-colors"
                      title="Delete custom mock"
                      aria-label="Delete custom mock"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                  {localizeText(mock.titleEn || mock.title, mock.titleHi, language)}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                  {localizeText(
                    mock.descriptionEn || mock.description || mock.subtitle,
                    mock.descriptionHi,
                    language
                  ) || 'Custom practice paper saved locally on your device.'}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sections.slice(0, 4).map((sec) => (
                    <span
                      key={sec}
                      className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {sec}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                    {mock.questions.length} Qs
                  </span>
                  <span className="flex items-center gap-1 justify-center">
                    <Clock className="h-3.5 w-3.5 text-indigo-500" />
                    {mock.defaultDurationMin || mock.questions.length}m
                  </span>
                  <span className="text-right">
                    Pen: {formatPenalty(mock.defaultNegativeMark)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMock(mock)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 px-4 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Configure &amp; Start
                </button>
              </div>
            );
          })}
        </div>
      )}

      <LaunchMockModal
        mock={selectedMock}
        onClose={() => setSelectedMock(null)}
        onLaunch={handleLaunch}
      />
    </div>
  );
}
