import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { BUILT_IN_MOCKS, RAW_QUESTION_PACKS, TOTAL_BUILT_IN_QUESTIONS } from '../src/data/builtInMocks';
import { FORMULA_CARDS, INDIAN_STATES_RTO } from '../src/data/formulaVault';
import { evaluateAttempt, getQuestionState, countPaletteStates } from '../src/lib/scoring';
import { evaluateScientific } from '../src/lib/calcEngine';
import { extractStructuredObject, FREE_MODELS, PRO_MODELS } from '../api/_lib/gemini';
import verifyProHandler from '../api/verify-pro';
import aiHandler from '../api/ai';
import statsHandler from '../api/stats';

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
}

describe('300-Question Bilingual Bank Integrity (6 Packs × 50 Qs)', () => {
  it('contains exactly 6 packs and 300 valid, non-duplicate bilingual questions', () => {
    expect(RAW_QUESTION_PACKS).toHaveLength(6);
    expect(BUILT_IN_MOCKS).toHaveLength(6);
    expect(TOTAL_BUILT_IN_QUESTIONS).toBe(300);

    const seenIds = new Set();
    const seenStems = new Set();

    for (const pack of RAW_QUESTION_PACKS) {
      expect(pack.questions).toHaveLength(50);

      for (const q of pack.questions) {
        expect(seenIds.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
        seenIds.add(q.id);

        const normStem = String(q.questionEn || '').trim().toLowerCase().replace(/\s+/g, ' ');
        expect(seenStems.has(normStem), `Duplicate stem in ${q.id}: ${normStem}`).toBe(false);
        seenStems.add(normStem);

        expect(q.subject?.trim().length).toBeGreaterThan(1);
        expect(q.topic?.trim().length).toBeGreaterThan(1);
        expect(q.questionEn?.trim().length).toBeGreaterThan(8);
        expect(q.questionHi?.trim().length).toBeGreaterThan(4);

        expect(q.optionsEn).toHaveLength(4);
        expect(q.optionsHi).toHaveLength(4);
        q.optionsEn.forEach((opt) => expect(String(opt).trim().length).toBeGreaterThan(0));
        q.optionsHi.forEach((opt) => expect(String(opt).trim().length).toBeGreaterThan(0));

        expect(Number.isInteger(q.correctIndex)).toBe(true);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThanOrEqual(3);

        expect(q.shortcutTrick?.trim().length).toBeGreaterThan(5);
        expect(q.standardSolution?.trim().length).toBeGreaterThan(8);
        expect(['Easy', 'Moderate', 'Hard']).toContain(q.difficulty);
      }
    }
  });
});

describe('Formula Vault & RTO Completeness', () => {
  it('contains all 28 Indian States and 8 Union Territories', () => {
    const states = INDIAN_STATES_RTO.filter((r) => r.type === 'State');
    const uts = INDIAN_STATES_RTO.filter((r) => r.type === 'UT');
    expect(states).toHaveLength(28);
    expect(uts).toHaveLength(8);
    expect(FORMULA_CARDS.length).toBeGreaterThanOrEqual(20);
  });
});

describe('CBT Palette States & Scoring Math', () => {
  const sampleQs = [
    { id: 'q1', section: 'Math', correctIndex: 1 },
    { id: 'q2', section: 'Math', correctIndex: 0 },
    { id: 'q3', section: 'Reasoning', correctIndex: 2 },
    { id: 'q4', section: 'Reasoning', correctIndex: 3 },
    { id: 'q5', section: 'GK', correctIndex: 1 },
  ];

  it('classifies all 5 TCS iON palette states accurately', () => {
    expect(getQuestionState(undefined)).toBe('not_visited');
    expect(getQuestionState({ visited: true, selectedIndex: null, markedForReview: false })).toBe('not_answered');
    expect(getQuestionState({ visited: true, selectedIndex: 1, markedForReview: false })).toBe('answered');
    expect(getQuestionState({ visited: true, selectedIndex: null, markedForReview: true })).toBe('marked');
    expect(getQuestionState({ visited: true, selectedIndex: 2, markedForReview: true })).toBe('answered_marked');
  });

  it('evaluates answered & marked questions, -1/3 penalty, time traps, and silly rushes', () => {
    const responses = {
      q1: { visited: true, selectedIndex: 1, timeSec: 25 },
      q2: { visited: true, selectedIndex: 2, timeSec: 8 },
      q3: { visited: true, selectedIndex: 2, markedForReview: true, timeSec: 75 },
      q4: { visited: true, selectedIndex: null, markedForReview: true, timeSec: 65 },
    };

    const counts = countPaletteStates(sampleQs, responses);
    expect(counts).toEqual({
      answered: 2,
      not_answered: 0,
      marked: 1,
      answered_marked: 1,
      not_visited: 1,
      total: 5,
    });

    const result = evaluateAttempt({
      questions: sampleQs,
      responses,
      negativeMark: 1 / 3,
      elapsedSeconds: 173,
    });

    expect(result.correct).toBe(2);
    expect(result.wrong).toBe(1);
    expect(result.unattempted).toBe(2);
    expect(result.score).toBeCloseTo(1.67, 2);
    expect(result.negativeMarksLost).toBeCloseTo(0.33, 2);
    expect(result.accuracyPercent).toBeCloseTo(66.67, 1);
    expect(result.timeTrapsCount).toBe(2);
    expect(result.sillyRushesCount).toBe(1);
  });

  it('supports -1/4 and 0 negative marking cleanly', () => {
    const responses = {
      q1: { visited: true, selectedIndex: 1, timeSec: 20 },
      q2: { visited: true, selectedIndex: 1, timeSec: 20 },
    };

    expect(evaluateAttempt({ questions: sampleQs, responses, negativeMark: 0.25 }).score).toBe(0.75);
    expect(evaluateAttempt({ questions: sampleQs, responses, negativeMark: 0 }).score).toBe(1);
  });
});

describe('Scientific Calculator Engine (Safe Parser)', () => {
  it('evaluates arithmetic, powers, trig (deg/rad), logs, and factorial accurately', () => {
    expect(evaluateScientific('2 + 3 * 4^2')).toBe(50);
    expect(evaluateScientific('sin(30)', { angleMode: 'deg' })).toBeCloseTo(0.5, 8);
    expect(evaluateScientific('cos(0)', { angleMode: 'deg' })).toBe(1);
    expect(evaluateScientific('sin(pi / 2)', { angleMode: 'rad' })).toBe(1);
    expect(evaluateScientific('log(1000)')).toBe(3);
    expect(evaluateScientific('ln(e)')).toBeCloseTo(1, 8);
    expect(evaluateScientific('5!')).toBe(120);
    expect(evaluateScientific('sqrt(144) + 25%')).toBeCloseTo(12.25, 8);
    expect(() => evaluateScientific('10 / 0')).toThrow();
  });
});

describe('Structured JSON Parser Resilience', () => {
  it('parses fenced blocks, prose wrappers, BOM, and trailing commas', () => {
    expect(extractStructuredObject('\uFEFF```json\n{"title":"Test","questions":[1,2,]}\n```')).toEqual({
      title: 'Test',
      questions: [1, 2],
    });
    expect(extractStructuredObject('Sure! Here is the data:\n{"ok":true,}\nHope this helps.')).toEqual({
      ok: true,
    });
    expect(() => extractStructuredObject('[1,2,3]')).toThrow();
    expect(() => extractStructuredObject('no structured content here')).toThrow();
  });
});

describe('Serverless APIs & Security Guards', () => {
  const originalKey = process.env.GEMINI_API_KEY;
  const originalCodes = process.env.PRO_ACCESS_CODES;
  const originalRedisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const originalRedisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  beforeEach(() => {
    process.env.PRO_ACCESS_CODES = 'ALPHA2026,BETAPRO';
    delete process.env.GEMINI_API_KEY;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
    if (originalCodes === undefined) delete process.env.PRO_ACCESS_CODES;
    else process.env.PRO_ACCESS_CODES = originalCodes;
    if (originalRedisUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL;
    else process.env.UPSTASH_REDIS_REST_URL = originalRedisUrl;
    if (originalRedisToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
    else process.env.UPSTASH_REDIS_REST_TOKEN = originalRedisToken;
  });

  it('routes exact Free and Pro model fallback chains', () => {
    expect(FREE_MODELS).toEqual(['gemini-3.5-flash-lite', 'gemini-flash-lite-latest']);
    expect(PRO_MODELS).toEqual(['gemini-helium', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite']);
  });

  it('validates Pro access codes securely without leaking valid codes', async () => {
    const okRes = createMockRes();
    await verifyProHandler({ method: 'POST', body: { proCode: '  alpha2026 ' } }, okRes);
    expect(okRes.body.valid).toBe(true);
    expect(JSON.stringify(okRes.body)).not.toContain('BETAPRO');

    const badRes = createMockRes();
    await verifyProHandler({ method: 'POST', body: { proCode: 'WRONG999' } }, badRes);
    expect(badRes.body.valid).toBe(false);
    expect(JSON.stringify(badRes.body)).not.toContain('ALPHA2026');
  });

  it('blocks oversized payloads with 413 and Pro-only actions with 403', async () => {
    const bigRes = createMockRes();
    await aiHandler(
      {
        method: 'POST',
        headers: {},
        socket: { remoteAddress: '10.0.0.1' },
        body: { action: 'generate_mock', payload: { sourceText: 'x'.repeat(200_000) } },
      },
      bigRes
    );
    expect(bigRes.statusCode).toBe(413);
    expect(bigRes.body.code).toBe('PAYLOAD_TOO_LARGE');

    const proRes = createMockRes();
    await aiHandler(
      {
        method: 'POST',
        headers: {},
        socket: { remoteAddress: '10.0.0.2' },
        body: { action: 'weakness_drill', payload: { weakQuestions: [] }, proCode: '' },
      },
      proRes
    );
    expect(proRes.statusCode).toBe(403);
    expect(proRes.body.code).toBe('PRO_REQUIRED');
  });

  it('returns friendly 503 setup notice without jargon when GEMINI_API_KEY is unset', async () => {
    const res = createMockRes();
    await aiHandler(
      {
        method: 'POST',
        headers: {},
        socket: { remoteAddress: '10.0.0.3' },
        body: {
          action: 'generate_mock',
          language: 'hi',
          payload: { sourceType: 'topic', topic: 'Profit and Loss', questionCount: 5 },
        },
      },
      res
    );
    expect(res.statusCode).toBe(503);
    expect(res.body.code).toBe('NOT_CONFIGURED');
    expect(res.body.error.toLowerCase()).not.toMatch(/\b(llm|api|json|token|endpoint|gemini)\b/);
  });

  it('returns HTTP 200 { enabled: false } from /api/stats when Upstash env vars are missing', async () => {
    const getRes = createMockRes();
    await statsHandler({ method: 'GET' }, getRes);
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body).toEqual({ enabled: false });

    const postRes = createMockRes();
    await statsHandler({ method: 'POST', body: { type: 'ping', sessionId: 'abc' } }, postRes);
    expect(postRes.statusCode).toBe(200);
    expect(postRes.body).toEqual({ enabled: false });
  });
});
