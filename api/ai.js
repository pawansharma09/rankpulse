import { runWithTierRouting, StudyCoachError } from './_lib/gemini.js';
import {
  checkBurstLimit,
  cleanText,
  consumeFreeUsage,
  ensurePostMethod,
  FREE_DAILY_LIMIT,
  getFreeUsageRemaining,
  parseRequestBody,
  verifyProCodeValue,
} from './_lib/security.js';

const MAX_REQUEST_BYTES = 180_000;

function sanitizeLanguage(raw) {
  return raw === 'hi' ? 'hi' : 'en';
}

function sanitizeQuestions(rawQuestions, defaultSection, allowHindi, maxCount, preferHindi) {
  if (!Array.isArray(rawQuestions)) {
    return [];
  }

  const cleaned = [];
  for (let i = 0; i < rawQuestions.length && cleaned.length < maxCount; i += 1) {
    const item = rawQuestions[i];
    if (!item || typeof item !== 'object') continue;

    const questionEn = cleanText(item.question || item.questionEn, 950);
    const rawOptions = Array.isArray(item.options)
      ? item.options
      : Array.isArray(item.optionsEn)
        ? item.optionsEn
        : [];
    const optionsEn = rawOptions.slice(0, 4).map((opt) => cleanText(String(opt ?? ''), 280));

    if (!questionEn || optionsEn.length !== 4 || optionsEn.some((opt) => !opt)) {
      continue;
    }

    let correctIndex = Number(item.correctIndex);
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      correctIndex = 0;
    }

    const difficultyRaw = String(item.difficulty || 'Moderate').toLowerCase();
    const difficulty = difficultyRaw.includes('easy')
      ? 'Easy'
      : difficultyRaw.includes('hard') || difficultyRaw.includes('challeng')
        ? 'Hard'
        : 'Moderate';

    const entry = {
      id: `ai-q-${Date.now()}-${cleaned.length + 1}-${Math.random().toString(36).slice(2, 6)}`,
      section: cleanText(item.section || item.subject || defaultSection || 'General Practice', 80),
      subject: cleanText(item.subject || item.section || defaultSection || 'General Practice', 80),
      topic: cleanText(item.topic || 'Core Concept', 80),
      difficulty,
      question: questionEn,
      questionEn,
      options: optionsEn,
      optionsEn,
      correctIndex,
      shortcut: cleanText(
        item.shortcut || item.shortcutTrick || 'Eliminate extreme options first and verify unit digits or core rule.',
        650
      ),
      shortcutTrick: cleanText(
        item.shortcutTrick || item.shortcut || 'Eliminate extreme options first and verify unit digits or core rule.',
        650
      ),
      explanation: cleanText(
        item.explanation || item.standardSolution || `The correct option is (${String.fromCharCode(65 + correctIndex)}) ${optionsEn[correctIndex]}.`,
        1300
      ),
      standardSolution: cleanText(
        item.standardSolution || item.explanation || `The correct option is (${String.fromCharCode(65 + correctIndex)}) ${optionsEn[correctIndex]}.`,
        1300
      ),
      idealTimeSec: Number.isFinite(Number(item.idealTimeSec))
        ? Math.min(120, Math.max(15, Math.round(Number(item.idealTimeSec))))
        : 45,
    };

    if (allowHindi || preferHindi) {
      const qHi = cleanText(item.questionHi, 950);
      const optsHi = Array.isArray(item.optionsHi)
        ? item.optionsHi.slice(0, 4).map((opt) => cleanText(String(opt ?? ''), 280))
        : [];
      if (qHi && optsHi.length === 4 && optsHi.every(Boolean)) {
        entry.questionHi = qHi;
        entry.optionsHi = optsHi;
        if (item.shortcutHi) entry.shortcutHi = cleanText(item.shortcutHi, 650);
        if (item.explanationHi) entry.explanationHi = cleanText(item.explanationHi, 1300);
      } else if (preferHindi) {
        entry.questionHi = questionEn;
        entry.optionsHi = optionsEn;
      }
    }

    cleaned.push(entry);
  }

  return cleaned;
}

