import React, { useMemo, useState } from 'react';
import {
  Search,
  Pin,
  Copy,
  Zap,
  ChevronDown,
  ChevronUp,
  MapPin,
  Calculator,
} from 'lucide-react';
import { FORMULA_CARDS, FORMULA_CATEGORIES, INDIAN_STATES_RTO } from '../data/formulaVault';
import { useApp } from '../context/AppContext';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';

export default function FormulaVault() {
  const { pinnedFormulas, togglePinnedFormula, recordStudyEvent, showToast } = useApp();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(() => new Set());
  const [rtoFilter, setRtoFilter] = useState('all'); // 'all' | 'State' | 'UT'

  function toggleCard(id) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        trackEvent(ANALYTICS_EVENTS.FORMULA_VIEWED, { cardId: id });
        recordStudyEvent(1);
      }
      return next;
    });
  }

  async function copyFormula(card) {
    const text = `${card.title}\n${card.formula}\nShortcut: ${card.shortcut}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Formula copied for revision!', 'success', 2000);
    } catch {
      showToast('Could not copy automatically on this browser.', 'info');
    }
  }

  const visibleCards = useMemo(() => {
    if (category === 'states-rto') return [];
    const q = query.trim().toLowerCase();
    const list = FORMULA_CARDS.filter((card) => {
      if (category !== 'all' && card.category !== category) return false;
      if (q) {
        const hay = `${card.title} ${card.formula} ${card.shortcut} ${card.example} ${(card.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      const aPin = pinnedFormulas.includes(a.id) ? 1 : 0;
      const bPin = pinnedFormulas.includes(b.id) ? 1 : 0;
      return bPin - aPin;
    });
  }, [category, query, pinnedFormulas]);

  const visibleStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIAN_STATES_RTO.filter((st) => {
      if (rtoFilter !== 'all' && st.type !== rtoFilter) return false;
      if (q) {
        const hay = `${st.name} ${st.capital} ${st.rto} ${st.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, rtoFilter]);

  const showStatesSection =
    category === 'states-rto' || (category === 'all' && (query.trim().length > 0 ? visibleStates.length > 0 : true));

  return (
    <div className="space-y-6 animate-rp-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 mb-2">
            <Calculator className="h-3.5 w-3.5" />
            100% Free &amp; Offline
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Quick Revision Formula Vault
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            High-yield formulas, mental math shortcuts, calendar tricks, and complete States,
            Capitals &amp; RTO codes.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formula, cylinder, MH, Assam…"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2">
        {FORMULA_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              category === cat.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Formula Cards Grid */}
      {category !== 'states-rto' && visibleCards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCards.map((card) => {
            const isPinned = pinnedFormulas.includes(card.id);
            const isOpen = expanded.has(card.id);
            return (
              <article
                key={card.id}
                className={`rounded-2xl border bg-white dark:bg-slate-900 p-5 shadow-card transition-all flex flex-col ${
                  isPinned
                    ? 'border-indigo-400 dark:border-indigo-600 ring-1 ring-indigo-500/15'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {card.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {(card.tags || []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyFormula(card)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 transition-colors"
                      title="Copy formula"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePinnedFormula(card.id)}
                      className={`rounded-lg p-1.5 transition-colors ${
                        isPinned
                          ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400'
                          : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      title={isPinned ? 'Unpin card' : 'Pin to top'}
                    >
                      <Pin className={`h-4 w-4 ${isPinned ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="mt-3.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-indigo-100 px-4 py-3 text-xs sm:text-sm font-bold leading-relaxed break-words">
                  {card.formula}
                </div>

                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className="mt-3 inline-flex items-center justify-between w-full text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-1"
                >
                  <span className="inline-flex items-center gap-1">
                    <Zap className="h-3.5 w-3.5 text-amber-500" />
                    {isOpen ? 'Hide Trick & Solved Example' : 'Show Trick & Solved Example'}
                  </span>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {isOpen && (
                  <div className="mt-3 space-y-2.5 animate-rp-in">
                    <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                      <strong className="text-amber-800 dark:text-amber-300">Trick: </strong>
                      {card.shortcut}
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/50 px-3.5 py-2.5 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      <strong className="text-emerald-800 dark:text-emerald-300">Example: </strong>
                      {card.example}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Indian States, Capitals & RTO Codes Table */}
      {showStatesSection && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Indian States, Capitals &amp; RTO Codes
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Complete reference for all 28 States &amp; 8 Union Territories ({visibleStates.length} shown)
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold self-start sm:self-auto">
              {[
                { id: 'all', label: 'All (36)' },
                { id: 'State', label: 'States (28)' },
                { id: 'UT', label: 'UTs (8)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRtoFilter(opt.id)}
                  className={`rounded-lg px-2.5 py-1 transition-colors ${
                    rtoFilter === opt.id
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="px-5 py-3 font-bold">State / Union Territory</th>
                  <th className="px-4 py-3 font-bold">Capital</th>
                  <th className="px-4 py-3 font-bold text-center">RTO Code</th>
                  <th className="px-5 py-3 font-bold text-right">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleStates.map((st) => (
                  <tr
                    key={st.name}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="px-5 py-3 font-semibold text-slate-900 dark:text-white">
                      {st.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{st.capital}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex rounded-lg bg-slate-900 dark:bg-indigo-950 px-2.5 py-1 text-xs font-extrabold tracking-wider text-white dark:text-indigo-200">
                        {st.rto}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          st.type === 'State'
                            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        }`}
                      >
                        {st.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {visibleCards.length === 0 && (!showStatesSection || visibleStates.length === 0) && (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
          No formulas or states matched &ldquo;{query}&rdquo;. Try a shorter search term.
        </div>
      )}
    </div>
  );
}
