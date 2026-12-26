async function postJson(path, body) {
  let response;
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    const err = new Error(
      'Unable to reach the study service right now. Please check your internet connection and try again.'
    );
    err.code = 'NETWORK_ERROR';
    throw err;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(
      data?.error || 'Could not complete this request right now. Please try again shortly.'
    );
    err.status = response.status;
    err.code = data?.code || 'SERVICE_ERROR';
    throw err;
  }

  return data;
}

export async function verifyProAccessCode(proCode) {
  return postJson('/api/verify-pro', { proCode });
}

export async function pingLiveStats({ type = 'ping', sessionId }) {
  try {
    const response = await fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, sessionId }),
    });
    if (!response.ok) return { enabled: false };
    return response.json().catch(() => ({ enabled: false }));
  } catch {
    return { enabled: false };
  }
}

export async function generateMockQuestions({
  sourceType,
  sourceText,
  topic,
  title,
  examTarget,
  difficulty,
  questionCount,
  bilingual,
  language = 'en',
  proCode,
  onProgress,
}) {
  const desired = Math.max(3, Math.round(Number(questionCount) || 10));
  const chunkSize = proCode ? 20 : 15;
  const batches = [];

  let remaining = desired;
  while (remaining > 0) {
    const size = Math.min(chunkSize, remaining);
    batches.push(size);
    remaining -= size;
  }

  const allQuestions = [];
  let suggestedTitle = title || '';

  for (let i = 0; i < batches.length; i += 1) {
    if (typeof onProgress === 'function') {
      const startNum = allQuestions.length + 1;
      const endNum = Math.min(desired, allQuestions.length + batches[i]);
      onProgress({
        currentBatch: i + 1,
        totalBatches: batches.length,
        label:
          batches.length > 1
            ? `Drafting questions ${startNum}–${endNum} of ${desired}…`
            : `Crafting ${desired} exam-ready questions…`,
        percent: Math.round((i / batches.length) * 100),
      });
    }

    const res = await postJson('/api/ai', {
      action: 'generate_mock',
      language,
      proCode: proCode || '',
      payload: {
        sourceType,
        sourceText,
        topic,
        title,
        examTarget,
        difficulty,
        questionCount: batches[i],
        bilingual: Boolean(bilingual || language === 'hi'),
        language,
        batchNumber: i + 1,
        totalTarget: desired,
        avoidStems: allQuestions.slice(-30).map((q) => (q.questionEn || q.question || '').slice(0, 90)),
        skipQuotaCharge: i > 0,
      },
    });

    if (!suggestedTitle && res.title) {
      suggestedTitle = res.title;
    }

    if (Array.isArray(res.questions)) {
      for (const q of res.questions) {
        allQuestions.push({
          ...q,
          id: `custom-${Date.now()}-${allQuestions.length + 1}-${Math.random().toString(36).slice(2, 5)}`,
        });
      }
    }
  }

  if (typeof onProgress === 'function') {
    onProgress({
      currentBatch: batches.length,
      totalBatches: batches.length,
      label: 'Finalizing mock paper & answer key…',
      percent: 100,
    });
  }

  return {
    title: suggestedTitle || (topic ? `${topic} Mock Test` : 'Custom Study Mock'),
    questions: allQuestions.slice(0, desired),
  };
}

export async function fetchShortcutExplanation({ question, userIndex, bilingual, language = 'en', proCode }) {
  return postJson('/api/ai', {
    action: 'shortcut_explain',
    language,
    proCode: proCode || '',
    payload: {
      question: question.questionEn || question.question,
      options: question.optionsEn || question.options,
      correctIndex: question.correctIndex,
      userIndex,
      bilingual: Boolean(bilingual || language === 'hi'),
      language,
    },
  });
}

export async function generateWeaknessDrill({
  weakQuestions,
  examTarget,
  questionCount = 15,
  bilingual = false,
  language = 'en',
  proCode,
}) {
  return postJson('/api/ai', {
    action: 'weakness_drill',
    language,
    proCode: proCode || '',
    payload: {
      weakQuestions,
      examTarget,
      questionCount,
      bilingual: Boolean(bilingual || language === 'hi'),
      language,
    },
  });
}

export async function sendDoubtMessage({
  questionContext,
  messages,
  language = 'en',
  proCode,
}) {
  return postJson('/api/ai', {
    action: 'doubt_chat',
    language,
    proCode: proCode || '',
    payload: {
      questionContext,
      messages,
      language,
    },
  });
}