function buildGenerateMockPrompt(payload, isPro, language) {
  const sourceType = payload.sourceType === 'topic' ? 'topic' : 'notes';
  const examTarget = cleanText(payload.examTarget || 'RRB NTPC', 60);
  const difficulty = cleanText(payload.difficulty || 'Moderate', 40);
  const rawCount = Number(payload.questionCount) || 10;
  const maxAllowed = isPro ? 25 : 15;
  const count = Math.min(maxAllowed, Math.max(3, Math.round(rawCount)));
  const preferHindi = language === 'hi';
  const bilingual = Boolean((isPro && payload.bilingual) || preferHindi);
  const notesText = cleanText(payload.sourceText || '', 18_000);
  const topicText = cleanText(payload.topic || '', 300);
  const avoidStems = Array.isArray(payload.avoidStems)
    ? payload.avoidStems.slice(0, 40).map((s) => cleanText(String(s || ''), 120)).filter(Boolean)
    : [];
  const batchNumber = Number(payload.batchNumber) || 1;
  const totalTarget = Number(payload.totalTarget) || count;

  if (sourceType === 'notes' && notesText.length < 30) {
    throw new StudyCoachError(
      'Please upload a readable PDF/TXT file or paste at least a short paragraph of study notes.',
      400,
      'INPUT_TOO_SHORT'
    );
  }
  if (sourceType === 'topic' && topicText.length < 3) {
    throw new StudyCoachError(
      'Please enter a topic name (for example, Profit & Loss or Indian Polity Amendments).',
      400,
      'INPUT_TOO_SHORT'
    );
  }

  const langRule = bilingual
    ? preferHindi
      ? 'Primary language is Hindi (Devanagari). Include crisp, natural Hindi translations in "questionHi", "optionsHi" (4 strings), "shortcutHi", and "explanationHi", AND keep accurate English in "question", "options", "shortcut", and "explanation".'
      : 'Include accurate Devanagari Hindi translations in "questionHi", "optionsHi" (4 strings), "shortcutHi", and "explanationHi" for every single question.'
    : 'Keep all fields in crisp, exam-standard English only.';

  const avoidRule =
    avoidStems.length > 0
      ? `Avoid duplicating or paraphrasing any of these already-generated questions:\n- ${avoidStems.join('\n- ')}`
      : '';

  const systemInstruction = `You are a senior Indian competitive exam paper setter for ${examTarget} (RRB NTPC, RRB JE, SSC CGL/CHSL, Banking).
Write strictly original, mathematically verified, error-free 4-option multiple-choice questions.
Double-check every arithmetic calculation, logical deduction, and factual answer before responding.
Provide a crisp 10-second exam shortcut trick AND a clean step-by-step standard explanation for every question.
Never mention software internals or coding terms.
${langRule}
Respond ONLY with valid structured data matching this exact shape:
{
  "title": "Short descriptive mock title",
  "questions": [
    {
      "section": "Subject name e.g. Mathematics / Reasoning / General Awareness",
      "topic": "Specific sub-topic",
      "difficulty": "Easy" | "Moderate" | "Hard",
      "question": "Clear question stem",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "shortcut": "10-second exam shortcut trick",
      "explanation": "Clear step-by-step solution",
      "idealTimeSec": 45${bilingual ? ',\n      "questionHi": "Hindi question stem",\n      "optionsHi": ["विकल्प A", "विकल्प B", "विकल्प C", "विकल्प D"],\n      "shortcutHi": "10-सेकंड शॉर्टकट",\n      "explanationHi": "चरण-दर-चरण हल"' : ''}
    }
  ]
}`;

  const userPrompt =
    sourceType === 'notes'
      ? `Create exactly ${count} ${difficulty}-level ${examTarget} CBT questions based faithfully on the study material below (Batch ${batchNumber}, total test size ${totalTarget}). Focus on high-yield examinable facts, calculations, and conceptual traps.\n${avoidRule}\n\nSTUDY MATERIAL:\n${notesText}`
      : `Create exactly ${count} ${difficulty}-level ${examTarget} CBT questions covering: "${topicText}" (Batch ${batchNumber}, total test size ${totalTarget}). Include a balanced mix of conceptual, numerical/application, and classic previous-year-pattern traps.\n${avoidRule}`;

  return {
    count,
    bilingual,
    preferHindi,
    defaultSection: sourceType === 'topic' ? topicText : examTarget,
    systemInstruction,
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
  };
}

