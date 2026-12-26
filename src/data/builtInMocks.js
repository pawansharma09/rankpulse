import { ntpcFullMockPack } from './packs/ntpcFullMock';
import { jeCbt2SprintPack } from './packs/jeCbt2Sprint';
import { quantSpeedPack } from './packs/quantSpeedPack';
import { reasoningRapidPack } from './packs/reasoningRapidPack';
import { staticGkPack } from './packs/staticGkPack';
import { englishRapidPack } from './packs/englishRapidPack';

function normalizeQuestion(q) {
  return {
    ...q,
    section: q.subject || q.section || 'General',
    subject: q.subject || q.section || 'General',
    question: q.questionEn || q.question || '',
    questionEn: q.questionEn || q.question || '',
    questionHi: q.questionHi || q.questionEn || q.question || '',
    options: q.optionsEn || q.options || [],
    optionsEn: q.optionsEn || q.options || [],
    optionsHi: q.optionsHi || q.optionsEn || q.options || [],
    shortcut: q.shortcutTrick || q.shortcut || '',
    shortcutTrick: q.shortcutTrick || q.shortcut || '',
    explanation: q.standardSolution || q.explanation || '',
    standardSolution: q.standardSolution || q.explanation || '',
    idealTimeSec: Number(q.idealTimeSec) || 45,
  };
}

function normalizePack(pack) {
  const questions = (pack.questions || []).map(normalizeQuestion);
  const sections = Array.from(new Set(questions.map((q) => q.subject)));
  return {
    ...pack,
    isBuiltIn: true,
    title: pack.titleEn || pack.title,
    subtitle: pack.subtitleEn || pack.subtitle,
    description: pack.descriptionEn || pack.description,
    sections,
    questions,
  };
}

export const RAW_QUESTION_PACKS = [
  ntpcFullMockPack,
  jeCbt2SprintPack,
  quantSpeedPack,
  reasoningRapidPack,
  staticGkPack,
  englishRapidPack,
];

export const BUILT_IN_MOCKS = RAW_QUESTION_PACKS.map(normalizePack);

export const TOTAL_BUILT_IN_QUESTIONS = BUILT_IN_MOCKS.reduce(
  (sum, pack) => sum + (pack.questions?.length || 0),
  0
);

export function getBuiltInMockById(id) {
  return BUILT_IN_MOCKS.find((mock) => mock.id === id) || null;
}

export function getMockSections(mock) {
  if (!mock) return [];
  if (Array.isArray(mock.sections) && mock.sections.length > 0) {
    return mock.sections.filter((sec) =>
      mock.questions.some((q) => (q.section || q.subject) === sec)
    );
  }
  const seen = new Set();
  for (const q of mock.questions || []) {
    const label = q.section || q.subject;
    if (label) seen.add(label);
  }
  return Array.from(seen);
}
