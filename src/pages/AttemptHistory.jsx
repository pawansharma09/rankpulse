import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { History, Trash2, ArrowRight, Play, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDurationCompact, formatPenalty } from '../lib/scoring';

export default function AttemptHistory() {
  const { attempts, deleteAttempt } = useApp();

  const trend = useMemo(() => [...attempts].slice(0, 12).reverse(), [attempts]);

  return (
    <div className="space-y-6 animate-rp-in">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Attempt History
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Track your score trajectory across mocks and reopen any report or downloadable scorecard.
        </p>
      </div>

      {trend.length >= 2 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card space-y-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <TrendingUp className="h-4 w-4 text-indigo-500" />
            Recent Score % Trend
          </div>
          <div className="flex items-end gap-3 h-36 pt-2 px-1 overflow-x-auto">
            {trend.map((att, idx) => {
              const pct = Math.min(100, Math.max(4, Math.round(att.result?.scorePercent || 0)));
              return (
                <Link
                  key={att.id}
                  to={`/results/${att.id}`}
                  className="flex flex-col items-center gap-1.5 min-w-[44px] flex-1 group"
                  title={`${att.mockTitle}: ${pct}%`}
                >
                  <span className="text-[10px] font-bold tabular-nums text-slate-500 group-hover:text-indigo-600">
                    {pct}%
                  </span>
                  <div className="w-full max-w-[38px] h-24 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-indigo-400 group-hover:from-emerald-600 group-hover:to-emerald-400 transition-all"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">#{idx + 1}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {attempts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-12 text-center">
          <History className="h-8 w-8 text-slate-400 mx-auto" />
          <h2 className="mt-3 text-base font-bold text-slate-800 dark:text-slate-100">
            No completed mocks yet
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Finish a mock test to unlock detailed analytics and your progress trend chart.
          </p>
          <Link
            to="/mocks"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4 fill-current" />
            Browse Mock Library
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
                  <th className="px-5 py-3 font-bold">Mock Test</th>
                  <th className="px-4 py-3 font-bold text-center">Score</th>
                  <th className="px-4 py-3 font-bold text-center">Accuracy</th>
                  <th className="px-4 py-3 font-bold text-center">Time Traps</th>
                  <th className="px-4 py-3 font-bold text-center">Duration</th>
                  <th className="px-5 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                {attempts.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {att.mockTitle}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {att.examTag} • {formatPenalty(att.result?.negativeMark)} •{' '}
                        {new Date(att.completedAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-center font-extrabold text-indigo-600 dark:text-indigo-400">
                      {att.result?.score} / {att.result?.maxScore}
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold">
                      {Math.round(att.result?.accuracyPercent || 0)}%
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold text-amber-600 dark:text-amber-400">
                      {att.result?.timeTrapsCount || 0}
                    </td>
                    <td className="px-4 py-3.5 text-center text-slate-600 dark:text-slate-300">
                      {formatDurationCompact(att.result?.elapsedSeconds)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/results/${att.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300"
                        >
                          Report
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteAttempt(att.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          title="Delete attempt"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