function buildShortcutPrompt(payload, isPro, language) {
  const question = cleanText(payload.question, 1000);
  const options = Array.isArray(payload.options)
    ? payload.options.slice(0, 4).map((o) => cleanText(String(o ?? ''), 280))
    : [];
  const correctIndex = Number.isInteger(Number(payload.correctIndex))
    ? Math.min(3, Math.max(0, Number(payload.correctIndex)))
    : 0;
  const userIndex =
    payload.userIndex === null || payload.userIndex === undefined
      ? null
      : Number(payload.userIndex);
  const preferHindi = language === 'hi';
  const bilingual = Boolean((isPro && payload.bilingual) || preferHindi);

  if (!question) {
    throw new StudyCoachError('No question details were provided to explain.', 400, 'BAD_INPUT');
  }

  const optionsText = options
    .map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`)
    .join('\n');

  const userAnswerNote =
    userIndex !== null && Number.isInteger(userIndex) && userIndex >= 0 && userIndex < options.length
      ? `The student selected: ${String.fromCharCode(65 + userIndex)}) ${options[userIndex]}`
      : 'The student skipped this question.';

  const systemInstruction = `You are RankPulse's top exam mentor for RRB NTPC, RRB JE, SSC, and Banking.
Explain the fastest genuine 10-second exam shortcut (mental math, ratio trick, unit digit, elimination, or memory hook) plus a crisp step-by-step standard method.
${preferHindi ? 'Write the primary "shortcut", "standardSteps", "trapWarning", and "memoryTip" in simple, accurate Devanagari Hindi, keeping mathematical digits/symbols crisp.' : bilingual ? 'Also provide concise Hindi translations in "shortcutHi" and "standardStepsHi" (array of strings).' : ''}
Never mention internal tools, coding terms, or technical terms.
Respond ONLY with valid structured data:
{
  "shortcut": "Punchy 10-second shortcut method",
  "standardSteps": ["Step 1...", "Step 2...", "Step 3..."],
  "trapWarning": "Common silly mistake or time trap to avoid",
  "memoryTip": "One-line takeaway for revision"${bilingual && !preferHindi ? ',\n  "shortcutHi": "10-सेकंड शॉर्टकट",\n  "standardStepsHi": ["चरण 1...", "चरण 2..."]' : ''}
}`;

  const userPrompt = `QUESTION:\n${question}\n\nOPTIONS:\n${optionsText}\n\nCORRECT ANSWER: ${String.fromCharCode(65 + correctIndex)}) ${options[correctIndex] || ''}\n${userAnswerNote}\n\nGive the 10-second shortcut and full step-by-step solution.`;

  return {
    bilingual,
    systemInstruction,
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
  };
}

function buildWeaknessDrillPrompt(payload, language) {
  const weakItems = Array.isArray(payload.weakQuestions) ? payload.weakQuestions.slice(0, 20) : [];
  const examTarget = cleanText(payload.examTarget || 'RRB NTPC', 60);
  const count = Math.min(20, Math.max(15, Math.round(Number(payload.questionCount) || 15)));
  const preferHindi = language === 'hi';
  const bilingual = Boolean(payload.bilingual || preferHindi);

  if (weakItems.length === 0) {
    throw new StudyCoachError(
      'Attempt at least one mock or add questions to your Mistake Notebook before generating a Weakness Drill.',
      400,
      'INPUT_TOO_SHORT'
    );
  }

  const formattedWeaknesses = weakItems
    .map((item, idx) => {
      const sec = cleanText(item.section || item.subject || 'General', 60);
      const topic = cleanText(item.topic || 'Mixed', 60);
      const q = cleanText(item.question || '', 260);
      const status = item.wrong ? 'Wrong' : 'Slow';
      const timeSec = Number(item.timeSec) || 0;
      return `${idx + 1}. [${status}${timeSec ? `, ${timeSec}s` : ''}] (${sec} - ${topic}): ${q}`;
    })
    .join('\n');

  const systemInstruction = `You are an elite ${examTarget} diagnostic coach designing a targeted speed drill to turn a student's weak and slow spots into strengths.
