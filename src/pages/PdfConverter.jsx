import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Sparkles,
  Loader2,
  Lock,
  Languages,
  Play,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Target,
  Zap,
  Crown,
} from 'lucide-react';
import { extractTextFromStudyFile } from '../lib/pdfParser';
import { generateMockQuestions, generateWeaknessDrill } from '../lib/apiClient';
import { NEGATIVE_MARK_OPTIONS } from '../lib/scoring';
import { useApp } from '../context/AppContext';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';

const FREE_COUNTS = [5, 10, 15];
const PRO_COUNTS = [20, 30, 50, 75, 100];

const TOPIC_SUGGESTIONS = [
  'Train & Platform Problems',
  'Profit, Loss & Discount',
  'Indian Polity Amendments & Articles',
  '2D & 3D Mensuration',
  'Syllogism & Blood Relations',
  'Indian Railways Zones & Static GK',
];

export default function PdfConverter() {
  const navigate = useNavigate();
  const {
    isPro,
    proCode,
    language,
    freeRemaining,
    dailyLimit,
    resetCountdown,
    consumeFreeCredit,
    saveCustomMock,
    startExamSession,
    openUpgradeModal,
    mistakes,
    attempts,
    showToast,
  } = useApp();

  const fileInputRef = useRef(null);
  const [mode, setMode] = useState('pdf'); // 'pdf' | 'paste' | 'topic'
  const [dragActive, setDragActive] = useState(false);

  const [parsedFile, setParsedFile] = useState(null);
  const [parsingPdf, setParsingPdf] = useState(false);
  const [pastedNotes, setPastedNotes] = useState('');
  const [topic, setTopic] = useState('');

  const [title, setTitle] = useState('');
  const [examTarget, setExamTarget] = useState('RRB NTPC');
  const [difficulty, setDifficulty] = useState('Moderate');
  const [questionCount, setQuestionCount] = useState(10);
  const [negativeMark, setNegativeMark] = useState(1 / 3);
  const [bilingual, setBilingual] = useState(false);

  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState({ label: '', percent: 0 });
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedMock, setGeneratedMock] = useState(null);
  const [drillLoading, setDrillLoading] = useState(false);

  async function processFile(file) {
    if (!file) return;
    setErrorMsg('');
    setParsingPdf(true);
    try {
      const info = await extractTextFromStudyFile(file);
      setParsedFile(info);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.(pdf|txt|md)$/i, '').replace(/[_-]+/g, ' ').slice(0, 60));
      }
      if (info.isScanned) {
        setErrorMsg(
          'This PDF looks like scanned page images without selectable text. Please paste the text directly in the "Paste Notes" tab or try a text-based PDF.'
        );
      } else {
        showToast(`Extracted ${info.charCount.toLocaleString()} characters from ${info.pageCount} page(s).`, 'success');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Could not read that file. Try another PDF or TXT document.');
    } finally {
      setParsingPdf(false);
    }
  }

  function handleSelectCount(cnt) {
    if (cnt > 15 && !isPro) {
      openUpgradeModal(
        `Full papers with ${cnt} questions are unlocked with RankPulse Pro. Free tier supports up to 15 questions per mock.`
      );
      return;
    }
    setQuestionCount(cnt);
  }

  async function handleGenerate(e) {
    e.preventDefault();
    setErrorMsg('');

    if (!isPro && freeRemaining <= 0) {
      openUpgradeModal(
        `You have reached your ${dailyLimit} free smart generations for today. Reset in ${resetCountdown}, or unlock Pro for unlimited resets.`
      );
      return;
    }

    const activeSourceText = mode === 'pdf' ? parsedFile?.text || '' : pastedNotes.trim();
    if ((mode === 'pdf' || mode === 'paste') && activeSourceText.length < 30) {
      setErrorMsg(
        mode === 'pdf'
          ? 'Please upload a readable PDF or TXT file first.'
          : 'Please paste at least a short paragraph of notes or previous-year questions.'
      );
      return;
    }
    if (mode === 'topic' && topic.trim().length < 3) {
      setErrorMsg('Please enter a topic to generate your mock test.');
      return;
    }

    setGenerating(true);
    setGeneratedMock(null);
    setProgress({ label: 'Preparing your study material…', percent: 10 });

    try {
      const result = await generateMockQuestions({
        sourceType: mode === 'topic' ? 'topic' : 'notes',
        sourceText: activeSourceText,
        topic: topic.trim(),
        title: title.trim(),
        examTarget,
        difficulty,
        questionCount,
        bilingual: Boolean((isPro && bilingual) || language === 'hi'),
        language,
        proCode: isPro ? proCode : '',
        onProgress: setProgress,
      });

      const sections = Array.from(new Set(result.questions.map((q) => q.section || examTarget)));
      const saved = await saveCustomMock({
        title: title.trim() || result.title || 'Custom Practice Mock',
        subtitle: `Built from ${mode === 'pdf' ? parsedFile?.fileName : mode === 'topic' ? topic : 'your pasted notes'}`,
        examTag: examTarget,
        difficulty,
        description: `${result.questions.length} ${difficulty.toLowerCase()} CBT questions with 10-second shortcuts & explanations.`,
        defaultDurationMin: Math.max(5, Math.round(result.questions.length * 1)),
        defaultNegativeMark: negativeMark,
        sections,
        questions: result.questions,
      });

      if (!isPro) {
        consumeFreeCredit();
      }
      trackEvent(ANALYTICS_EVENTS.PDF_CONVERTED, {
        mode,
        examTarget,
        count: saved.questions.length,
        lang: language,
      });
      setGeneratedMock(saved);
      showToast(`Mock ready! ${saved.questions.length} questions saved to your library.`, 'success', 4000);
    } catch (err) {
      if (err?.code === 'DAILY_LIMIT') {
        openUpgradeModal(err.message);
      } else {
        setErrorMsg(err?.message || 'Could not generate your mock right now. Please try again.');
      }
    } finally {
      setGenerating(false);
    }
  }

  async function handleStartWeaknessDrill() {
    if (!isPro) {
      openUpgradeModal(
        'The Weakness Drill Generator analyzes your wrong and slow (>60s) questions to craft a custom 15-question speed drill. Unlock RankPulse Pro to use it.'
      );
      return;
    }

    const candidates = [];
    for (const m of mistakes) {
      if (m.wrongCount > 0 || m.isTimeTrap) {
        candidates.push({
          section: m.question?.section,
          topic: m.question?.topic,
          question: m.question?.question,
          wrong: m.wrongCount > 0,
          timeSec: m.lastTimeSec || 0,
        });
      }
    }
    if (candidates.length === 0 && attempts.length > 0) {
      for (const qa of attempts[0].result?.questionAnalysis || []) {
        if (qa.outcome === 'wrong' || qa.isTimeTrap) {
          const q = attempts[0].questions[qa.index];
          if (q) {
            candidates.push({
              section: q.section,
              topic: q.topic,
              question: q.question,
              wrong: qa.outcome === 'wrong',
              timeSec: qa.timeSec,
            });
          }
        }
      }
    }

    if (candidates.length === 0) {
      showToast('Take a mock test first so we can spot your wrong or slow questions!', 'info');
      return;
    }

    setDrillLoading(true);
    setErrorMsg('');
    try {
      const drill = await generateWeaknessDrill({
        weakQuestions: candidates.slice(0, 20),
        examTarget,
        questionCount: 15,
        bilingual: Boolean(bilingual || language === 'hi'),
        language,
        proCode,
      });

      const saved = await saveCustomMock({
        title: drill.title || 'Targeted Weakness Speed Drill',
        subtitle: drill.weaknessSummary,
        examTag: `${examTarget} Drill`,
        difficulty: 'Adaptive',
        description: drill.weaknessSummary,
        defaultDurationMin: drill.questions.length,
        defaultNegativeMark: negativeMark,
        sections: Array.from(new Set(drill.questions.map((q) => q.section || 'Weakness Drill'))),
        questions: drill.questions,
      });

      showToast('Targeted 15-question Weakness Drill ready!', 'success');
      const session = await startExamSession(saved, {
        negativeMark,
        durationMin: saved.defaultDurationMin,
        languageMode: bilingual ? 'both' : 'en',
      });
      navigate(`/exam/${session.id}`);
    } catch (err) {
      if (err?.code === 'PRO_REQUIRED') {
        openUpgradeModal(err.message);
      } else {
        setErrorMsg(err?.message || 'Could not create your weakness drill just now.');
      }
    } finally {
      setDrillLoading(false);
    }
  }

  return (
    <div className="space-y-7 animate-rp-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            PDF &amp; Notes to CBT Converter
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Turn any textbook PDF, study notes, or exam topic into a playable timed mock test.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold shrink-0">
          {isPro ? (
            <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5" /> Pro Active • Unlimited Resets
            </span>
          ) : (
            <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5 tabular-nums">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              {freeRemaining}/{dailyLimit} free left • resets {resetCountdown}
            </span>
          )}
        </div>
      </div>

      <form onSubmit={handleGenerate} className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Source Panel */}
        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-5">
            {/* Tabs */}
            <div className="grid grid-cols-3 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              {[
                { id: 'pdf', label: 'Upload PDF / TXT' },
                { id: 'paste', label: 'Paste Notes' },
                { id: 'topic', label: 'By Topic' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setMode(t.id);
                    setErrorMsg('');
                  }}
                  className={`rounded-lg py-2 text-xs sm:text-sm font-bold transition-all ${
                    mode === t.id
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {mode === 'pdf' && (
              <div className="space-y-4">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    const file = e.dataTransfer?.files?.[0];
                    processFile(file);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
                    dragActive
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40'
                      : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt,.md,application/pdf,text/plain"
                    className="hidden"
                    onChange={(e) => {
                      processFile(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  {parsingPdf ? (
                    <div className="flex flex-col items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <Loader2 className="h-8 w-8 animate-spin" />
                      <div className="text-sm font-bold">Reading document on your device…</div>
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="h-10 w-10 text-indigo-500 mx-auto" />
                      <div className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
                        Drop a PDF or TXT study file here
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Parsed privately right inside your browser (up to 20 MB, 40 pages).
                      </p>
                      <span className="mt-4 inline-flex rounded-xl bg-slate-900 dark:bg-indigo-600 px-4 py-2 text-xs font-bold text-white">
                        Browse Files
                      </span>
                    </>
                  )}
                </div>

                {parsedFile && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="h-5 w-5 text-indigo-500 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {parsedFile.fileName}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {parsedFile.pageCount} page(s) •{' '}
                            {parsedFile.charCount.toLocaleString()} characters ready
                            {parsedFile.truncated ? ' (trimmed to key excerpt)' : ''}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setParsedFile(null)}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        title="Remove file"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {!parsedFile.isScanned && (
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 text-[11px] text-slate-600 dark:text-slate-300 line-clamp-4 font-mono">
                        {parsedFile.text.slice(0, 420)}…
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {mode === 'paste' && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Paste Study Notes, Chapters, or PYQs
                </label>
                <textarea
                  value={pastedNotes}
                  onChange={(e) => setPastedNotes(e.target.value)}
                  rows={10}
                  maxLength={18000}
                  placeholder="Paste notes on Indian Polity, Physics formulas, History timelines, or sample questions here..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <div className="flex justify-between text-[11px] text-slate-400 tabular-nums">
                  <span>Tip: Clear paragraphs produce sharper questions.</span>
                  <span>{pastedNotes.length.toLocaleString()} / 18,000 chars</span>
                </div>
              </div>
            )}

            {mode === 'topic' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Enter Exam Topic or Chapter
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Boats & Streams, Constitutional Amendments, Number Series"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Quick Topic Picks
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_SUGGESTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setTopic(item);
                          if (!title.trim()) setTitle(`${item} Sprint`);
                        }}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="rounded-2xl border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 px-4 py-3.5 flex items-start gap-2.5 text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {generatedMock && (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-950/35 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-rp-in">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
                    {generatedMock.title}
                  </div>
                  <div className="text-xs text-emerald-800/80 dark:text-emerald-300/90 mt-0.5">
                    {generatedMock.questions.length} questions ready &amp; saved offline in your Mock
                    Library.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const session = await startExamSession(generatedMock, {
                    negativeMark,
                    durationMin: generatedMock.defaultDurationMin,
                    languageMode: isPro && bilingual ? 'both' : 'en',
                  });
                  navigate(`/exam/${session.id}`);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm shrink-0 transition-colors"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Mock Now
              </button>
            </div>
          )}
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Paper Settings
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                Mock Title (optional)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Auto-named from your notes"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  Target Exam
                </label>
                <select
                  value={examTarget}
                  onChange={(e) => setExamTarget(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                >
                  <option>RRB NTPC</option>
                  <option>RRB JE</option>
                  <option>SSC CGL / CHSL</option>
                  <option>Banking IBPS / SBI</option>
                  <option>General Competitive</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                >
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Challenging</option>
                </select>
              </div>
            </div>

            {/* Question Count Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Question Count
                </label>
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                  {questionCount} Questions
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {FREE_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => handleSelectCount(cnt)}
                    className={`rounded-xl border py-2 text-xs font-bold tabular-nums transition-colors ${
                      questionCount === cnt
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
                {PRO_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => handleSelectCount(cnt)}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl border py-2 text-xs font-bold tabular-nums transition-colors ${
                      questionCount === cnt
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : isPro
                          ? 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                          : 'border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {cnt}
                    {!isPro && <Lock className="h-2.5 w-2.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Negative marking */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                Negative Marking
              </label>
              <div className="grid grid-cols-3 gap-2">
                {NEGATIVE_MARK_OPTIONS.map((opt) => (
                  <button
                    key={opt.shortLabel}
                    type="button"
                    onClick={() => setNegativeMark(opt.value)}
                    className={`rounded-xl border py-2 text-xs font-bold transition-colors ${
                      Math.abs(negativeMark - opt.value) < 0.001
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Bilingual Toggle */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 px-3.5 py-3">
              <div className="flex items-center gap-2.5">
                <Languages className="h-4 w-4 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Bilingual (EN + हिन्दी)
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Generate dual-language questions
                  </div>
                </div>
              </div>
              {isPro ? (
                <button
                  type="button"
                  onClick={() => setBilingual((b) => !b)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                    bilingual
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {bilingual ? 'ON' : 'OFF'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openUpgradeModal('Bilingual English + Hindi mock generation is a RankPulse Pro feature.')
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-100 dark:bg-amber-900/40 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300"
                >
                  <Lock className="h-3 w-3" /> Pro
                </button>
              )}
            </div>

            {generating && (
              <div className="space-y-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {progress.label || 'Creating mock test…'}
                  </span>
                  <span className="tabular-nums">{progress.percent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-200/70 dark:bg-indigo-900">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${Math.max(12, progress.percent)}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={generating || parsingPdf}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 px-5 py-3 text-sm font-extrabold text-white shadow-sm shadow-indigo-600/20 transition-all"
            >
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {generating ? 'Building CBT Test…' : `Generate ${questionCount}-Question Mock`}
            </button>
          </div>
        </div>
      </form>

      {/* Weakness Drill Generator Card (Pro) */}
      <section className="rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-gradient-to-r from-indigo-50 via-white to-amber-50/70 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="h-12 w-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Target className="h-6 w-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Crown className="h-3.5 w-3.5 text-amber-500" />
              Pro Speed Booster
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              Targeted Weakness Drill Generator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Automatically studies your wrong answers and Time Traps (&gt;60s) to build a fresh
              15-question speed drill aimed straight at your weakest topics.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={drillLoading}
          onClick={handleStartWeaknessDrill}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 disabled:opacity-60 px-5 py-3 text-sm font-bold text-white shrink-0 transition-colors"
        >
          {drillLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isPro ? (
            <Sparkles className="h-4 w-4" />
          ) : (
            <Lock className="h-4 w-4 text-amber-300" />
          )}
          {drillLoading ? 'Analyzing Weak Spots…' : 'Launch Weakness Drill'}
        </button>
      </section>
    </div>
  );
}
