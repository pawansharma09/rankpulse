export const TIME_TRAP_THRESHOLD_SEC = 60;
export const SILLY_RUSH_THRESHOLD_SEC = 10;

export const NEGATIVE_MARK_OPTIONS = [
  { value: 1 / 3, label: '−1/3 (RRB NTPC / JE)', shortLabel: '−1/3', displayPenalty: '0.33' },
  { value: 0.25, label: '−1/4 (SSC / Banking)', shortLabel: '−1/4', displayPenalty: '0.25' },
  { value: 0, label: 'No Negative Marking', shortLabel: '0', displayPenalty: '0' },
];

export function formatPenalty(negMark) {
  if (!negMark || negMark <= 0) return '0';
  if (Math.abs(negMark - 1 / 3) < 0.01) return '−1/3';
  if (Math.abs(negMark - 0.25) < 0.01) return '−1/4';
  return `−${Number(negMark).toFixed(2)}`;
}

export function roundScore(val) {
  return Math.round((Number(val) || 0) * 100) / 100;
}

/**
 * Returns one of the 5 authentic TCS iON question palette states.
 */
export function getQuestionState(response) {
  if (!response || !response.visited) {
    return 'not_visited';
  }
  const hasAnswer =
    response.selectedIndex !== null &&
    response.selectedIndex !== undefined &&
    response.selectedIndex >= 0;
  if (response.markedForReview && hasAnswer) {
    return 'answered_marked';
  }
  if (response.markedForReview) {
    return 'marked';
  }
  if (hasAnswer) {
    return 'answered';
  }
  return 'not_answered';
}

export function countPaletteStates(questions, responses) {
  const counts = {
    answered: 0,
    not_answered: 0,
    marked: 0,
    answered_marked: 0,
    not_visited: 0,
    total: questions.length,
  };
  for (const q of questions) {
    const st = getQuestionState(responses[q.id]);
    counts[st] += 1;
  }
  return counts;
}

function estimatePercentileBand(scorePercent, accuracyPercent) {
  const composite = 0.7 * scorePercent + 0.3 * accuracyPercent;
  if (composite >= 90) return '95–99th';
  if (composite >= 80) return '88–94th';
  if (composite >= 70) return '76–87th';
  if (composite >= 60) return '62–75th';
  if (composite >= 50) return '48–61st';
  if (composite >= 35) return '30–47th';
  return 'Below 30th';
}

/**
 * Evaluates a completed exam attempt using authentic TCS iON evaluation rules
 * (both 'answered' and 'answered_marked' responses are evaluated for scoring).
 */