Analyze the student's wrong and slow (>60s) questions carefully, then create EXACTLY ${count} fresh practice questions specifically targeting those weak concepts and speed bottlenecks.
Every question must be mathematically verified, unambiguous, exam-standard, and include a crisp 10-second shortcut trick plus standard step-by-step explanation.
${bilingual ? 'Also provide accurate Devanagari Hindi fields ("questionHi", "optionsHi", "shortcutHi", "explanationHi").' : ''}
Respond ONLY with valid structured data:
{
  "title": "Targeted Weakness Speed Drill",
  "weaknessSummary": "${preferHindi ? 'छात्र के कमजोर पैटर्न का 2-वाक्य हिंदी सारांश' : "2-sentence diagnosis of the student's pattern and focus plan"}",
  "focusAreas": ["Area 1", "Area 2", "Area 3"],
  "questions": [
    {
      "section": "Subject name",
      "topic": "Targeted sub-topic",
      "difficulty": "Easy" | "Moderate" | "Hard",
      "question": "Fresh question stem",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "shortcut": "10-second exam shortcut trick",
      "explanation": "Step-by-step solution",
      "idealTimeSec": 40${bilingual ? ',\n      "questionHi": "Hindi stem",\n      "optionsHi": ["A", "B", "C", "D"],\n      "shortcutHi": "शॉर्टकट",\n      "explanationHi": "हल"' : ''}
    }
  ]
}`;

  const userPrompt = `Here are the student's wrong and slow questions:\n${formattedWeaknesses}\n\nGenerate ${count} brand-new targeted drill questions ordered from confidence-building Easy/Moderate to sharp exam-speed Moderate/Hard.`;

  return {
    count,
    bilingual,
    preferHindi,
    systemInstruction,
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
  };
}

function buildDoubtChatPrompt(payload, language) {
  const ctx = payload.questionContext || {};
  const question = cleanText(ctx.question, 1000);
  const options = Array.isArray(ctx.options)
    ? ctx.options.slice(0, 4).map((o) => cleanText(String(o ?? ''), 260))
    : [];
  const correctIndex = Number.isInteger(Number(ctx.correctIndex))
    ? Math.min(3, Math.max(0, Number(ctx.correctIndex)))
    : 0;
  const userIndex =
    ctx.userIndex === null || ctx.userIndex === undefined ? null : Number(ctx.userIndex);
  const explanation = cleanText(ctx.explanation, 800);
  const shortcut = cleanText(ctx.shortcut, 500);
  const activeLang = sanitizeLanguage(payload.language || language);
  const langInstruction =
    activeLang === 'hi'
      ? 'Hindi (clear Devanagari script with standard math digits/symbols)'
      : 'simple, clear English';

  const history = Array.isArray(payload.messages) ? payload.messages.slice(-10) : [];
  if (history.length === 0) {
    throw new StudyCoachError('Please type your doubt first.', 400, 'BAD_INPUT');
  }

  const optionsText = options
    .map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`)
    .join('\n');

  const userAnswerLine =
    userIndex !== null && Number.isInteger(userIndex) && userIndex >= 0 && userIndex < options.length
      ? `${String.fromCharCode(65 + userIndex)}) ${options[userIndex]}`
      : 'Skipped';

  const systemInstruction = `You are RankPulse's personal 1-on-1 competitive exam tutor helping an aspirant preparing for RRB NTPC, RRB JE, SSC, and Banking.
