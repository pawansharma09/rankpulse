export const reasoningRapidPack = {
  id: 'pack-reasoning-rapid',
  titleEn: 'Reasoning Rapid Fire Pack',
  titleHi: 'रीजनिंग रैपिड फायर पैक',
  subtitleEn: 'Calendar tricks, series, coding, syllogism, blood relations & seating',
  subtitleHi: 'कैलेंडर ट्रिक्स, श्रृंखला, कोडिंग, न्याय निगमन, रक्त संबंध और बैठक व्यवस्था',
  examTag: 'SSC & RRB',
  difficulty: 'Easy–Moderate',
  defaultDurationMin: 35,
  defaultNegativeMark: 0.25,
  descriptionEn:
    '50 verified logic drills covering calendar odd-days, clocks, series, coding-decoding, syllogisms, blood relations & unique seating puzzles.',
  descriptionHi:
    'कैलेंडर विषम दिन, घड़ी, संख्या श्रृंखला, कोडिंग-डिकोडिंग, न्याय निगमन, रक्त संबंध और बैठक पहेलियों के 50 प्रश्न।',
  questions: [
    // --- Calendar & Clock (8) ---
    {
      id: 'reas-01',
      subject: 'Calendar & Clock',
      topic: 'Odd Days',
      difficulty: 'Easy',
      questionEn: 'If 26 January 2020 was a Sunday, what day of the week was 26 January 2021?',
      questionHi: 'यदि 26 जनवरी 2020 को रविवार था, तो 26 जनवरी 2021 को सप्ताह का कौन-सा दिन था?',
      optionsEn: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'],
      optionsHi: ['सोमवार', 'मंगलवार', 'बुधवार', 'शनिवार'],
      correctIndex: 1,
      shortcutTrick: 'Crossing 29 February 2020 (leap year) adds +2 odd days: Sunday + 2 = Tuesday.',
      standardSolution:
        '2020 is a leap year because it is divisible by 4 (and not a non-400 century year). Since 29 February 2020 lies between 26 January 2020 and 26 January 2021, there are 366 days = 52 weeks + 2 odd days. Moving 2 days forward from Sunday gives Tuesday.',
    },
    {
      id: 'reas-02',
      subject: 'Calendar & Clock',
      topic: 'Day of Week',
      difficulty: 'Moderate',
      questionEn: 'What day of the week was 15 August 1947?',
      questionHi: '15 अगस्त 1947 को सप्ताह का कौन-सा दिन था?',
      optionsEn: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
      optionsHi: ['बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
      correctIndex: 2,
      shortcutTrick: '1600 (0) + 300 (1) + 46 yrs (46+11=57 ≡ 1) + 1947 Jan–Aug 15 (227 ≡ 3) = 5 odd days → Friday.',
      standardSolution:
        'Count odd days up to 15 August 1947: 1600 completed years give 0 odd days; the next 300 years give 1 odd day; 46 completed years (1901–1946) include 11 leap years and 35 ordinary years, giving (11 × 2 + 35) = 57 ≡ 1 odd day. In 1947 (ordinary year), days from 1 Jan to 15 Aug = 31 + 28 + 31 + 30 + 31 + 30 + 31 + 15 = 227 = 32 weeks + 3 odd days. Total odd days = 0 + 1 + 1 + 3 = 5, which corresponds to Friday (0=Sun, 1=Mon, …, 5=Fri).',
    },
    {
      id: 'reas-03',
      subject: 'Calendar & Clock',
      topic: 'Backward Day Calculation',
      difficulty: 'Moderate',
      questionEn: 'If 10 March 2025 was a Monday, what day of the week was 10 March 2022?',
      questionHi: 'यदि 10 मार्च 2025 को सोमवार था, तो 10 मार्च 2022 को सप्ताह का कौन-सा दिन था?',
      optionsEn: ['Thursday', 'Friday', 'Wednesday', 'Saturday'],
      optionsHi: ['गुरुवार', 'शुक्रवार', 'बुधवार', 'शनिवार'],
      correctIndex: 0,
      shortcutTrick: 'Go back 3 years + 1 leap day (29 Feb 2024) = −4 days → Monday − 4 = Thursday.',
      standardSolution:
        'Going backward from 10 March 2025 to 10 March 2022 covers three annual intervals:\n• 10 Mar 2025 → 10 Mar 2024 crosses 29 Feb 2024 (−2 odd days).\n• 10 Mar 2024 → 10 Mar 2023 (−1 odd day).\n• 10 Mar 2023 → 10 Mar 2022 (−1 odd day).\nTotal shift = −4 days (equivalent to +3 days). Monday + 3 days = Thursday.',
    },
    {
      id: 'reas-04',
      subject: 'Calendar & Clock',
      topic: 'Leap Year Odd Days',
      difficulty: 'Easy',
      questionEn: 'How many odd days are there in the first 300 years of the Gregorian calendar?',
      questionHi: 'ग्रेगोरियन कैलेंडर के पहले 300 वर्षों में कितने विषम दिन होते हैं?',
      optionsEn: ['5', '3', '2', '1'],
      optionsHi: ['5', '3', '2', '1'],
      correctIndex: 3,
      shortcutTrick: 'Memorize century odd days: 100→5, 200→3, 300→1, 400→0.',
      standardSolution:
        'In the first 300 years, century years 100, 200, and 300 are not leap years (not divisible by 400). So there are 300 ÷ 4 − 3 = 72 leap years and 228 ordinary years. Total odd days = (72 × 2 + 228 × 1) mod 7 = 372 mod 7 = 1 (since 53 × 7 = 371).',
    },
    {
      id: 'reas-05',
      subject: 'Calendar & Clock',
      topic: 'Clock Angle',
      difficulty: 'Easy',
      questionEn: 'What is the smaller angle between the hour hand and the minute hand of a clock at 3:40?',
      questionHi: '3:40 बजे घड़ी की घंटे और मिनट की सुई के बीच छोटा कोण कितना होगा?',
      optionsEn: ['120°', '130°', '135°', '140°'],
      optionsHi: ['120°', '130°', '135°', '140°'],
      correctIndex: 1,
      shortcutTrick: '|30H − 5.5M| = |30(3) − 5.5(40)| = |90 − 220| = 130°.',
      standardSolution:
        'At 3:40, H = 3 and M = 40. Hour hand position = 3 × 30° + 40 × 0.5° = 110°. Minute hand position = 40 × 6° = 240°. Angle between them = |240° − 110°| = 130°. Since 130° < 180°, it is the smaller angle.',
    },
    {
      id: 'reas-06',
      subject: 'Calendar & Clock',
      topic: 'Clock Mirror Image',
      difficulty: 'Easy',
      questionEn: 'A clock shows 8:15. What time appears in its vertical mirror image?',
      questionHi: 'एक घड़ी में 8:15 बज रहे हैं। इसके ऊर्ध्वाधर दर्पण प्रतिबिंब में क्या समय दिखाई देगा?',
      optionsEn: ['4:45', '3:15', '3:45', '4:15'],
      optionsHi: ['4:45', '3:15', '3:45', '4:15'],
      correctIndex: 2,
      shortcutTrick: 'Mirror time = 11:60 − T = 11:60 − 8:15 = 3:45.',
      standardSolution:
        'For any clock time before 11:00, the vertical mirror reflection is found by subtracting the given time from 11:60 (which equals 12:00). Here, hours = 11 − 8 = 3 and minutes = 60 − 15 = 45, giving 3:45.',
    },
    {
      id: 'reas-07',
      subject: 'Calendar & Clock',
      topic: 'Clock Water Image',
      difficulty: 'Moderate',
      questionEn: 'Using the standard clock water-image rule, what time appears in the water image of 8:20?',
      questionHi: 'घड़ी के मानक जल प्रतिबिंब नियम के अनुसार 8:20 का जल प्रतिबिंब समय क्या होगा?',
      optionsEn: ['10:10', '10:40', '11:20', '9:40'],
      optionsHi: ['10:10', '10:40', '11:20', '9:40'],
      correctIndex: 0,
      shortcutTrick: 'Water image (M ≤ 30) = 18:30 − T = 18:30 − 8:20 = 10:10.',
      standardSolution:
        'In SSC & RRB exams, horizontal (water) reflection of a clock time is calculated using 18:30 − T when minutes M ≤ 30 (and 17:90 − T when M > 30). Since 20 ≤ 30, subtract 8:20 from 18:30: hours = 18 − 8 = 10 and minutes = 30 − 20 = 10, giving 10:10.',
    },
    {
      id: 'reas-08',
      subject: 'Calendar & Clock',
      topic: 'Coinciding Hands',
      difficulty: 'Hard',
      questionEn: 'At what time between 4 o’clock and 5 o’clock do the hour and minute hands of a clock coincide?',
      questionHi: '4 बजे से 5 बजे के बीच किस समय घड़ी की घंटे और मिनट की सुइयाँ एक-दूसरे के ऊपर (संपाती) होंगी?',
      optionsEn: [
        '20 minutes past 4',
        '21 5/11 minutes past 4',
        '22 2/11 minutes past 4',
        '21 9/11 minutes past 4',
      ],
      optionsHi: [
        '4 बजकर 20 मिनट पर',
        '4 बजकर 21 5/11 मिनट पर',
        '4 बजकर 22 2/11 मिनट पर',
        '4 बजकर 21 9/11 मिनट पर',
      ],
      correctIndex: 3,
      shortcutTrick: 'Coincide at M = (60/11) × H = (60/11) × 4 = 240/11 = 21 9/11 min past 4.',
      standardSolution:
        'Hands coincide when |30H − 5.5M| = 0. Setting H = 4 gives 30 × 4 = (11/2)M ⇒ 120 = (11/2)M ⇒ M = 240/11 = 21 9/11 minutes past 4.',
    },

    // --- Number Series (9) ---
    {
      id: 'reas-09',
      subject: 'Number Series',
      topic: 'Double Difference',
      difficulty: 'Easy',
      questionEn: 'Find the missing number in the series: 5, 11, 21, 35, 53, ?',
      questionHi: 'श्रृंखला में लुप्त संख्या ज्ञात कीजिए: 5, 11, 21, 35, 53, ?',
      optionsEn: ['71', '73', '75', '79'],
      optionsHi: ['71', '73', '75', '79'],
      correctIndex: 2,
      shortcutTrick: 'Differences rise by +4: +6, +10, +14, +18, +22 → 53 + 22 = 75.',
      standardSolution:
        'First differences are 6, 10, 14, 18, which increase by a constant +4 (second difference = 4). The next difference is 18 + 4 = 22. Thus the next term is 53 + 22 = 75 (general term: 2n² + 3).',
    },
    {
      id: 'reas-10',
      subject: 'Number Series',
      topic: 'Square Pattern (n² − 1)',
      difficulty: 'Easy',
      questionEn: 'What comes next in the series: 8, 15, 24, 35, 48, ?',
      questionHi: 'श्रृंखला में अगली संख्या क्या आएगी: 8, 15, 24, 35, 48, ?',
      optionsEn: ['63', '60', '65', '64'],
      optionsHi: ['63', '60', '65', '64'],
      correctIndex: 0,
      shortcutTrick: 'n² − 1 pattern from n = 3: 3²−1, 4²−1, …, 8²−1 = 63.',
      standardSolution:
        'Each term equals n² − 1 for consecutive integers starting at 3: 3² − 1 = 8, 4² − 1 = 15, 5² − 1 = 24, 6² − 1 = 35, 7² − 1 = 48. The next term is 8² − 1 = 64 − 1 = 63.',
    },
    {
      id: 'reas-11',
      subject: 'Number Series',
      topic: 'Cube Pattern (n³ − n)',
      difficulty: 'Moderate',
      questionEn: 'Complete the series: 0, 6, 24, 60, 120, ?',
      questionHi: 'श्रृंखला को पूरा कीजिए: 0, 6, 24, 60, 120, ?',
      optionsEn: ['180', '196', '216', '210'],
      optionsHi: ['180', '196', '216', '210'],
      correctIndex: 3,
      shortcutTrick: 'n³ − n for n = 1 to 6 → 6³ − 6 = 216 − 6 = 210.',
      standardSolution:
        'The terms follow n³ − n:\n• 1³ − 1 = 0\n• 2³ − 2 = 6\n• 3³ − 3 = 24\n• 4³ − 4 = 60\n• 5³ − 5 = 120\nSo the 6th term is 6³ − 6 = 216 − 6 = 210.',
    },
    {
      id: 'reas-12',
      subject: 'Number Series',
      topic: 'Cube Pattern (n³ + n)',
      difficulty: 'Moderate',
      questionEn: 'Find the next number in the series: 2, 10, 30, 68, 130, ?',
      questionHi: 'श्रृंखला में अगली संख्या ज्ञात कीजिए: 2, 10, 30, 68, 130, ?',
      optionsEn: ['216', '222', '226', '232'],
      optionsHi: ['216', '222', '226', '232'],
      correctIndex: 1,
      shortcutTrick: 'n³ + n pattern → 6³ + 6 = 216 + 6 = 222.',
      standardSolution:
        'Each term matches n³ + n for n = 1, 2, 3, 4, 5:\n• 1³ + 1 = 2\n• 2³ + 2 = 10\n• 3³ + 3 = 30\n• 4³ + 4 = 68\n• 5³ + 5 = 130\nTherefore, the next term is 6³ + 6 = 216 + 6 = 222.',
    },
    {
      id: 'reas-13',
      subject: 'Number Series',
      topic: 'Alternating Series',
      difficulty: 'Moderate',
      questionEn: 'Find the missing term in the series: 4, 19, 8, 16, 16, 13, 32, ?',
      questionHi: 'श्रृंखला में लुप्त पद ज्ञात कीजिए: 4, 19, 8, 16, 16, 13, 32, ?',
      optionsEn: ['9', '11', '10', '12'],
      optionsHi: ['9', '11', '10', '12'],
      correctIndex: 2,
      shortcutTrick: 'Split into two series: (4, 8, 16, 32) and (19, 16, 13, ?) → 13 − 3 = 10.',
      standardSolution:
        'The series interleaves two independent sub-series:\n• Odd positions: 4, 8, 16, 32 (each multiplied by 2).\n• Even positions: 19, 16, 13, ? (each decreased by 3).\nSince the blank is at the 8th (even) position, the answer is 13 − 3 = 10.',
    },
    {
      id: 'reas-14',
      subject: 'Number Series',
      topic: 'Fibonacci-like Series',
      difficulty: 'Easy',
      questionEn: 'What number replaces the question mark: 3, 4, 7, 11, 18, 29, ?',
      questionHi: 'प्रश्न चिह्न के स्थान पर कौन-सी संख्या आएगी: 3, 4, 7, 11, 18, 29, ?',
      optionsEn: ['47', '43', '45', '49'],
      optionsHi: ['47', '43', '45', '49'],
      correctIndex: 0,
      shortcutTrick: 'Each term is the sum of the previous two: 18 + 29 = 47.',
      standardSolution:
        'This is a Fibonacci-like (Lucas) series where every term from the third onward equals the sum of the two preceding terms: 3+4=7, 4+7=11, 7+11=18, 11+18=29. So the next term is 18 + 29 = 47.',
    },
    {
      id: 'reas-15',
      subject: 'Number Series',
      topic: 'Multiply & Add Pattern',
      difficulty: 'Hard',
      questionEn: 'Identify the next number in the series: 3, 7, 16, 35, 74, ?',
      questionHi: 'श्रृंखला में अगली संख्या पहचानिए: 3, 7, 16, 35, 74, ?',
      optionsEn: ['149', '151', '155', '153'],
      optionsHi: ['149', '151', '155', '153'],
      correctIndex: 3,
      shortcutTrick: 'Rule is ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5 → 74×2 + 5 = 153.',
      standardSolution:
        'Each term doubles the previous term and adds an incrementing integer:\n• 3 × 2 + 1 = 7\n• 7 × 2 + 2 = 16\n• 16 × 2 + 3 = 35\n• 35 × 2 + 4 = 74\n• 74 × 2 + 5 = 148 + 5 = 153.',
    },
    {
      id: 'reas-16',
      subject: 'Number Series',
      topic: 'Letter Series',
      difficulty: 'Easy',
      questionEn: 'Find the next letter in the series: A, C, F, J, O, ?',
      questionHi: 'श्रृंखला में अगला अक्षर ज्ञात कीजिए: A, C, F, J, O, ?',
      optionsEn: ['T', 'U', 'V', 'S'],
      optionsHi: ['T', 'U', 'V', 'S'],
      correctIndex: 1,
      shortcutTrick: 'Positions 1, 3, 6, 10, 15 (+2, +3, +4, +5) → +6 gives 21 = U.',
      standardSolution:
        'Convert letters to alphabetical positions: A=1, C=3, F=6, J=10, O=15. The gaps increase by 1 each step: +2, +3, +4, +5. Adding +6 to 15 gives 21, which is the letter U.',
    },
    {
      id: 'reas-17',
      subject: 'Number Series',
      topic: 'Continuous Letter Series',
      difficulty: 'Moderate',
      questionEn: 'Which sequence of letters fills the blanks to complete the pattern: a_bcaa_c_ab_',
      questionHi: 'पैटर्न को पूरा करने के लिए रिक्त स्थानों में कौन-सा अक्षर क्रम आएगा: a_bcaa_c_ab_',
      optionsEn: ['a, b, a, c', 'b, a, c, a', 'a, c, b, a', 'b, c, a, b'],
      optionsHi: ['a, b, a, c', 'b, a, c, a', 'a, c, b, a', 'b, c, a, b'],
      correctIndex: 0,
      shortcutTrick: 'Split the 12 letters into 3 groups of 4: aabc | aabc | aabc.',
      standardSolution:
        'Total characters = 12 (including 4 blanks), suggesting groups of 4: a_bc | aa_c | _ab_. Comparing the three groups shows every block must be "aabc". Filling the blanks yields a, b, a, c.',
    },

    // --- Coding-Decoding (9) ---
    {
      id: 'reas-18',
      subject: 'Coding-Decoding',
      topic: 'Letter Shift',
      difficulty: 'Easy',
      questionEn: 'In a certain code language, MANGO is written as OCPIQ. How is APPLE written in that code?',
      questionHi: 'एक निश्चित कूट भाषा में MANGO को OCPIQ लिखा जाता है। उसी कूट में APPLE को कैसे लिखा जाएगा?',
      optionsEn: ['CRRMG', 'CRRNG', 'CSROG', 'BQQMF'],
      optionsHi: ['CRRMG', 'CRRNG', 'CSROG', 'BQQMF'],
      correctIndex: 1,
      shortcutTrick: 'Every letter shifts +2 forward: A→C, P→R, P→R, L→N, E→G → CRRNG.',
      standardSolution:
        'Comparing MANGO and OCPIQ: M+2=O, A+2=C, N+2=P, G+2=I, O+2=Q. Applying the same +2 shift to APPLE: A+2=C, P+2=R, P+2=R, L+2=N, E+2=G, giving CRRNG.',
    },
    {
      id: 'reas-19',
      subject: 'Coding-Decoding',
      topic: 'Alternating Letter Shift',
      difficulty: 'Moderate',
      questionEn: 'If TRAIN is coded as UQBHO, how is PLANE coded in the same language?',
      questionHi: 'यदि TRAIN को UQBHO के रूप में कूटबद्ध किया जाता है, तो उसी भाषा में PLANE को कैसे लिखा जाएगा?',
      optionsEn: ['QMBOF', 'QMBNF', 'OKZMD', 'QKBMF'],
      optionsHi: ['QMBOF', 'QMBNF', 'OKZMD', 'QKBMF'],
      correctIndex: 3,
      shortcutTrick: 'Pattern is +1, −1, +1, −1, +1 → Q, K, B, M, F.',
      standardSolution:
        'Checking each letter of TRAIN → UQBHO: T(+1)=U, R(−1)=Q, A(+1)=B, I(−1)=H, N(+1)=O. Applying +1, −1, +1, −1, +1 to PLANE gives: P+1=Q, L−1=K, A+1=B, N−1=M, E+1=F → QKBMF.',
    },
    {
      id: 'reas-20',
      subject: 'Coding-Decoding',
      topic: 'Reverse Alphabet (A↔Z)',
      difficulty: 'Moderate',
      questionEn: 'In a code language, KING is written as PRMT. How is GAME written in that code?',
      questionHi: 'एक कूट भाषा में KING को PRMT लिखा जाता है। उसी कूट में GAME को कैसे लिखा जाएगा?',
      optionsEn: ['TZNV', 'TZNX', 'TYNV', 'UZNV'],
      optionsHi: ['TZNV', 'TZNX', 'TYNV', 'UZNV'],
      correctIndex: 0,
      shortcutTrick: 'Opposite letters (position sum = 27): G→T, A→Z, M→N, E→V → TZNV.',
      standardSolution:
        'Each letter is replaced by its opposite in the alphabet (A↔Z, B↔Y, etc., so positions sum to 27): K(11)↔P(16), I(9)↔R(18), N(14)↔M(13), G(7)↔T(20). For GAME: G(7)↔T(20), A(1)↔Z(26), M(13)↔N(14), E(5)↔V(22), giving TZNV.',
    },
    {
      id: 'reas-21',
      subject: 'Coding-Decoding',
      topic: 'Numeric Letter Sum',
      difficulty: 'Easy',
      questionEn: 'If PEN = 35 and BOOK = 43, what is the numeric code for DESK?',
      questionHi: 'यदि PEN = 35 और BOOK = 43 है, तो DESK का संख्यात्मक कूट क्या होगा?',
      optionsEn: ['37', '38', '39', '41'],
      optionsHi: ['37', '38', '39', '41'],
      correctIndex: 2,
      shortcutTrick: 'Sum A=1..Z=26: D(4) + E(5) + S(19) + K(11) = 39.',
      standardSolution:
        'Using alphabetical positions (A=1, B=2, …, Z=26):\n• PEN = 16 + 5 + 14 = 35\n• BOOK = 2 + 15 + 15 + 11 = 43\n• DESK = 4 + 5 + 19 + 11 = 39.',
    },
    {
      id: 'reas-22',
      subject: 'Coding-Decoding',
      topic: 'Reverse Numeric Coding',
      difficulty: 'Hard',
      questionEn: 'If SUN = 27 and BAT = 58, what is the code for BOX?',
      questionHi: 'यदि SUN = 27 और BAT = 58 है, तो BOX का कूट क्या होगा?',
      optionsEn: ['38', '40', '41', '43'],
      optionsHi: ['38', '40', '41', '43'],
      correctIndex: 1,
      shortcutTrick: 'Reverse values (27 − pos): B(25) + O(12) + X(3) = 40.',
      standardSolution:
        'Each letter uses its reverse alphabetical rank (Z=1, Y=2, …, A=26, i.e., 27 − normal position):\n• SUN = 8 + 6 + 13 = 27\n• BAT = 25 + 26 + 7 = 58\n• BOX = (27−2) + (27−15) + (27−24) = 25 + 12 + 3 = 40.',
    },
    {
      id: 'reas-23',
      subject: 'Coding-Decoding',
      topic: 'Word Substitution',
      difficulty: 'Easy',
      questionEn:
        'If "sky" is called "sea", "sea" is called "water", "water" is called "air", "air" is called "cloud", and "cloud" is called "river", what do human beings breathe in?',
      questionHi:
        'यदि "आकाश" को "समुद्र", "समुद्र" को "पानी", "पानी" को "हवा", "हवा" को "बादल" और "बादल" को "नदी" कहा जाए, तो मनुष्य साँस में क्या लेते हैं?',
      optionsEn: ['Water', 'Sea', 'River', 'Cloud'],
      optionsHi: ['पानी', 'समुद्र', 'नदी', 'बादल'],
      correctIndex: 3,
      shortcutTrick: 'Real answer is "air" → check what "air" is called → Cloud.',
      standardSolution:
        'In reality, human beings breathe in "air". According to the substitution rule, "air" is called "cloud". Therefore, the correct answer is Cloud.',
    },
    {
      id: 'reas-24',
      subject: 'Coding-Decoding',
      topic: 'Number Analogy',
      difficulty: 'Moderate',
      questionEn: 'Select the related number: 7 : 56 :: 9 : ?',
      questionHi: 'संबंधित संख्या का चयन कीजिए: 7 : 56 :: 9 : ?',
      optionsEn: ['81', '88', '90', '99'],
      optionsHi: ['81', '88', '90', '99'],
      correctIndex: 2,
      shortcutTrick: 'Pattern is n : n(n + 1) → 9 × 10 = 90.',
      standardSolution:
        'The first pair follows n : n(n + 1) = n² + n, since 7 × 8 = 56. Applying the same rule to 9 gives 9 × 10 = 90 (or 9² + 9 = 81 + 9 = 90).',
    },
    {
      id: 'reas-25',
      subject: 'Coding-Decoding',
      topic: 'Number Analogy (Cubes)',
      difficulty: 'Moderate',
      questionEn: 'Select the related number: 4 : 68 :: 6 : ?',
      questionHi: 'संबंधित संख्या का चयन कीजिए: 4 : 68 :: 6 : ?',
      optionsEn: ['222', '216', '220', '228'],
      optionsHi: ['222', '216', '220', '228'],
      correctIndex: 0,
      shortcutTrick: 'n : n³ + n → 4³ + 4 = 68; 6³ + 6 = 216 + 6 = 222.',
      standardSolution:
        'The relationship is n : n³ + n. For n = 4: 4³ + 4 = 64 + 4 = 68. For n = 6: 6³ + 6 = 216 + 6 = 222.',
    },
    {
      id: 'reas-26',
      subject: 'Coding-Decoding',
      topic: 'Odd One Out',
      difficulty: 'Easy',
      questionEn: 'Find the odd number out from the following: 216, 343, 512, 225.',
      questionHi: 'निम्नलिखित में से विषम संख्या चुनिए: 216, 343, 512, 225.',
      optionsEn: ['216', '225', '343', '512'],
      optionsHi: ['216', '225', '343', '512'],
      correctIndex: 1,
      shortcutTrick: '216=6³, 343=7³, 512=8³ are perfect cubes; 225=15² is only a square.',
      standardSolution:
        'Three of the numbers are perfect cubes: 216 = 6³, 343 = 7³, and 512 = 8³. However, 225 = 15² is a perfect square and not a perfect cube, so 225 is the odd one out.',
    },

    // --- Syllogism (8) ---
    {
      id: 'reas-27',
      subject: 'Syllogism',
      topic: 'All + All',
      difficulty: 'Easy',
      questionEn:
        'Statements:\n1. All pens are books.\n2. All books are bags.\n\nConclusions:\nI. All pens are bags.\nII. All bags are pens.',
      questionHi:
        'कथन:\n1. सभी पेन किताबें हैं।\n2. सभी किताबें बैग हैं।\n\nनिष्कर्ष:\nI. सभी पेन बैग हैं।\nII. सभी बैग पेन हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 0,
      shortcutTrick: 'Concentric Venn circles: Pens ⊂ Books ⊂ Bags → I holds; reverse "All" fails.',
      standardSolution:
        'Since every pen is a book and every book is a bag, the Pens circle lies completely inside Books, which lies completely inside Bags. Thus "All pens are bags" (I) definitely follows. However, bags may contain items that are not pens, so "All bags are pens" (II) does not necessarily follow.',
    },
    {
      id: 'reas-28',
      subject: 'Syllogism',
      topic: 'Either-Or Case',
      difficulty: 'Easy',
      questionEn:
        'Statements:\n1. All cats are dogs.\n2. Some dogs are birds.\n\nConclusions:\nI. Some cats are birds.\nII. No cat is a bird.',
      questionHi:
        'कथन:\n1. सभी बिल्लियाँ कुत्ते हैं।\n2. कुछ कुत्ते पक्षी हैं।\n\nनिष्कर्ष:\nI. कुछ बिल्लियाँ पक्षी हैं।\nII. कोई बिल्ली पक्षी नहीं है।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Either I or II follows',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'या तो I या II अनुसरण करता है',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 2,
      shortcutTrick: 'Same terms (Cats, Birds) + Some/No complementary pair + neither alone holds → Either-Or.',
      standardSolution:
        'The Birds circle overlaps Dogs, so it may either overlap Cats (making I true and II false) or stay outside Cats (making II true and I false). Neither conclusion holds independently, and they are exact logical opposites ("Some" vs "No"), so either I or II must follow.',
    },
    {
      id: 'reas-29',
      subject: 'Syllogism',
      topic: 'All + No',
      difficulty: 'Moderate',
      questionEn:
        'Statements:\n1. All roses are flowers.\n2. No flower is a stone.\n\nConclusions:\nI. Some stones are roses.\nII. No rose is a stone.',
      questionHi:
        'कथन:\n1. सभी गुलाब फूल हैं।\n2. कोई फूल पत्थर नहीं है।\n\nनिष्कर्ष:\nI. कुछ पत्थर गुलाब हैं।\nII. कोई गुलाब पत्थर नहीं है।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 1,
      shortcutTrick: 'Roses ⊂ Flowers, Flowers ∩ Stones = ∅ ⇒ Roses ∩ Stones = ∅ (Only II).',
      standardSolution:
        'All roses lie completely inside Flowers, and Flowers has zero overlap with Stones. Therefore no rose can be a stone, so II follows and I ("Some stones are roses") is strictly false.',
    },
    {
      id: 'reas-30',
      subject: 'Syllogism',
      topic: 'Some + All',
      difficulty: 'Easy',
      questionEn:
        'Statements:\n1. Some cars are buses.\n2. All buses are trains.\n\nConclusions:\nI. Some trains are cars.\nII. Some cars are trains.',
      questionHi:
        'कथन:\n1. कुछ कारें बसें हैं।\n2. सभी बसें ट्रेनें हैं।\n\nनिष्कर्ष:\nI. कुछ ट्रेनें कारें हैं।\nII. कुछ कारें ट्रेनें हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 2,
      shortcutTrick: 'Cars ∩ Buses ≠ ∅ and Buses ⊂ Trains ⇒ Cars ∩ Trains ≠ ∅ (both directions true).',
      standardSolution:
        'Since some cars are buses and every bus is a train, those common car-buses are both cars and trains. Therefore both "Some trains are cars" (I) and "Some cars are trains" (II) definitely follow.',
    },
    {
      id: 'reas-31',
      subject: 'Syllogism',
      topic: 'Some + Some',
      difficulty: 'Moderate',
      questionEn:
        'Statements:\n1. Some tables are chairs.\n2. Some chairs are desks.\n\nConclusions:\nI. Some tables are desks.\nII. All desks are chairs.',
      questionHi:
        'कथन:\n1. कुछ मेजें कुर्सियाँ हैं।\n2. कुछ कुर्सियाँ डेस्क हैं।\n\nनिष्कर्ष:\nI. कुछ मेजें डेस्क हैं।\nII. सभी डेस्क कुर्सियाँ हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 3,
      shortcutTrick: 'Two "Some" statements never yield a definite conclusion between the outer terms.',
      standardSolution:
        'Tables and desks need not overlap at all (so I does not necessarily follow). Also, "Some chairs are desks" does not mean every desk is a chair (so II does not follow). Hence neither I nor II follows.',
    },
    {
      id: 'reas-32',
      subject: 'Syllogism',
      topic: 'Some + No (Some Not)',
      difficulty: 'Hard',
      questionEn:
        'Statements:\n1. Some doctors are singers.\n2. No singer is a dancer.\n\nConclusions:\nI. Some doctors are not dancers.\nII. All dancers are doctors.',
      questionHi:
        'कथन:\n1. कुछ डॉक्टर गायक हैं।\n2. कोई गायक नर्तक नहीं है।\n\nनिष्कर्ष:\nI. कुछ डॉक्टर नर्तक नहीं हैं।\nII. सभी नर्तक डॉक्टर हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 0,
      shortcutTrick: 'The doctors who are singers cannot be dancers → "Some doctors are not dancers" holds.',
      standardSolution:
        'From statement 1, there is at least one doctor who is also a singer. From statement 2, no singer is a dancer, so that doctor is definitely not a dancer — proving I. Statement 2 gives no requirement that dancers be doctors, so II does not follow.',
    },
    {
      id: 'reas-33',
      subject: 'Syllogism',
      topic: 'Three-Statement Chain',
      difficulty: 'Hard',
      questionEn:
        'Statements:\n1. All keys are locks.\n2. Some locks are doors.\n3. No door is a wall.\n\nConclusions:\nI. Some keys are doors.\nII. Some locks are not walls.',
      questionHi:
        'कथन:\n1. सभी चाबियाँ ताले हैं।\n2. कुछ ताले दरवाजे हैं।\n3. कोई दरवाजा दीवार नहीं है।\n\nनिष्कर्ष:\nI. कुछ चाबियाँ दरवाजे हैं।\nII. कुछ ताले दीवारें नहीं हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 1,
      shortcutTrick: 'Doors ∩ Locks ≠ ∅ and Doors ∩ Walls = ∅ ⇒ those lock-doors are not walls (Only II).',
      standardSolution:
        'Doors may overlap only the non-key part of Locks, so "Some keys are doors" (I) is not guaranteed. However, the portion of Locks that are Doors cannot be Walls (since No door is a wall), guaranteeing "Some locks are not walls" (II).',
    },
    {
      id: 'reas-34',
      subject: 'Syllogism',
      topic: 'Three-Statement (Both Follow)',
      difficulty: 'Hard',
      questionEn:
        'Statements:\n1. Some laptops are phones.\n2. All phones are gadgets.\n3. No gadget is a toy.\n\nConclusions:\nI. Some laptops are gadgets.\nII. Some laptops are not toys.',
      questionHi:
        'कथन:\n1. कुछ लैपटॉप फोन हैं।\n2. सभी फोन गैजेट हैं।\n3. कोई गैजेट खिलौना नहीं है।\n\nनिष्कर्ष:\nI. कुछ लैपटॉप गैजेट हैं।\nII. कुछ लैपटॉप खिलौने नहीं हैं।',
      optionsEn: [
        'Only I follows',
        'Only II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल I अनुसरण करता है',
        'केवल II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 2,
      shortcutTrick: 'Laptop-phones ⊂ Phones ⊂ Gadgets, and Gadgets ∩ Toys = ∅ ⇒ both I and II hold.',
      standardSolution:
        'Let x be a laptop that is also a phone (exists by statement 1). By statement 2, x is a gadget, proving I ("Some laptops are gadgets"). By statement 3, since no gadget is a toy, x cannot be a toy, proving II ("Some laptops are not toys"). Thus both I and II follow.',
    },

    // --- Blood Relations & Direction (8) ---
    {
      id: 'reas-35',
      subject: 'Blood Relations & Direction',
      topic: 'Pointing to a Photo',
      difficulty: 'Easy',
      questionEn:
        'Pointing to a photograph of a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?',
      questionHi:
        'एक पुरुष की तस्वीर की ओर इशारा करते हुए एक महिला ने कहा, "उसकी माँ मेरी माँ की इकलौती बेटी है।" वह महिला उस पुरुष से किस प्रकार संबंधित है?',
      optionsEn: ['Sister', 'Aunt', 'Grandmother', 'Mother'],
      optionsHi: ['बहन', 'चाची / बुआ', 'दादी / नानी', 'माँ'],
      correctIndex: 3,
      shortcutTrick: '"Only daughter of my mother" = the speaker herself → "His mother is me".',
      standardSolution:
        'Since the speaker is a woman, "the only daughter of my mother" refers uniquely to the woman herself. Substituting this back into her statement gives: "His mother is me." Therefore, the woman is the man’s mother.',
    },
    {
      id: 'reas-36',
      subject: 'Blood Relations & Direction',
      topic: 'Family Chain',
      difficulty: 'Moderate',
      questionEn: 'K is the daughter of M. M is the wife of N. N is the son of P. P is the mother of Q. How is K related to Q?',
      questionHi: 'K, M की पुत्री है। M, N की पत्नी है। N, P का पुत्र है। P, Q की माँ है। K का Q से क्या संबंध है?',
      optionsEn: ['Sister', 'Niece', 'Cousin', 'Aunt'],
      optionsHi: ['बहन', 'भतीजी', 'चचेरी बहन', 'बुआ'],
      correctIndex: 1,
      shortcutTrick: 'N and Q are siblings (both children of P), and K is N’s daughter → Niece.',
      standardSolution:
        'Since M is the wife of N, N is male and M is female. Both N and Q are children of P, so N is Q’s brother. K is the daughter of M and N, which makes K (female) the daughter of Q’s brother — i.e., Q’s niece.',
    },
    {
      id: 'reas-37',
      subject: 'Blood Relations & Direction',
      topic: 'Coded Blood Relations',
      difficulty: 'Hard',
      questionEn:
        'If "P + Q" means P is the father of Q, "P − Q" means P is the wife of Q, "P × Q" means P is the brother of Q, and "P ÷ Q" means P is the daughter of Q, then in "A × B + C ÷ D", how is A related to D?',
      questionHi:
        'यदि "P + Q" का अर्थ है P, Q का पिता है; "P − Q" का अर्थ है P, Q की पत्नी है; "P × Q" का अर्थ है P, Q का भाई है; और "P ÷ Q" का अर्थ है P, Q की पुत्री है, तो "A × B + C ÷ D" में A का D से क्या संबंध है?',
      optionsEn: ['Brother', 'Uncle', 'Brother-in-law', 'Father-in-law'],
      optionsHi: ['भाई', 'चाचा', 'जेठ / देवर', 'ससुर'],
      correctIndex: 2,
      shortcutTrick: 'B is father of C and C is daughter of D ⇒ D is B’s wife; A is B’s brother ⇒ Brother-in-law.',
      standardSolution:
        'Decode left to right:\n• A × B: A (male) is the brother of B.\n• B + C: B (male) is the father of C.\n• C ÷ D: C (female) is the daughter of D.\nSince B is C’s father and D is C’s other parent, D must be B’s wife. Therefore A (B’s brother) is D’s brother-in-law.',
    },
    {
      id: 'reas-38',
      subject: 'Blood Relations & Direction',
      topic: 'Coded Blood Relations II',
      difficulty: 'Moderate',
      questionEn:
        'If "X # Y" means X is the mother of Y, "X @ Y" means X is the son of Y, and "X $ Y" means X is the sister of Y, then in "K $ L @ M # N", how is K related to N?',
      questionHi:
        'यदि "X # Y" का अर्थ है X, Y की माँ है; "X @ Y" का अर्थ है X, Y का पुत्र है; और "X $ Y" का अर्थ है X, Y की बहन है, तो "K $ L @ M # N" में K का N से क्या संबंध है?',
      optionsEn: ['Sister', 'Mother', 'Aunt', 'Daughter'],
      optionsHi: ['बहन', 'माँ', 'चाची / मौसी', 'पुत्री'],
      correctIndex: 0,
      shortcutTrick: 'M is mother of N and L; K is sister of L ⇒ K is N’s sister.',
      standardSolution:
        'Decode from right to left:\n• M # N: M is the mother of N.\n• L @ M: L is the son of M (so L and N share mother M).\n• K $ L: K (female) is the sister of L (so K is also M’s daughter).\nAssuming distinct letters represent distinct people, K is the sister of N.',
    },
    {
      id: 'reas-39',
      subject: 'Blood Relations & Direction',
      topic: 'Shortest Distance',
      difficulty: 'Easy',
      questionEn:
        'Rohan walks 6 km North, then turns right and walks 8 km East. What is the shortest distance between his starting point and ending point?',
      questionHi:
        'रोहन 6 किमी उत्तर की ओर चलता है, फिर दाएं मुड़कर 8 किमी पूर्व की ओर चलता है। उसके प्रारंभिक और अंतिम बिंदु के बीच की न्यूनतम दूरी कितनी है?',
      optionsEn: ['14 km', '12 km', '9 km', '10 km'],
      optionsHi: ['14 किमी', '12 किमी', '9 किमी', '10 किमी'],
      correctIndex: 3,
      shortcutTrick: '6–8–10 Pythagorean triple: √(6² + 8²) = 10 km.',
      standardSolution:
        'North and East are perpendicular directions, forming a right-angled triangle with legs 6 km and 8 km. By the Pythagoras theorem, shortest distance = √(6² + 8²) = √(36 + 64) = √100 = 10 km.',
    },
    {
      id: 'reas-40',
      subject: 'Blood Relations & Direction',
      topic: 'Multi-Turn Distance',
      difficulty: 'Moderate',
      questionEn:
        'Priya walks 10 m East, turns right and walks 12 m, then turns right again and walks 5 m. What is her shortest distance from the starting point?',
      questionHi:
        'प्रिया 10 मीटर पूर्व चलती है, दाएं मुड़कर 12 मीटर चलती है, फिर से दाएं मुड़कर 5 मीटर चलती है। प्रारंभिक बिंदु से उसकी न्यूनतम दूरी क्या है?',
      optionsEn: ['15 m', '13 m', '17 m', '11 m'],
      optionsHi: ['15 मीटर', '13 मीटर', '17 मीटर', '11 मीटर'],
      correctIndex: 1,
      shortcutTrick: 'Net displacement: 5 m East, 12 m South → 5–12–13 triple = 13 m.',
      standardSolution:
        'Take the start as (0, 0):\n• 10 m East → (10, 0)\n• Right (South) 12 m → (10, −12)\n• Right (West) 5 m → (5, −12)\nShortest distance = √(5² + (−12)²) = √(25 + 144) = √169 = 13 m.',
    },
    {
      id: 'reas-41',
      subject: 'Blood Relations & Direction',
      topic: 'Shadow Direction',
      difficulty: 'Moderate',
      questionEn:
        'One morning after sunrise, Amit and Vijay were standing face to face talking. If Vijay’s shadow fell exactly to Amit’s right, which direction was Amit facing?',
      questionHi:
        'एक सुबह सूर्योदय के बाद अमित और विजय आमने-सामने खड़े होकर बात कर रहे थे। यदि विजय की परछाई ठीक अमित के दाएं पड़ रही थी, तो अमित का मुख किस दिशा में था?',
      optionsEn: ['North', 'East', 'West', 'South'],
      optionsHi: ['उत्तर', 'पूर्व', 'पश्चिम', 'दक्षिण'],
      correctIndex: 3,
      shortcutTrick: 'Morning shadow falls West. West is to Amit’s right ⇒ Amit faces South.',
      standardSolution:
        'In the morning, the Sun is in the East, so every shadow falls toward the West. Since Vijay’s shadow fell to Amit’s right, West is to Amit’s right-hand side. A person facing South has East on their left and West on their right; therefore Amit was facing South.',
    },
    {
      id: 'reas-42',
      subject: 'Blood Relations & Direction',
      topic: 'Turning Angles',
      difficulty: 'Easy',
      questionEn:
        'Kavita is facing North-West. She turns 90° clockwise, then 180° anticlockwise, and finally 45° clockwise. Which direction is she facing now?',
      questionHi:
        'कविता उत्तर-पश्चिम की ओर मुख करके खड़ी है। वह 90° दक्षिणावर्त मुड़ती है, फिर 180° वामावर्त और अंत में 45° दक्षिणावर्त मुड़ती है। अब उसका मुख किस दिशा में है?',
      optionsEn: ['West', 'North', 'South-West', 'South'],
      optionsHi: ['पश्चिम', 'उत्तर', 'दक्षिण-पश्चिम', 'दक्षिण'],
      correctIndex: 0,
      shortcutTrick: 'Net turn = +90° − 180° + 45° = −45° (anticlockwise from NW) → West.',
      standardSolution:
        'Combine clockwise (+) and anticlockwise (−) turns: +90° − 180° + 45° = −45° (i.e., 45° anticlockwise). Starting from North-West (315°), turning 45° anticlockwise gives 270°, which is due West.',
    },

    // --- Seating & Ranking (8) ---
    {
      id: 'reas-43',
      subject: 'Seating & Ranking',
      topic: 'Linear Row (5 People)',
      difficulty: 'Easy',
      questionEn:
        'Five friends A, B, C, D, and E sit in a straight row facing North. D sits at the extreme right end, B sits immediately to the left of D, A sits at the extreme left end, and E sits immediately to the right of A. Who sits in the exact middle?',
      questionHi:
        'पाँच मित्र A, B, C, D और E उत्तर की ओर मुख करके एक सीधी पंक्ति में बैठे हैं। D बिल्कुल दाएं छोर पर है, B, D के ठीक बाएं है, A बिल्कुल बाएं छोर पर है और E, A के ठीक दाएं है। ठीक बीच में कौन बैठा है?',
      optionsEn: ['E', 'B', 'C', 'D'],
      optionsHi: ['E', 'B', 'C', 'D'],
      correctIndex: 2,
      shortcutTrick: 'Unique order L→R: A – E – C – B – D → middle (3rd) is C.',
      standardSolution:
        'Assign positions 1 to 5 from left to right:\n• A at extreme left → seat 1\n• E immediately right of A → seat 2\n• D at extreme right → seat 5\n• B immediately left of D → seat 4\nOnly seat 3 remains for C. Order: A – E – C – B – D, so C sits in the exact middle.',
    },
    {
      id: 'reas-44',
      subject: 'Seating & Ranking',
      topic: 'Linear Row (6 People)',
      difficulty: 'Moderate',
      questionEn:
        'Six students P, Q, R, S, T, and U sit in a straight row facing North. P sits at one end of the row, Q sits immediately to the right of P, two students sit between P and R, S sits immediately to the left of R, and U is not an immediate neighbour of R. Who sits at the extreme right end?',
      questionHi:
        'छह विद्यार्थी P, Q, R, S, T और U उत्तर की ओर मुख करके एक पंक्ति में बैठे हैं। P एक छोर पर बैठा है, Q, P के ठीक दाएं है, P और R के बीच दो विद्यार्थी बैठे हैं, S, R के ठीक बाएं है और U, R का निकटतम पड़ोसी नहीं है। बिल्कुल दाएं छोर पर कौन बैठा है?',
      optionsEn: ['T', 'R', 'S', 'U'],
      optionsHi: ['T', 'R', 'S', 'U'],
      correctIndex: 3,
      shortcutTrick: 'Q right of P forces P at seat 1 → P – Q – S – R – T – U → right end is U.',
      standardSolution:
        'Since Q sits immediately to the right of P, P cannot be at seat 6; P must be at seat 1 and Q at seat 2. With two students (at seats 2 and 3) sitting between P (seat 1) and R, R is placed at seat 4. S immediately left of R is at seat 3. Seats 5 and 6 remain for T and U. Since U cannot sit next to R (seat 4), U takes seat 6 and T takes seat 5. Unique order: P – Q – S – R – T – U. Extreme right is U.',
    },
    {
      id: 'reas-45',
      subject: 'Seating & Ranking',
      topic: 'Circular Table (4 People)',
      difficulty: 'Easy',
      questionEn:
        'Four friends M, N, O, and P sit around a circular table facing the centre. O sits directly opposite to M, and P sits immediately to the right of M. Who sits immediately to the right of O?',
      questionHi:
        'चार मित्र M, N, O और P केंद्र की ओर मुख करके एक गोल मेज के चारों ओर बैठे हैं। O, M के ठीक विपरीत बैठा है और P, M के ठीक दाएं बैठा है। O के ठीक दाएं कौन बैठा है?',
      optionsEn: ['N', 'P', 'M', 'Cannot be determined'],
      optionsHi: ['N', 'P', 'M', 'निर्धारित नहीं किया जा सकता'],
      correctIndex: 0,
      shortcutTrick: 'Facing centre: M(6 o’clock), P(3), O(12), N(9) → right of O is N.',
      standardSolution:
        'Place M at 6 o’clock facing the centre. Opposite to M is O at 12 o’clock. Facing the centre, M’s immediate right is 3 o’clock, so P sits at 3 o’clock. The remaining seat (9 o’clock) belongs to N. Now look from O at 12 o’clock facing down toward the centre: O’s immediate right is 9 o’clock, which is N.',
    },
    {
      id: 'reas-46',
      subject: 'Seating & Ranking',
      topic: 'Circular Table (6 People)',
      difficulty: 'Hard',
      questionEn:
        'Six friends A, B, C, D, E, and F sit around a circular table facing the centre. A sits opposite to D, B sits immediately to the right of A, E sits immediately to the left of D, and F is not an immediate neighbour of A. Who sits directly opposite to B?',
      questionHi:
        'छह मित्र A, B, C, D, E और F केंद्र की ओर मुख करके एक गोल मेज के चारों ओर बैठे हैं। A, D के विपरीत बैठा है, B, A के ठीक दाएं है, E, D के ठीक बाएं है और F, A का निकटतम पड़ोसी नहीं है। B के ठीक विपरीत कौन बैठा है?',
      optionsEn: ['E', 'F', 'C', 'D'],
      optionsHi: ['E', 'F', 'C', 'D'],
      correctIndex: 1,
      shortcutTrick: 'CCW order facing centre: A – B – E – D – F – C → opposite B is F.',
      standardSolution:
        'Number seats 0–5 counter-clockwise so that facing the centre, right(i) = (i+1) mod 6 and left(i) = (i−1) mod 6. Fix A at 0:\n• D opposite A → seat 3.\n• B immediately right of A → seat 1.\n• E immediately left of D → seat 2.\nSeats 4 and 5 remain for C and F. Since F is not adjacent to A (seat 0), F cannot take seat 5; thus F is at seat 4 and C is at seat 5. Directly opposite B (seat 1) is seat 4, which is F.',
    },
    {
      id: 'reas-47',
      subject: 'Seating & Ranking',
      topic: 'Circular Table (5 People)',
      difficulty: 'Hard',
      questionEn:
        'Five friends J, K, L, M, and N sit around a circular table facing the centre. K sits immediately to the right of J, L sits second to the left of J, and M does not sit next to K. Who sits between K and L (adjacent to both)?',
      questionHi:
        'पाँच मित्र J, K, L, M और N केंद्र की ओर मुख करके एक गोल मेज के चारों ओर बैठे हैं। K, J के ठीक दाएं है, L, J के बाएं से दूसरे स्थान पर है और M, K के बगल में नहीं बैठा है। K और L के ठीक बीच (दोनों का पड़ोसी) कौन बैठा है?',
      optionsEn: ['J', 'M', 'K', 'N'],
      optionsHi: ['J', 'M', 'K', 'N'],
      correctIndex: 3,
      shortcutTrick: 'CCW facing centre: J – K – N – L – M → between K and L is N.',
      standardSolution:
        'Number seats 0–4 counter-clockwise (facing centre: right is +1, left is −1 mod 5). Fix J at 0:\n• K immediately right of J → seat 1.\n• L second to the left of J → seat 3.\nSeats 2 and 4 remain for M and N. Since M cannot sit next to K (seat 1), M cannot take seat 2, so M is at seat 4 and N is at seat 2. Thus N sits directly between K (seat 1) and L (seat 3).',
    },
    {
      id: 'reas-48',
      subject: 'Seating & Ranking',
      topic: 'Row Rank Formula',
      difficulty: 'Easy',
      questionEn:
        'In a row of students facing North, Rahul is 14th from the left end and 19th from the right end. How many students are there in the row?',
      questionHi:
        'उत्तर की ओर मुख किए विद्यार्थियों की एक पंक्ति में राहुल बाएं छोर से 14वें और दाएं छोर से 19वें स्थान पर है। पंक्ति में कुल कितने विद्यार्थी हैं?',
      optionsEn: ['31', '33', '32', '34'],
      optionsHi: ['31', '33', '32', '34'],
      correctIndex: 2,
      shortcutTrick: 'Total = L + R − 1 = 14 + 19 − 1 = 32.',
      standardSolution:
        'Because Rahul is counted in both ranks (once from the left and once from the right), subtract 1 to avoid double-counting: Total = L + R − 1 = 14 + 19 − 1 = 32 students.',
    },
    {
      id: 'reas-49',
      subject: 'Seating & Ranking',
      topic: 'Opposite Rank',
      difficulty: 'Moderate',
      questionEn: 'In a class of 45 students, Neha ranks 16th from the top. What is her rank from the bottom?',
      questionHi: '45 विद्यार्थियों की एक कक्षा में नेहा ऊपर से 16वें स्थान पर है। नीचे से उसका स्थान क्या होगा?',
      optionsEn: ['29th', '30th', '31st', '28th'],
      optionsHi: ['29वाँ', '30वाँ', '31वाँ', '28वाँ'],
      correctIndex: 1,
      shortcutTrick: 'Bottom = Total − Top + 1 = 45 − 16 + 1 = 30th.',
      standardSolution:
        'Using Total = Top + Bottom − 1, we get Bottom = Total − Top + 1 = 45 − 16 + 1 = 30th from the bottom.',
    },
    {
      id: 'reas-50',
      subject: 'Seating & Ranking',
      topic: 'Position Swap Ranking',
      difficulty: 'Hard',
      questionEn:
        'In a row of boys facing North, Arun is 11th from the left and Deepak is 15th from the right. When they interchange their positions, Arun becomes 20th from the left. What is the total number of boys in the row?',
      questionHi:
        'उत्तर की ओर मुख किए लड़कों की एक पंक्ति में अरुण बाएं से 11वें और दीपक दाएं से 15वें स्थान पर है। जब वे आपस में स्थान बदलते हैं, तो अरुण बाएं से 20वें स्थान पर आ जाता है। पंक्ति में कुल कितने लड़के हैं?',
      optionsEn: ['34', '35', '36', '30'],
      optionsHi: ['34', '35', '36', '30'],
      correctIndex: 0,
      shortcutTrick: 'Total = (Arun’s new L + Deepak’s old R) − 1 = 20 + 15 − 1 = 34.',
      standardSolution:
        'After swapping, Arun occupies Deepak’s original seat. Therefore, that single seat is both 20th from the left (Arun’s new rank) and 15th from the right (Deepak’s original rank). Total = L + R − 1 = 20 + 15 − 1 = 34 boys.',
    },
  ],
};
