const UI_STRINGS = {
  en: {
    dashboard: 'Dashboard',
    mockLibrary: 'Mock Library',
    liveDuel: '1v1 Live Duel',
    pdfToMock: 'PDF to Mock',
    mistakeNotebook: 'Mistake Notebook',
    formulaVault: 'Formula Vault',
    attemptHistory: 'Attempt History',
    proAccess: 'Pro Access',
    unlockPro: 'Unlock Pro',
    proActive: 'Pro Active',
    unlimitedReset: 'Pro Active • Unlimited Reset',
    freeDailyLimit: 'Free Daily Limit',
    resetsIn: 'Resets in',
    upgradeToPro: 'Upgrade to Pro',
    sections: 'Sections:',
    questionNo: 'Question No.',
    of: 'of',
    save: 'Save',
    saved: 'Saved',
    markForReview: 'Mark for Review & Next',
    markShort: 'Review',
    clearResponse: 'Clear Response',
    clearShort: 'Clear',
    previous: 'Previous',
    saveAndNext: 'Save & Next',
    submitExam: 'Submit Exam',
    confirmSubmit: 'Confirm & Submit',
    returnToTest: 'Return to Test',
    chooseQuestion: 'Choose a Question',
    answered: 'Answered',
    notAnswered: 'Not Answered',
    notVisited: 'Not Visited',
    marked: 'Marked',
    answeredMarked: 'Answered & Marked (evaluated)',
    showAll: 'Show all',
    sectionOnly: 'Section only',
    allQuestions: 'All Questions',
    calculator: 'Calculator',
    shortcuts: 'Shortcuts',
    instructionsTitle: 'Read the following instructions carefully:',
    readyAck:
      'I have read and understood the exam instructions. I am ready to begin the timed computer-based test.',
    readyBegin: 'I am ready to begin →',
    examSummary: 'Exam Submission Summary',
    studentsOnline: 'practicing now',
    exportSolutionSheet: 'Export Solution Sheet',
    printPdf: 'Print / Save PDF',
    onlineReady: 'Offline Ready',
    savedCustom: 'Saved Custom',
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    mockLibrary: 'मॉक लाइब्रेरी',
    liveDuel: '1v1 लाइव ड्यूल',
    pdfToMock: 'PDF से मॉक',
    mistakeNotebook: 'गलतियाँ नोटबुक',
    formulaVault: 'फ़ॉर्मूला वॉल्ट',
    attemptHistory: 'टेस्ट इतिहास',
    proAccess: 'प्रो एक्सेस',
    unlockPro: 'प्रो अनलॉक करें',
    proActive: 'प्रो सक्रिय',
    unlimitedReset: 'प्रो सक्रिय • असीमित रीसेट',
    freeDailyLimit: 'मुफ़्त दैनिक सीमा',
    resetsIn: 'रीसेट शेष',
    upgradeToPro: 'प्रो पर अपग्रेड करें',
    sections: 'अनुभाग:',
    questionNo: 'प्रश्न संख्या',
    of: 'में से',
    save: 'सहेजें',
    saved: 'सहेजा गया',
    markForReview: 'समीक्षा के लिए चिह्नित व अगला',
    markShort: 'समीक्षा',
    clearResponse: 'उत्तर हटाएं',
    clearShort: 'हटाएं',
    previous: 'पिछला',
    saveAndNext: 'सहेजें व अगला',
    submitExam: 'परीक्षा जमा करें',
    confirmSubmit: 'पुष्टि करें व जमा करें',
    returnToTest: 'परीक्षा पर लौटें',
    chooseQuestion: 'प्रश्न चुनें',
    answered: 'उत्तरित',
    notAnswered: 'अनुत्तरित',
    notVisited: 'नहीं देखा',
    marked: 'चिह्नित',
    answeredMarked: 'उत्तरित व चिह्नित (मूल्यांकित)',
    showAll: 'सभी दिखाएं',
    sectionOnly: 'केवल अनुभाग',
    allQuestions: 'सभी प्रश्न',
    calculator: 'कैलकुलेटर',
    shortcuts: 'शॉर्टकट',
    instructionsTitle: 'निम्नलिखित निर्देशों को ध्यानपूर्वक पढ़ें:',
    readyAck:
      'मैंने परीक्षा के सभी निर्देश पढ़ और समझ लिए हैं। मैं समयबद्ध ऑनलाइन परीक्षा शुरू करने के लिए तैयार हूँ।',
    readyBegin: 'मैं शुरू करने के लिए तैयार हूँ →',
    examSummary: 'परीक्षा सबमिशन सारांश',
    studentsOnline: 'अभी अभ्यास कर रहे हैं',
    exportSolutionSheet: 'हल पत्र निर्यात करें',
    printPdf: 'प्रिंट / PDF सहेजें',
    onlineReady: 'ऑफ़लाइन तैयार',
    savedCustom: 'कस्टम मॉक',
  },
};

export function t(lang, key) {
  const dict = lang === 'hi' ? UI_STRINGS.hi : UI_STRINGS.en;
  return dict[key] || UI_STRINGS.en[key] || key;
}

export function localizeText(enVal, hiVal, lang) {
  if (lang === 'hi' && hiVal && String(hiVal).trim()) {
    return hiVal;
  }
  return enVal || hiVal || '';
}

export function localizeOptions(optionsEn, optionsHi, lang) {
  if (lang === 'hi' && Array.isArray(optionsHi) && optionsHi.length === 4 && optionsHi.every(Boolean)) {
    return optionsHi;
  }
  return Array.isArray(optionsEn) ? optionsEn : [];
}