Always stay anchored to the exact question below. Answer in ${langInstruction}, warmly and concisely, using clear numbered steps or bullet points when showing calculations. Never use technical software jargon.

ACTIVE QUESTION CONTEXT:
Question: ${question}
Options:
${optionsText}
Correct Answer: ${String.fromCharCode(65 + correctIndex)}) ${options[correctIndex] || ''}
Student's Answer: ${userAnswerLine}
Reference Shortcut: ${shortcut}
Reference Solution: ${explanation}`;

  const contents = history
    .map((msg) => {
      const role = msg?.role === 'assistant' || msg?.role === 'model' ? 'model' : 'user';
      const text = cleanText(msg?.content || msg?.text || '', 1500);
      if (!text) return null;
      return { role, parts: [{ text }] };
    })
    .filter(Boolean);

  if (contents.length === 0) {
    throw new StudyCoachError('Please enter a question for your tutor.', 400, 'BAD_INPUT');
  }

  return { systemInstruction, contents };
}

export default async function handler(req, res) {
  if (!ensurePostMethod(req, res)) {
    return;
  }

  const body = parseRequestBody(req);
  const rawSize = (() => {
    try {
      return Buffer.byteLength(JSON.stringify(body), 'utf8');
    } catch {
      return MAX_REQUEST_BYTES + 1;
    }
  })();

  if (rawSize > MAX_REQUEST_BYTES) {
    res.status(413).json({
      error: 'Submitted study notes are too large for one request. Please trim them slightly and try again.',
      code: 'PAYLOAD_TOO_LARGE',
    });
    return;
  }

  const action = cleanText(body.action || '', 40);
  const payload = body.payload && typeof body.payload === 'object' ? body.payload : {};
  const language = sanitizeLanguage(payload.language || body.language);
  const proCode = body.proCode ?? req.headers?.['x-pro-access-code'] ?? '';

  const allowedActions = ['generate_mock', 'shortcut_explain', 'weakness_drill', 'doubt_chat'];
  if (!allowedActions.includes(action)) {
    res.status(400).json({ error: 'Unrecognized study request.' });
    return;
  }

  const proCheck = verifyProCodeValue(proCode);
  const isPro = Boolean(proCheck.valid);

  if (!isPro && (action === 'weakness_drill' || action === 'doubt_chat')) {
    res.status(403).json({
      error:
        action === 'weakness_drill'
          ? 'Targeted Weakness Drills are a Pro feature. Enter a Pro Access Code to unlock unlimited drills.'
          : 'The 1-on-1 Doubt Tutor is a Pro feature. Enter a Pro Access Code to ask unlimited follow-up doubts.',
      code: 'PRO_REQUIRED',
    });
    return;
  }

  const burst = checkBurstLimit(req, isPro);
  if (!burst.allowed) {
    res.status(burst.status).json({ error: burst.message, code: 'BURST_LIMIT' });
    return;
  }

  if (!isPro) {
    const usage = getFreeUsageRemaining(req);
    if (usage.remaining <= 0) {
      res.status(429).json({
        error: `You have used all ${FREE_DAILY_LIMIT} free smart requests for today. Come back after midnight or unlock Pro Access for unlimited resets.`,
        code: 'DAILY_LIMIT',
      });
      return;
    }
  }

  try {
    if (action === 'generate_mock') {
      const cfg = buildGenerateMockPrompt(payload, isPro, language);
      const { data, tier } = await runWithTierRouting({
        isPro,
        systemInstruction: cfg.systemInstruction,
        contents: cfg.contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: isPro ? 8192 : 6144,
          responseMimeType: 'application/json',
        },
        parseStructured: true,
        timeoutMs: 55_000,
      });

      const questions = sanitizeQuestions(
        data?.questions,
        cfg.defaultSection,
        cfg.bilingual,
        cfg.count,
        cfg.preferHindi
      );

      if (questions.length === 0) {
        throw new StudyCoachError(
          'Could not build valid questions from that input. Try clearer notes or a more specific topic.',
          502,
          'EMPTY_RESULT'
        );
      }

      if (!isPro && payload.skipQuotaCharge !== true) {
        consumeFreeUsage(req);
      }

      res.status(200).json({
        title: cleanText(data?.title || payload.title || 'Custom Practice Mock', 100),
        questions,
        tier,
      });
      return;
    }

    if (action === 'shortcut_explain') {
      const cfg = buildShortcutPrompt(payload, isPro, language);
      const { data, tier } = await runWithTierRouting({
        isPro,
        systemInstruction: cfg.systemInstruction,
        contents: cfg.contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 2048,
          responseMimeType: 'application/json',
        },
        parseStructured: true,
        timeoutMs: 35_000,
      });

      if (!isPro) {
        consumeFreeUsage(req);
      }

      const steps = Array.isArray(data?.standardSteps)
        ? data.standardSteps.slice(0, 8).map((s) => cleanText(String(s || ''), 400)).filter(Boolean)
        : [];

      const responseData = {
        shortcut: cleanText(data?.shortcut || '', 800),
        standardSteps: steps,
        trapWarning: cleanText(data?.trapWarning || '', 400),
        memoryTip: cleanText(data?.memoryTip || '', 300),
        tier,
      };

      if (cfg.bilingual) {
        if (data?.shortcutHi) responseData.shortcutHi = cleanText(data.shortcutHi, 800);
        if (Array.isArray(data?.standardStepsHi)) {
          responseData.standardStepsHi = data.standardStepsHi
            .slice(0, 8)
            .map((s) => cleanText(String(s || ''), 400))
            .filter(Boolean);
        }
      }

      res.status(200).json(responseData);
      return;
    }

    if (action === 'weakness_drill') {
      const cfg = buildWeaknessDrillPrompt(payload, language);
      const { data, tier } = await runWithTierRouting({
        isPro: true,
        systemInstruction: cfg.systemInstruction,
        contents: cfg.contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        },
        parseStructured: true,
        timeoutMs: 55_000,
      });

      const questions = sanitizeQuestions(
        data?.questions,
        'Weakness Drill',
        cfg.bilingual,
        cfg.count,
        cfg.preferHindi
      );
      if (questions.length === 0) {
        throw new StudyCoachError(
          'Could not generate your targeted drill just now. Please try again.',
          502,
          'EMPTY_RESULT'
        );
      }

      res.status(200).json({
        title: cleanText(data?.title || 'Targeted Weakness Speed Drill', 100),
        weaknessSummary: cleanText(
          data?.weaknessSummary || 'Focused practice generated from your recent wrong and slow questions.',
          600
        ),
        focusAreas: Array.isArray(data?.focusAreas)
          ? data.focusAreas.slice(0, 5).map((a) => cleanText(String(a || ''), 80)).filter(Boolean)
          : [],
        questions,
        tier,
      });
      return;
    }

    if (action === 'doubt_chat') {
      const cfg = buildDoubtChatPrompt(payload, language);
      const { text, tier } = await runWithTierRouting({
        isPro: true,
        systemInstruction: cfg.systemInstruction,
        contents: cfg.contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1536,
        },
        parseStructured: false,
        timeoutMs: 35_000,
      });

      res.status(200).json({
        reply: cleanText(text, 3000),
        tier,
      });
    }
  } catch (err) {
    if (err instanceof StudyCoachError) {
      res.status(err.statusCode).json({ error: err.message, code: err.code });
      return;
    }
    res.status(503).json({
      error: 'Smart Study Coach ran into a temporary snag. Please try again in a moment.',
      code: 'SERVICE_ERROR',
    });
  }
}
