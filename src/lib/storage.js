const DB_NAME = 'rankpulse_db';
const DB_VERSION = 1;
const STORES = ['customMocks', 'attempts', 'mistakes', 'meta'];

const LS_KEYS = {
  theme: 'rankpulse_theme',
  language: 'rankpulse_language',
  proCode: 'rankpulse_pro_code',
  dailyUsage: 'rankpulse_daily_usage',
  profileName: 'rankpulse_profile_name',
  pinnedFormulas: 'rankpulse_pinned_formulas',
  studyActivity: 'rankpulse_study_activity',
  clientSessionId: 'rankpulse_client_session_id',
  fallbackPrefix: 'rankpulse_fb_',
};

export const FREE_DAILY_REQUEST_LIMIT = 10;

let dbPromise = null;

function isIndexedDbSupported() {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}

function openDb() {
  if (!isIndexedDbSupported()) {
    return Promise.resolve(null);
  }
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const request = window.indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          for (const store of STORES) {
            if (!db.objectStoreNames.contains(store)) {
              db.createObjectStore(store, { keyPath: 'id' });
            }
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return dbPromise;
}

function readFallbackList(storeName) {
  try {
    const raw = localStorage.getItem(`${LS_KEYS.fallbackPrefix}${storeName}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeFallbackList(storeName, items) {
  try {
    localStorage.setItem(`${LS_KEYS.fallbackPrefix}${storeName}`, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export async function dbGetAll(storeName) {
  const db = await openDb();
  if (!db) {
    return readFallbackList(storeName);
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve(readFallbackList(storeName));
    } catch {
      resolve(readFallbackList(storeName));
    }
  });
}

export async function dbGet(storeName, id) {
  const db = await openDb();
  if (!db) {
    return readFallbackList(storeName).find((item) => item.id === id) || null;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function dbPut(storeName, record) {
  const db = await openDb();
  if (!db) {
    const existing = readFallbackList(storeName).filter((item) => item.id !== record.id);
    existing.push(record);
    writeFallbackList(storeName, existing);
    return record;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => {
        const existing = readFallbackList(storeName).filter((item) => item.id !== record.id);
        existing.push(record);
        writeFallbackList(storeName, existing);
        resolve(record);
      };
    } catch {
      resolve(record);
    }
  });
}

export async function dbDelete(storeName, id) {
  const db = await openDb();
  if (!db) {
    writeFallbackList(
      storeName,
      readFallbackList(storeName).filter((item) => item.id !== id)
    );
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function loadTheme() {
  try {
    const stored = localStorage.getItem(LS_KEYS.theme);
    if (stored === 'dark' || stored === 'light') return stored;
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(LS_KEYS.theme, theme);
  } catch {
    // ignore
  }
}

export function loadLanguage() {
  try {
    const stored = localStorage.getItem(LS_KEYS.language);
    return stored === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang) {
  try {
    localStorage.setItem(LS_KEYS.language, lang === 'hi' ? 'hi' : 'en');
  } catch {
    // ignore
  }
}

export function loadProCode() {
  try {
    return (localStorage.getItem(LS_KEYS.proCode) || '').trim();
  } catch {
    return '';
  }
}

export function saveProCode(code) {
  try {
    if (code && code.trim()) {
      localStorage.setItem(LS_KEYS.proCode, code.trim().toUpperCase());
    } else {
      localStorage.removeItem(LS_KEYS.proCode);
    }
  } catch {
    // ignore
  }
}

export function loadProfileName() {
  try {
    return (localStorage.getItem(LS_KEYS.profileName) || 'Aspirant').trim() || 'Aspirant';
  } catch {
    return 'Aspirant';
  }
}

export function saveProfileName(name) {
  try {
    localStorage.setItem(LS_KEYS.profileName, (name || 'Aspirant').trim().slice(0, 40));
  } catch {
    // ignore
  }
}

export function loadPinnedFormulas() {
  try {
    const raw = localStorage.getItem(LS_KEYS.pinnedFormulas);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePinnedFormulas(ids) {
  try {
    localStorage.setItem(LS_KEYS.pinnedFormulas, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function getLocalDateKey(offsetDays = 0) {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadStudyActivity() {
  try {
    const raw = localStorage.getItem(LS_KEYS.studyActivity);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function incrementStudyActivity(weight = 1) {
  const map = loadStudyActivity();
  const today = getLocalDateKey();
  const current = map[today] || { count: 0, tests: 0 };
  map[today] = {
    count: current.count + weight,
    tests: current.tests + (weight >= 3 ? 1 : 0),
  };
  try {
    localStorage.setItem(LS_KEYS.studyActivity, JSON.stringify(map));
  } catch {
    // ignore
  }
  return map;
}

export function computeStreakDays(activityMap) {
  let streak = 0;
  for (let i = 0; i < 365; i += 1) {
    const key = getLocalDateKey(-i);
    if ((activityMap?.[key]?.count || 0) > 0) {
      streak += 1;
    } else if (i === 0) {
      // Allow today to be empty if yesterday was active
      continue;
    } else {
      break;
    }
  }
  return streak;
}

export function getOrCreateClientSessionId() {
  try {
    let existing = localStorage.getItem(LS_KEYS.clientSessionId);
    if (!existing) {
      existing = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(LS_KEYS.clientSessionId, existing);
    }
    return existing;
  } catch {
    return `s_${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function loadDailyUsage() {
  const today = getLocalDateKey();
  try {
    const raw = localStorage.getItem(LS_KEYS.dailyUsage);
    if (!raw) return { date: today, count: 0 };
    const parsed = JSON.parse(raw);
    if (parsed?.date !== today) {
      return { date: today, count: 0 };
    }
    return { date: today, count: Math.max(0, Number(parsed.count) || 0) };
  } catch {
    return { date: today, count: 0 };
  }
}

export function incrementDailyUsage(step = 1) {
  const current = loadDailyUsage();
  const next = { date: current.date, count: current.count + step };
  try {
    localStorage.setItem(LS_KEYS.dailyUsage, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function getMistakeSignature(question) {
  if (!question) return '';
  if (question.id && !String(question.id).startsWith('reattempt-')) {
    return String(question.id);
  }
  const stem = String(question.questionEn || question.question || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 72);
  return `sig-${stem}`;
}
