import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, MessageSquare, Loader2, Crown, Languages } from 'lucide-react';
import { sendDoubtMessage } from '../lib/apiClient';
import { useApp } from '../context/AppContext';

const QUICK_PROMPTS = [
  'Explain this like I am a beginner',
  'Why is my selected option wrong?',
  'Give a mental math trick to save 30s',
  'Give one similar practice question',
];

export default function DoubtTutorDrawer({ open, question, userIndex = null, onClose }) {
  const { isPro, proCode, language: globalLang, openUpgradeModal } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState(globalLang || 'en');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (open && question) {
      setMessages([]);
      setInput('');
      setErrorMsg('');
      setLanguage(globalLang || 'en');
    }
  }, [open, question?.id, globalLang]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!open || !question) return null;

  async function handleSend(textOverride) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    if (!isPro) {
      openUpgradeModal(
        'The 1-on-1 Doubt Tutor is exclusive to RankPulse Pro. Enter a Pro Access Code to ask unlimited questions.'
      );
      return;
    }

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await sendDoubtMessage({
        questionContext: {
          question: question.question,
          options: question.options,
          correctIndex: question.correctIndex,
          userIndex,
          shortcut: question.shortcut,
          explanation: question.explanation,
        },
        messages: nextMessages,
        language,
        proCode,
      });
      setMessages([...nextMessages, { role: 'assistant', content: res.reply }]);
    } catch (err) {
      if (err?.code === 'PRO_REQUIRED') {
        openUpgradeModal(err.message);
      } else {
        setErrorMsg(err?.message || 'Tutor could not respond right now.');
      }
    } finally {
      setLoading(false);
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[79] flex justify-end bg-slate-950/50 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl animate-rp-in">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-extrabold text-sm">
                1-on-1 Doubt Tutor
                <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-300/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                  <Crown className="h-2.5 w-2.5" /> PRO
                </span>
              </div>
              <p className="text-[11px] text-indigo-100">Focused on this exact question</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 hover:bg-white/25 px-2.5 py-1.5 text-[11px] font-bold transition-colors"
              title="Toggle reply language"
            >
              <Languages className="h-3.5 w-3.5" />
              {language === 'en' ? 'EN' : 'हिन्दी'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 hover:bg-white/15 transition-colors"
              aria-label="Close tutor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Active question context card */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 px-5 py-3">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 line-clamp-3">
            {question.question}
          </p>
          <p className="mt-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            Correct: {String.fromCharCode(65 + Number(question.correctIndex))}) {question.options?.[question.correctIndex]}
          </p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
          {messages.length === 0 && (
            <div className="space-y-4">
              <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 p-4 text-xs leading-relaxed text-indigo-900 dark:text-indigo-200">
                Ask any doubt about the formula, step transition, option elimination, or shortcut trick used here.
              </div>
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Suggested questions
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handleSend(p)}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-md'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-500 dark:text-slate-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-500" />
                Writing explanation…
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="border-t border-slate-200 dark:border-slate-800 p-4 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a follow-up doubt…"
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors shrink-0"
            aria-label="Send doubt"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