export function evaluateAttempt({
  questions = [],
  responses = {},
  negativeMark = 1 / 3,
  elapsedSeconds = 0,
}) {
  const safeNeg = Math.max(0, Number(negativeMark) || 0);
  const sectionMap = new Map();

  let correct = 0;
  let wrong = 0;
  let unattempted = 0;
  let sumQuestionTime = 0;
  let attemptedTimeSum = 0;
  let timeTrapsCount = 0;
  let sillyRushesCount = 0;

  const questionAnalysis = questions.map((q, index) => {
    const resp = responses[q.id] || {};
    const state = getQuestionState(resp);
    const hasAnswer = state === 'answered' || state === 'answered_marked';
    const selectedIndex = hasAnswer ? Number(resp.selectedIndex) : null;
    const timeSec = Math.max(0, Math.round(Number(resp.timeSec) || 0));
    const bookmarked = Boolean(resp.bookmarked);

    sumQuestionTime += timeSec;

    let outcome = 'unattempted';
    let marksAwarded = 0;

    if (hasAnswer) {
      attemptedTimeSum += timeSec;
      if (selectedIndex === Number(q.correctIndex)) {
        outcome = 'correct';
        marksAwarded = 1;
        correct += 1;
      } else {
        outcome = 'wrong';
        marksAwarded = safeNeg > 0 ? -safeNeg : 0;
        wrong += 1;
      }
    } else {
      unattempted += 1;
    }

    const isTimeTrap = timeSec > TIME_TRAP_THRESHOLD_SEC;
    const isSillyRush = outcome === 'wrong' && timeSec > 0 && timeSec < SILLY_RUSH_THRESHOLD_SEC;

    if (isTimeTrap) timeTrapsCount += 1;
    if (isSillyRush) sillyRushesCount += 1;

    const sectionName = q.section || 'General Practice';
    if (!sectionMap.has(sectionName)) {
      sectionMap.set(sectionName, {
        section: sectionName,
        total: 0,
        attempted: 0,
        correct: 0,
        wrong: 0,
        unattempted: 0,
        score: 0,
        negativeLost: 0,
        totalTimeSec: 0,
        timeTraps: 0,
      });
    }
    const sec = sectionMap.get(sectionName);
    sec.total += 1;
    if (hasAnswer) sec.attempted += 1;
    if (outcome === 'correct') {
      sec.correct += 1;
      sec.score += 1;
    } else if (outcome === 'wrong') {
      sec.wrong += 1;
      sec.score -= safeNeg;
      sec.negativeLost += safeNeg;
    } else {
      sec.unattempted += 1;
    }
    sec.totalTimeSec += timeSec;
    if (isTimeTrap) sec.timeTraps += 1;

    return {
      index,
      questionId: q.id,
      section: sectionName,
      topic: q.topic || 'Core Concept',
      difficulty: q.difficulty || 'Moderate',
      selectedIndex,
      correctIndex: Number(q.correctIndex),
      outcome,
      state,
      marksAwarded: roundScore(marksAwarded),
      timeSec,
      isTimeTrap,
      isSillyRush,
      bookmarked,
      idealTimeSec: Number(q.idealTimeSec) || 45,
    };
  });

  const totalQuestions = questions.length;
  const attempted = correct + wrong;
  const positiveMarks = roundScore(correct);
  const negativeMarksLost = roundScore(wrong * safeNeg);
  const score = roundScore(correct - wrong * safeNeg);
  const maxScore = totalQuestions;
  const scorePercent = maxScore > 0 ? Math.max(0, roundScore((score / maxScore) * 100)) : 0;
  const accuracyPercent = attempted > 0 ? roundScore((correct / attempted) * 100) : 0;
  const attemptRatePercent =
    totalQuestions > 0 ? roundScore((attempted / totalQuestions) * 100) : 0;

  const finalElapsed = Math.max(Math.round(Number(elapsedSeconds) || 0), sumQuestionTime);
  const avgTimePerQuestion = totalQuestions > 0 ? Math.round(sumQuestionTime / totalQuestions) : 0;
  const avgTimePerAttempted = attempted > 0 ? Math.round(attemptedTimeSum / attempted) : 0;

  const sectionBreakdown = Array.from(sectionMap.values()).map((sec) => ({
    ...sec,
    score: roundScore(sec.score),
    negativeLost: roundScore(sec.negativeLost),
    accuracyPercent: sec.attempted > 0 ? roundScore((sec.correct / sec.attempted) * 100) : 0,
    attemptRatePercent: sec.total > 0 ? roundScore((sec.attempted / sec.total) * 100) : 0,
    avgTimeSec: sec.total > 0 ? Math.round(sec.totalTimeSec / sec.total) : 0,
  }));

  return {
    totalQuestions,
    attempted,
    correct,
    wrong,
    unattempted,
    positiveMarks,
    negativeMarksLost,
    score,
    maxScore,
    scorePercent,
    accuracyPercent,
    attemptRatePercent,
    negativeMark: safeNeg,
    elapsedSeconds: finalElapsed,
    avgTimePerQuestion,
    avgTimePerAttempted,
    timeTrapsCount,
    sillyRushesCount,
    estimatedPercentile: estimatePercentileBand(scorePercent, accuracyPercent),
    sectionBreakdown,
    questionAnalysis,
  };
}

export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationCompact(totalSeconds) {
  const safe = Math.max(0, Math.round(Number(totalSeconds) || 0));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs}h ${remMins}m`;
  }
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

export function getTimeUntilMidnightLabel() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  const diffSec = Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000));
  const h = Math.floor(diffSec / 3600);
  const m = Math.floor((diffSec % 3600) / 60);
  const s = diffSec % 60;
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}
