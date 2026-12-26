import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCheck2,
  FileUp,
  BookX,
  Calculator,
  History,
  Crown,
  Sun,
  Moon,
  Menu,
  X,
  Infinity as InfinityIcon,
  Zap,
  Swords,
  Languages,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';
import { t } from '../lib/i18n';

export default function AppLayout({ children }) {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    isPro,
    freeRemaining,
    dailyLimit,
    resetCountdown,
    mistakes,
    activeSession,
    liveStats,
    openUpgradeModal,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unresolvedMistakes = mistakes.filter((m) => m.wrongCount > 0 && !m.mastered).length;
  const showLiveBadge = liveStats?.enabled === true && (liveStats?.activeUsers || 0) >= 3;

  const navItems = [
    { to: '/', label: t(language, 'dashboard'), icon: LayoutDashboard, end: true },
    { to: '/mocks', label: t(language, 'mockLibrary'), icon: FileCheck2 },
    { to: '/duel', label: t(language, 'liveDuel'), icon: Swords, pill: 'LIVE' },
    { to: '/converter', label: t(language, 'pdfToMock'), icon: FileUp },
    {
      to: '/mistakes',
      label: t(language, 'mistakeNotebook'),
      icon: BookX,
      badge: unresolvedMistakes > 0 ? unresolvedMistakes : null,
    },
    { to: '/formulas', label: t(language, 'formulaVault'), icon: Calculator },
    { to: '/history', label: t(language, 'attemptHistory'), icon: History },
    { to: '/pro', label: t(language, 'proAccess'), icon: Crown, highlight: !isPro },
  ];

  const renderSidebarContent = (onNavigate) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <Link to="/" onClick={onNavigate}>
          <BrandLogo subtitle="Exam Simulator" />
        </Link>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {activeSession && (
        <div className="mx-3 mb-3 rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-800/60 dark:bg-amber-950/40 p-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Test in Progress
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
            {activeSession.mockTitle}
          </div>
          <Link
            to={`/exam/${activeSession.id}`}
            onClick={onNavigate}
            className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-amber-600 hover:bg-amber-700 px-3 py-1.5 text-xs font-bold text-white transition-colors"
          >
            Resume Exam
          </Link>
        </div>
      )}

      <nav className="flex-1 space-y-1 px-3 py-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                    : item.highlight
                      ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-950/70'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.pill && (
                <span className="inline-flex items-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide">
                  {item.pill}
                </span>
              )}
              {item.badge !== null && item.badge !== undefined && (
                <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white tabular-nums">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Plan / Quota card */}
      <div className="p-3 mt-auto">
        {isPro ? (
          <Link
            to="/pro"
            onClick={onNavigate}
            className="block rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-slate-900 p-3.5 transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
              <InfinityIcon className="h-4 w-4" />
              {t(language, 'unlimitedReset')}
            </div>
            <p className="mt-1 text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
              100-Q papers, weakness drills &amp; 1-on-1 doubt tutor unlocked.
            </p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                {t(language, 'freeDailyLimit')}
              </span>
              <span className="tabular-nums text-indigo-600 dark:text-indigo-400">
                {freeRemaining}/{dailyLimit}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className={`h-full rounded-full transition-all ${
                  freeRemaining <= 2 ? 'bg-rose-500' : 'bg-indigo-600'
                }`}
                style={{ width: `${Math.min(100, (freeRemaining / dailyLimit) * 100)}%` }}
              />
            </div>
            <div className="mt-1.5 text-[10px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {t(language, 'resetsIn')} {resetCountdown}
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate?.();
                openUpgradeModal('Unlock unlimited daily resets, full 100-question papers, weakness drills, and personal doubt tutoring.');
              }}
              className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3 py-2 text-xs font-bold text-white transition-colors"
            >
              <Crown className="h-3.5 w-3.5 text-amber-300" />
              {t(language, 'upgradeToPro')}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[260px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 z-30 print-hidden">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex print-hidden">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl z-10 animate-rp-in">
            {renderSidebarContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col lg:pl-[260px] min-w-0 print:pl-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md px-4 sm:px-6 lg:px-8 print-hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <BrandLogo size={28} />
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>RRB NTPC</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>RRB JE</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>SSC</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>Banking</span>
            </div>

            {showLiveBadge && (
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {liveStats.activeUsers} {t(language, 'studentsOnline')}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Global EN | हिंदी Toggle */}
            <div
              className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800 p-0.5 text-[11px] font-bold"
              role="group"
              aria-label="Switch language"
            >
              <Languages className="h-3.5 w-3.5 text-slate-400 ml-1.5 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-lg px-2 py-1 transition-colors ${
                  language === 'en'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`rounded-lg px-2 py-1 font-deva transition-colors ${
                  language === 'hi'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                हिंदी
              </button>
            </div>

            {isPro ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/50 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <InfinityIcon className="h-3.5 w-3.5" />
                {t(language, 'proActive')}
              </span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  openUpgradeModal('Enter your Pro Access Code for unlimited resets and premium tools.')
                }
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 transition-colors"
              >
                <Crown className="h-3.5 w-3.5 text-amber-500" />
                {t(language, 'unlockPro')}
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-slate-200/70 dark:border-slate-800/70 px-4 sm:px-6 lg:px-8 py-4 text-center sm:flex sm:items-center sm:justify-between text-xs text-slate-500 dark:text-slate-400 print-hidden">
          <span>RankPulse v2.0 — 300+ verified bilingual questions saved offline on your device.</span>
          <div className="mt-2 sm:mt-0 flex items-center justify-center gap-4">
            <Link to="/duel" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {t(language, 'liveDuel')}
            </Link>
            <Link to="/formulas" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {t(language, 'formulaVault')}
            </Link>
            <Link to="/pro" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {t(language, 'proAccess')}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
