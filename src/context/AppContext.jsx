import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BUILT_IN_MOCKS } from '../data/builtInMocks';
import { pingLiveStats, verifyProAccessCode } from '../lib/apiClient';
import { evaluateAttempt, getTimeUntilMidnightLabel } from '../lib/scoring';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';
import {
  computeStreakDays,
  dbDelete,
  dbGet,
  dbGetAll,
  dbPut,
  FREE_DAILY_REQUEST_LIMIT,
  getMistakeSignature,
  getOrCreateClientSessionId,
  incrementDailyUsage,
  incrementStudyActivity,
  loadDailyUsage,
  loadLanguage,
  loadPinnedFormulas,
  loadProCode,
  loadProfileName,
  loadStudyActivity,
  loadTheme,
  saveLanguage,
  savePinnedFormulas,
  saveProCode,
  saveProfileName,
  saveTheme,
} from '../lib/storage';

const AppContext = createContext(null);
const ACTIVE_SESSION_ID = 'current-exam-session';

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => loadTheme());
  const [language, setLanguageState] = useState(() => loadLanguage());
  const [profileName, setProfileNameState] = useState(() => loadProfileName());
  const [proCode, setProCode] = useState(() => loadProCode());
  const [isPro, setIsPro] = useState(false);
  const [proVerifiedReady, setProVerifiedReady] = useState(false);

  const [dailyUsage, setDailyUsage] = useState(() => loadDailyUsage());
  const [resetCountdown, setResetCountdown] = useState(() => getTimeUntilMidnightLabel());
  const [studyActivity, setStudyActivity] = useState(() => loadStudyActivity());
  const [liveStats, setLiveStats] = useState({ enabled: false, activeUsers: 0, totalTests: 0 });

  const [customMocks, setCustomMocks] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [mistakes, setMistakes] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [pinnedFormulas, setPinnedFormulas] = useState(() => loadPinnedFormulas());
  const [storageReady, setStorageReady] = useState(false);

  const [upgradeModal, setUpgradeModal] = useState({ open: false, reason: '' });
  const [toasts, setToasts] = useState([]);
  const toastTimerRef = useRef(new Map());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  // Countdown tick for daily free limit reset + midnight rollover
  useEffect(() => {
    const interval = setInterval(() => {
      setResetCountdown(getTimeUntilMidnightLabel());
      const fresh = loadDailyUsage();
      setDailyUsage((prev) => (prev.date !== fresh.date ? fresh : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Optional Upstash Redis live stats heartbeat (stays completely hidden if disabled)
  useEffect(() => {
    let active = true;
    const sessionId = getOrCreateClientSessionId();
    async function sendPing() {
      const data = await pingLiveStats({ type: 'ping', sessionId });
      if (active && data && typeof data === 'object') {
        setLiveStats({
          enabled: Boolean(data.enabled),
          activeUsers: Number(data.activeUsers) || 0,
          totalTests: Number(data.totalTests) || 0,
        });
      }
    }
    sendPing();
    const timer = setInterval(sendPing, 120_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  // Hydrate persisted IndexedDB stores
  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      const [loadedMocks, loadedAttempts, loadedMistakes, loadedActive] = await Promise.all([
        dbGetAll('customMocks'),
        dbGetAll('attempts'),
        dbGetAll('mistakes'),
        dbGet('meta', ACTIVE_SESSION_ID),
      ]);
      if (!mounted) return;
      setCustomMocks(
        [...loadedMocks].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      );
      setAttempts(
        [...loadedAttempts].sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))
      );
      setMistakes(
        [...loadedMistakes].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      );
      setActiveSession(loadedActive?.session || null);
      setStorageReady(true);
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  // Re-verify stored Pro code silently on load
  useEffect(() => {
    let cancelled = false;
    async function checkSavedPro() {
      if (!proCode) {
        setIsPro(false);
        setProVerifiedReady(true);
        return;
      }
      try {
        const res = await verifyProAccessCode(proCode);
        if (cancelled) return;
        if (res?.valid) {
          setIsPro(true);
        } else {
          setIsPro(false);
          setProCode('');
          saveProCode('');
        }
      } catch {
        if (!cancelled) setIsPro(false);
      } finally {
        if (!cancelled) setProVerifiedReady(true);
      }
    }
    checkSavedPro();
    return () => {
      cancelled = true;
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = toastTimerRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      toastTimerRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    (message, type = 'info', duration = 3400) => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      const timer = setTimeout(() => dismissToast(id), duration);
      toastTimerRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang === 'hi' ? 'hi' : 'en');
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'hi' ? 'en' : 'hi'));
  }, []);

  const recordStudyEvent = useCallback((weight = 1) => {
    const nextMap = incrementStudyActivity(weight);
    setStudyActivity({ ...nextMap });
  }, []);

  const streakDays = useMemo(() => computeStreakDays(studyActivity), [studyActivity]);

  const setProfileName = useCallback((name) => {
    const cleaned = (name || 'Aspirant').trim().slice(0, 40) || 'Aspirant';
    setProfileNameState(cleaned);
    saveProfileName(cleaned);
  }, []);

  const openUpgradeModal = useCallback((reason = '') => {
    trackEvent(ANALYTICS_EVENTS.PRO_MODAL_OPENED, { reason: (reason || 'upgrade').slice(0, 60) });
    setUpgradeModal({ open: true, reason });
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setUpgradeModal({ open: false, reason: '' });
  }, []);

  const unlockProCode = useCallback(
    async (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) {
        return { valid: false, message: 'Please enter a Pro Access Code.' };
      }
      const res = await verifyProAccessCode(code);
      if (res?.valid) {
        setProCode(code);
        setIsPro(true);
        saveProCode(code);
        trackEvent(ANALYTICS_EVENTS.PRO_UNLOCKED);
        showToast('Pro Access unlocked! Unlimited daily resets active.', 'success', 4200);
      }
      return res;
    },
    [showToast]
  );

  const clearProCode = useCallback(() => {
    setProCode('');
    setIsPro(false);
    saveProCode('');
    showToast('Switched back to the Free plan.', 'info');
  }, [showToast]);

  const consumeFreeCredit = useCallback(() => {
    if (isPro) return;
    const next = incrementDailyUsage(1);
    setDailyUsage(next);
  }, [isPro]);

  const freeRemaining = isPro
    ? Infinity
    : Math.max(0, FREE_DAILY_REQUEST_LIMIT - (dailyUsage?.count || 0));

  const saveCustomMock = useCallback(async (mockObj) => {
    const record = {
      ...mockObj,
      id: mockObj.id || `custom-mock-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      isBuiltIn: false,
      createdAt: mockObj.createdAt || Date.now(),
    };
    await dbPut('customMocks', record);
    setCustomMocks((prev) => [record, ...prev.filter((m) => m.id !== record.id)]);
    return record;
  }, []);

  const deleteCustomMock = useCallback(
    async (mockId) => {
      await dbDelete('customMocks', mockId);
      setCustomMocks((prev) => prev.filter((m) => m.id !== mockId));
      showToast('Custom mock removed from your library.', 'info');
    },
    [showToast]
  );

  const allMocks = useMemo(() => [...BUILT_IN_MOCKS, ...customMocks], [customMocks]);

  const startExamSession = useCallback(
    async (mock, options = {}) => {
      const {
        negativeMark = mock.defaultNegativeMark ?? 1 / 3,
        durationMin = mock.defaultDurationMin ?? Math.max(5, mock.questions.length),
        shuffle = false,
        languageMode,
        isMistakeReattempt = false,
        titleOverride,
      } = options;

      const sourceQuestions = Array.isArray(mock.questions) ? mock.questions : [];
      const preparedQuestions = shuffle ? shuffleArray(sourceQuestions) : [...sourceQuestions];
      const chosenLang = languageMode || language || 'en';

      const session = {
        id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        mockId: mock.id,
        mockTitle: titleOverride || mock.title,
        examTag: mock.examTag || 'Practice',
        isMistakeReattempt,
        questions: preparedQuestions,
        sections: Array.from(
          new Set(preparedQuestions.map((q) => q.section || q.subject || 'General'))
        ),
        negativeMark: Number(negativeMark) || 0,
        durationSeconds: Math.max(60, Math.round(Number(durationMin) * 60)),
        remainingSeconds: Math.max(60, Math.round(Number(durationMin) * 60)),
        elapsedSeconds: 0,
        languageMode: chosenLang,
        currentIndex: 0,
        responses: {},
        startedAt: Date.now(),
        acknowledgedInstructions: false,
      };

      trackEvent(ANALYTICS_EVENTS.MOCK_STARTED, {
        examTag: session.examTag,
        count: preparedQuestions.length,
        isMistakeQuiz: isMistakeReattempt,
      });

      setActiveSession(session);
      await dbPut('meta', { id: ACTIVE_SESSION_ID, session });
      return session;
    },
    [language]
  );

  const updateActiveSession = useCallback(async (updater) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const next = typeof updater === 'function' ? updater(prev) : updater;
      dbPut('meta', { id: ACTIVE_SESSION_ID, session: next });
      return next;
    });
  }, []);

  const discardActiveSession = useCallback(async () => {
    setActiveSession(null);
    await dbDelete('meta', ACTIVE_SESSION_ID);
  }, []);

  const toggleBookmarkGlobal = useCallback(
    async (question, meta = {}) => {
      const sig = getMistakeSignature(question);
      const existing = mistakes.find((m) => m.id === sig);
      if (existing) {
        const updated = {
          ...existing,
          bookmarked: !existing.bookmarked,
          updatedAt: Date.now(),
        };
        if (!updated.bookmarked && updated.wrongCount === 0 && !updated.note) {
          await dbDelete('mistakes', sig);
          setMistakes((prev) => prev.filter((m) => m.id !== sig));
          showToast('Bookmark removed.', 'info', 2000);
          return false;
        }
        await dbPut('mistakes', updated);
        setMistakes((prev) => [updated, ...prev.filter((m) => m.id !== sig)]);
        showToast(updated.bookmarked ? 'Saved to Mistake Notebook.' : 'Bookmark removed.', 'success', 2200);
        return updated.bookmarked;
      }

      const created = {
        id: sig,
        question,
        sourceMockTitle: meta.sourceMockTitle || 'Practice Mock',
        examTag: meta.examTag || 'Practice',
        wrongCount: 0,
        lastWrongIndex: null,
        lastTimeSec: meta.timeSec || 0,
        isTimeTrap: Boolean((meta.timeSec || 0) > 60),
        bookmarked: true,
        mastered: false,
        note: '',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      await dbPut('mistakes', created);
      setMistakes((prev) => [created, ...prev]);
      showToast('Bookmarked in Mistake Notebook.', 'success', 2200);
      return true;
    },
    [mistakes, showToast]
  );

  const submitExamSession = useCallback(
    async (sessionSnapshot) => {
      const session = sessionSnapshot || activeSession;
      if (!session) return null;

      const result = evaluateAttempt({
        questions: session.questions,
        responses: session.responses,
        negativeMark: session.negativeMark,
        elapsedSeconds: session.elapsedSeconds,
      });

      const attempt = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        mockId: session.mockId,
        mockTitle: session.mockTitle,
        examTag: session.examTag || 'Practice',
        isMistakeReattempt: Boolean(session.isMistakeReattempt),
        questions: session.questions,
        responses: session.responses,
        result,
        completedAt: Date.now(),
      };

      await dbPut('attempts', attempt);
      setAttempts((prev) => [attempt, ...prev]);
      recordStudyEvent(3);

      trackEvent(ANALYTICS_EVENTS.MOCK_COMPLETED, {
        examTag: session.examTag,
        score: result.score,
        accuracy: Math.round(result.accuracyPercent || 0),
        total: result.totalQuestions,
      });

      // Notify optional Upstash live stats store
      pingLiveStats({
        type: 'test_completed',
        sessionId: getOrCreateClientSessionId(),
      }).then((data) => {
        if (data?.enabled) {
          setLiveStats({
            enabled: true,
            activeUsers: Number(data.activeUsers) || 0,
            totalTests: Number(data.totalTests) || 0,
          });
        }
      });

      const mistakeMap = new Map(mistakes.map((m) => [m.id, m]));
      const touched = [];

      for (const qa of result.questionAnalysis) {
        const q = session.questions[qa.index];
        if (!q) continue;
        const sig = getMistakeSignature(q);
        const existing = mistakeMap.get(sig);

        if (qa.outcome === 'wrong' || qa.bookmarked) {
          const updated = {
            id: sig,
            question: q,
            sourceMockTitle: session.mockTitle,
            examTag: session.examTag || 'Practice',
            wrongCount: (existing?.wrongCount || 0) + (qa.outcome === 'wrong' ? 1 : 0),
            lastWrongIndex: qa.outcome === 'wrong' ? qa.selectedIndex : existing?.lastWrongIndex ?? null,
            lastTimeSec: qa.timeSec,
            isTimeTrap: Boolean(existing?.isTimeTrap || qa.isTimeTrap),
            bookmarked: Boolean(existing?.bookmarked || qa.bookmarked),
            mastered: qa.outcome === 'wrong' ? false : Boolean(existing?.mastered),
            note: existing?.note || '',
            createdAt: existing?.createdAt || Date.now(),
            updatedAt: Date.now(),
          };
          mistakeMap.set(sig, updated);
          touched.push(updated);
        } else if (existing && session.isMistakeReattempt && qa.outcome === 'correct') {
          const updated = {
            ...existing,
            mastered: true,
            lastTimeSec: qa.timeSec,
            updatedAt: Date.now(),
          };
          mistakeMap.set(sig, updated);
          touched.push(updated);
        } else if (existing && qa.isTimeTrap) {
          const updated = {
            ...existing,
            isTimeTrap: true,
            lastTimeSec: Math.max(existing.lastTimeSec || 0, qa.timeSec),
            updatedAt: Date.now(),
          };
          mistakeMap.set(sig, updated);
          touched.push(updated);
        }
      }

      if (touched.length > 0) {
        await Promise.all(touched.map((rec) => dbPut('mistakes', rec)));
        setMistakes(
          Array.from(mistakeMap.values()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
        );
      }

      setActiveSession(null);
      await dbDelete('meta', ACTIVE_SESSION_ID);

      return attempt;
    },
    [activeSession, mistakes, recordStudyEvent]
  );

  const updateMistake = useCallback(async (id, patch) => {
    setMistakes((prev) => {
      const target = prev.find((m) => m.id === id);
      if (!target) return prev;
      const updated = { ...target, ...patch, updatedAt: Date.now() };
      dbPut('mistakes', updated);
      return [updated, ...prev.filter((m) => m.id !== id)];
    });
  }, []);

  const removeMistake = useCallback(
    async (id) => {
      await dbDelete('mistakes', id);
      setMistakes((prev) => prev.filter((m) => m.id !== id));
      showToast('Removed from Mistake Notebook.', 'info', 2000);
    },
    [showToast]
  );

  const togglePinnedFormula = useCallback((id) => {
    setPinnedFormulas((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      savePinnedFormulas(next);
      return next;
    });
  }, []);

  const deleteAttempt = useCallback(
    async (id) => {
      await dbDelete('attempts', id);
      setAttempts((prev) => prev.filter((a) => a.id !== id));
      showToast('Attempt deleted from history.', 'info', 2200);
    },
    [showToast]
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      language,
      setLanguage,
      toggleLanguage,
      profileName,
      setProfileName,
      proCode,
      isPro,
      proVerifiedReady,
      unlockProCode,
      clearProCode,
      dailyUsed: dailyUsage?.count || 0,
      dailyLimit: FREE_DAILY_REQUEST_LIMIT,
      freeRemaining,
      resetCountdown,
      consumeFreeCredit,
      studyActivity,
      streakDays,
      recordStudyEvent,
      liveStats,
      storageReady,
      allMocks,
      customMocks,
      saveCustomMock,
      deleteCustomMock,
      attempts,
      deleteAttempt,
      mistakes,
      updateMistake,
      removeMistake,
      toggleBookmarkGlobal,
      activeSession,
      startExamSession,
      updateActiveSession,
      discardActiveSession,
      submitExamSession,
      pinnedFormulas,
      togglePinnedFormula,
      upgradeModal,
      openUpgradeModal,
      closeUpgradeModal,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      theme,
      toggleTheme,
      language,
      setLanguage,
      toggleLanguage,
      profileName,
      setProfileName,
      proCode,
      isPro,
      proVerifiedReady,
      unlockProCode,
      clearProCode,
      dailyUsage,
      freeRemaining,
      resetCountdown,
      consumeFreeCredit,
      studyActivity,
      streakDays,
      recordStudyEvent,
      liveStats,
      storageReady,
      allMocks,
      customMocks,
      saveCustomMock,
      deleteCustomMock,
      attempts,
      deleteAttempt,
      mistakes,
      updateMistake,
      removeMistake,
      toggleBookmarkGlobal,
      activeSession,
      startExamSession,
      updateActiveSession,
      discardActiveSession,
      submitExamSession,
      pinnedFormulas,
      togglePinnedFormula,
      upgradeModal,
      openUpgradeModal,
      closeUpgradeModal,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
