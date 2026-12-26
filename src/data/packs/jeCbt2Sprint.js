export const jeCbt2SprintPack = {
  id: 'pack-je-cbt2-sprint',
  titleEn: 'RRB JE CBT-II Sprint',
  titleHi: 'RRB JE CBT-II स्प्रिंट',
  subtitleEn: 'Electronics, Computers, Physics/Chemistry, Environment & Static GK',
  subtitleHi: 'इलेक्ट्रॉनिक्स, कंप्यूटर, भौतिकी/रसायन, पर्यावरण और स्टैटिक जीके',
  examTag: 'RRB JE',
  difficulty: 'Moderate',
  defaultDurationMin: 40,
  defaultNegativeMark: 1 / 3,
  descriptionEn:
    '50 real RRB JE CBT-II & technical basics questions covering diodes, logic gates, networking, OS, SI units, environment protocols & GK.',
  descriptionHi:
    'डायोड, लॉजिक गेट, नेटवर्किंग, ऑपरेटिंग सिस्टम, SI मात्रक, पर्यावरण प्रोटोकॉल और जीके के 50 महत्वपूर्ण प्रश्न।',
  questions: [
    // --- Basic Electronics (12) ---
    {
      id: 'je-01',
      subject: 'Basic Electronics',
      topic: 'PN Junction Diode',
      difficulty: 'Easy',
      questionEn:
        'What is the approximate forward barrier potential (cut-in voltage) of a silicon PN junction diode at room temperature (300 K)?',
      questionHi:
        'कमरे के तापमान (300 K) पर सिलिकॉन PN जंक्शन डायोड का अनुमानित फॉरवर्ड बैरियर पोटेंशियल (कट-इन वोल्टेज) कितना होता है?',
      optionsEn: ['0.3 V', '0.7 V', '1.1 V', '1.8 V'],
      optionsHi: ['0.3 V', '0.7 V', '1.1 V', '1.8 V'],
      correctIndex: 1,
      shortcutTrick: 'Remember Si = 0.7 V and Ge = 0.3 V (Silicon is higher by 0.4 V).',
      standardSolution:
        'At room temperature (300 K), a silicon PN junction diode has a barrier potential (knee/cut-in voltage) of about 0.7 V due to its wider energy band gap (1.1 eV). By comparison, germanium (band gap 0.7 eV) has a cut-in voltage of about 0.3 V.',
    },
    {
      id: 'je-02',
      subject: 'Basic Electronics',
      topic: 'Zener Diode',
      difficulty: 'Easy',
      questionEn:
        'When used as a voltage regulator, a Zener diode is designed to operate in which region?',
      questionHi:
        'वोल्टेज रेगुलेटर के रूप में उपयोग किए जाने पर ज़ेनर डायोड को किस क्षेत्र में संचालित करने के लिए डिज़ाइन किया जाता है?',
      optionsEn: [
        'Forward bias region',
        'Cut-off region',
        'Saturation region',
        'Reverse breakdown region',
      ],
      optionsHi: [
        'फॉरवर्ड बायस क्षेत्र',
        'कट-ऑफ क्षेत्र',
        'सैचुरेशन क्षेत्र',
        'रिवर्स ब्रेकडाउन क्षेत्र',
      ],
      correctIndex: 3,
      shortcutTrick: 'Zener = Voltage Regulator = Reverse Breakdown (constant Vz across varying current).',
      standardSolution:
        'A heavily doped Zener diode is connected in reverse bias across the load. Once the reverse voltage reaches the Zener breakdown voltage (Vz), the voltage across the diode remains nearly constant even as reverse current changes widely, making it ideal for voltage regulation.',
    },
    {
      id: 'je-03',
      subject: 'Basic Electronics',
      topic: 'BJT',
      difficulty: 'Moderate',
      questionEn:
        'A bipolar junction transistor (BJT) operating in active mode has a common-base current gain (α) of 0.98. What is its common-emitter current gain (β)?',
      questionHi:
        'एक्टिव मोड में कार्यरत एक बाइपोलर जंक्शन ट्रांजिस्टर (BJT) का कॉमन-बेस करंट गेन (α) 0.98 है। इसका कॉमन-एमीटर करंट गेन (β) कितना होगा?',
      optionsEn: ['49', '50', '98', '0.98'],
      optionsHi: ['49', '50', '98', '0.98'],
      correctIndex: 0,
      shortcutTrick: 'β = α ÷ (1 − α) = 0.98 ÷ 0.02 = 49.',
      standardSolution:
        'The relation between common-emitter current gain (β) and common-base current gain (α) is:\nβ = α / (1 − α)\nSubstituting α = 0.98:\nβ = 0.98 / (1 − 0.98) = 0.98 / 0.02 = 49.',
    },
    {
      id: 'je-04',
      subject: 'Basic Electronics',
      topic: 'MOSFET',
      difficulty: 'Moderate',
      questionEn:
        'Which key electrical characteristic distinguishes a MOSFET from a BJT?',
      questionHi:
        'कौन-सा मुख्य विद्युत गुण MOSFET को BJT से अलग करता है?',
      optionsEn: [
        'It is current-controlled with low input impedance',
        'It requires continuous steady gate current to stay turned on',
        'It is voltage-controlled with very high input impedance',
        'It has only two terminals like a standard diode',
      ],
      optionsHi: [
        'यह कम इनपुट प्रतिबाधा वाला धारा-नियंत्रित उपकरण है',
        'चालू रहने के लिए इसे निरंतर गेट धारा की आवश्यकता होती है',
        'यह बहुत उच्च इनपुट प्रतिबाधा वाला वोल्टेज-नियंत्रित उपकरण है',
        'इसमें साधारण डायोड की तरह केवल दो टर्मिनल होते हैं',
      ],
      correctIndex: 2,
      shortcutTrick: 'MOSFET gate has SiO₂ insulation → practically zero gate current → voltage-controlled & high Z_in.',
      standardSolution:
        'In a MOSFET, the gate terminal is electrically insulated from the semiconductor channel by a thin silicon dioxide (SiO₂) layer. As a result, it draws negligible steady-state gate current, gives very high input impedance, and is a voltage-controlled device, unlike the current-controlled BJT.',
    },
    {
      id: 'je-05',
      subject: 'Basic Electronics',
      topic: 'Op-Amp',
      difficulty: 'Moderate',
      questionEn:
        'For an ideal inverting operational amplifier (Op-Amp) with input resistor R₁ = 10 kΩ and feedback resistor Rf = 50 kΩ, what is the closed-loop voltage gain?',
      questionHi:
        'एक आदर्श इन्वर्टिंग ऑपरेशनल एम्पलीफायर (Op-Amp) में इनपुट प्रतिरोध R₁ = 10 kΩ और फीडबैक प्रतिरोध Rf = 50 kΩ है। इसका क्लोज्ड-लूप वोल्टेज गेन क्या होगा?',
      optionsEn: ['+5', '+6', '−5', '−6'],
      optionsHi: ['+5', '+6', '−5', '−6'],
      correctIndex: 2,
      shortcutTrick: 'Inverting gain = −Rf ÷ R₁ = −50 ÷ 10 = −5 (non-inverting adds 1 to give +6).',
      standardSolution:
        'For an ideal inverting Op-Amp configuration, the closed-loop voltage gain is:\nAv = −Rf / R₁\nSubstituting Rf = 50 kΩ and R₁ = 10 kΩ:\nAv = −50 / 10 = −5.\nThe negative sign indicates a 180° phase shift between input and output.',
    },
    {
      id: 'je-06',
      subject: 'Basic Electronics',
      topic: 'Logic Gates',
      difficulty: 'Easy',
      questionEn:
        'Which pair of digital logic gates is known as "universal gates" because any Boolean function can be realized using only one type?',
      questionHi:
        'डिजिटल लॉजिक गेट के किस युग्म को "यूनिवर्सल गेट" कहा जाता है क्योंकि केवल एक ही प्रकार के गेट से कोई भी बूलियन फलन बनाया जा सकता है?',
      optionsEn: [
        'NAND and NOR',
        'AND and OR',
        'XOR and XNOR',
        'NOT and AND',
      ],
      optionsHi: [
        'NAND और NOR',
        'AND और OR',
        'XOR और XNOR',
        'NOT और AND',
      ],
      correctIndex: 0,
      shortcutTrick: 'Both universal gates start with N: NAND and NOR.',
      standardSolution:
        'NAND and NOR gates are called universal gates because the basic gates (NOT, AND, OR) and any complex combinational or sequential logic circuit can be constructed using only NAND gates or only NOR gates.',
    },
    {
      id: 'je-07',
      subject: 'Basic Electronics',
      topic: 'Boolean Algebra',
      difficulty: 'Moderate',
      questionEn:
        "According to De Morgan's first theorem in Boolean algebra, the complement of a sum (A + B)' is equal to which expression?",
      questionHi:
        "बूलियन बीजगणित में डी मॉर्गन के प्रथम प्रमेय के अनुसार, योग का पूरक (A + B)' किस व्यंजक के बराबर होता है?",
      optionsEn: ["A' + B'", 'A · B', "(A · B)'", "A' · B'"],
      optionsHi: ["A' + B'", 'A · B', "(A · B)'", "A' · B'"],
      correctIndex: 3,
      shortcutTrick: 'Break the bar, change the sign: (+) becomes (·), so (A + B)\' = A\' · B\'.',
      standardSolution:
        "De Morgan's two theorems state:\n1. (A + B)' = A' · B' (a NOR gate equals a bubbled-input AND gate).\n2. (A · B)' = A' + B' (a NAND gate equals a bubbled-input OR gate).\nTherefore, (A + B)' = A' · B'.",
    },
    {
      id: 'je-08',
      subject: 'Basic Electronics',
      topic: "Ohm's & Kirchhoff's Laws",
      difficulty: 'Moderate',
      questionEn:
        'Three resistors of 6 Ω, 12 Ω, and 4 Ω are connected in parallel across a 12 V DC supply. What is the total current drawn from the supply?',
      questionHi:
        '6 Ω, 12 Ω और 4 Ω के तीन प्रतिरोधक 12 V DC सप्लाई के समानांतर (पैरेलल) जोड़े गए हैं। सप्लाई से ली जाने वाली कुल धारा कितनी होगी?',
      optionsEn: ['3 A', '6 A', '4 A', '2 A'],
      optionsHi: ['3 A', '6 A', '4 A', '2 A'],
      correctIndex: 1,
      shortcutTrick: 'KCL shortcut: sum branch currents = 12/6 + 12/12 + 12/4 = 2 + 1 + 3 = 6 A.',
      standardSolution:
        'Step 1: Find equivalent parallel resistance:\n1/Req = 1/6 + 1/12 + 1/4 = (2 + 1 + 3)/12 = 6/12 = 1/2\nReq = 2 Ω.\nStep 2: Apply Ohm\'s Law:\nI = V / Req = 12 V / 2 Ω = 6 A.\n(Using KCL directly: I = 2 A + 1 A + 3 A = 6 A.)',
    },
    {
      id: 'je-09',
      subject: 'Basic Electronics',
      topic: 'Transformers',
      difficulty: 'Moderate',
      questionEn:
        'An ideal step-down transformer has 1,000 turns on its primary winding and 200 turns on its secondary winding. If 240 V AC is applied to the primary, what is the secondary voltage?',
      questionHi:
        'एक आदर्श स्टेप-डाउन ट्रांसफार्मर की प्राइमरी वाइंडिंग में 1,000 फेरे और सेकेंडरी वाइंडिंग में 200 फेरे हैं। यदि प्राइमरी पर 240 V AC दिया जाए, तो सेकेंडरी वोल्टेज कितना होगा?',
      optionsEn: ['48 V', '60 V', '120 V', '1,200 V'],
      optionsHi: ['48 V', '60 V', '120 V', '1,200 V'],
      correctIndex: 0,
      shortcutTrick: 'Turns drop by 5× (1000 → 200), so voltage drops by 5×: 240 ÷ 5 = 48 V.',
      standardSolution:
        'For an ideal transformer, voltage is directly proportional to the number of turns:\nVs / Vp = Ns / Np\nVs = 240 × (200 / 1000) = 240 × 0.2 = 48 V.',
    },
    {
      id: 'je-10',
      subject: 'Basic Electronics',
      topic: 'AC Fundamentals',
      difficulty: 'Easy',
      questionEn:
        'If a pure sinusoidal AC voltage has a peak value (Vm) of 100√2 V, what is its RMS (root mean square) value?',
      questionHi:
        'यदि किसी शुद्ध ज्यावक्रीय (साइनसॉइडल) AC वोल्टेज का शिखर मान (Vm) 100√2 V है, तो इसका RMS (वर्ग माध्य मूल) मान क्या होगा?',
      optionsEn: ['50 V', '70.7 V', '100 V', '200 V'],
      optionsHi: ['50 V', '70.7 V', '100 V', '200 V'],
      correctIndex: 2,
      shortcutTrick: 'For sine wave, V_rms = V_m ÷ √2, so √2 cancels immediately → 100 V.',
      standardSolution:
        'For a sinusoidal alternating waveform, the RMS value is related to the peak value by:\nVrms = Vm / √2\nSubstituting Vm = 100√2 V:\nVrms = (100√2) / √2 = 100 V.',
    },
    {
      id: 'je-11',
      subject: 'Basic Electronics',
      topic: 'Inductive Reactance',
      difficulty: 'Hard',
      questionEn:
        'A pure 100 mH inductor is connected across a 50 Hz AC supply. What is its inductive reactance XL? (Take π = 3.14)',
      questionHi:
        'एक शुद्ध 100 mH इंडक्टर को 50 Hz AC सप्लाई से जोड़ा जाता है। इसका इंडक्टिव रिएक्टेंस XL कितना होगा? (π = 3.14 लें)',
      optionsEn: ['3.14 Ω', '15.7 Ω', '62.8 Ω', '31.4 Ω'],
      optionsHi: ['3.14 Ω', '15.7 Ω', '62.8 Ω', '31.4 Ω'],
      correctIndex: 3,
      shortcutTrick: '2 × 50 × 0.1 = 10; multiply by π (3.14) → 31.4 Ω.',
      standardSolution:
        'Convert inductance to henries: L = 100 mH = 0.1 H.\nInductive reactance is given by:\nXL = 2πfL = 2 × 3.14 × 50 × 0.1 = 31.4 Ω.\n(For comparison, capacitive reactance is XC = 1 / (2πfC).)',
    },
    {
      id: 'je-12',
      subject: 'Basic Electronics',
      topic: 'Rectifiers & LED',
      difficulty: 'Easy',
      questionEn:
        'What is the approximate ripple factor of a standard single-phase full-wave rectifier (bridge or center-tapped) without a filter?',
      questionHi:
        'बिना फिल्टर वाले एक सामान्य सिंगल-फेज फुल-वेव रेक्टिफायर (ब्रिज या सेंटर-टैप्ड) का अनुमानित रिपल फैक्टर कितना होता है?',
      optionsEn: ['0.48', '0.81', '1.11', '1.21'],
      optionsHi: ['0.48', '0.81', '1.11', '1.21'],
      correctIndex: 0,
      shortcutTrick: 'Memorize the rectifier pair: Half-wave = 1.21, Full-wave = 0.48 (max efficiency: 40.6% vs 81.2%).',
      standardSolution:
        'Ripple factor γ = √(Form Factor² − 1). For a full-wave rectifier, the form factor is π / (2√2) ≈ 1.1107.\nThus γ = √(π²/8 − 1) ≈ 0.483 (commonly rounded to 0.48 or 0.482 in textbooks). By comparison, a half-wave rectifier has a ripple factor of 1.21.',
    },

    // --- Computer Fundamentals (12) ---
    {
      id: 'je-13',
      subject: 'Computer Fundamentals',
      topic: 'CPU & Registers',
      difficulty: 'Easy',
      questionEn:
        'Which CPU register always holds the memory address of the next instruction to be fetched and executed?',
      questionHi:
        'कौन-सा CPU रजिस्टर हमेशा अगले निष्पादित किए जाने वाले निर्देश (इंस्ट्रक्शन) का मेमोरी पता रखता है?',
      optionsEn: [
        'Accumulator (AC)',
        'Instruction Register (IR)',
        'Program Counter (PC)',
        'Memory Data Register (MDR)',
      ],
      optionsHi: [
        'एक्युमुलेटर (AC)',
        'इंस्ट्रक्शन रजिस्टर (IR)',
        'प्रोग्राम काउंटर (PC)',
        'मेमोरी डेटा रजिस्टर (MDR)',
      ],
      correctIndex: 2,
      shortcutTrick: 'PC points to the next instruction address; IR holds the current instruction itself.',
      standardSolution:
        'The Program Counter (PC) keeps track of the memory address of the next instruction to fetch during the fetch-decode-execute cycle and increments automatically. The Instruction Register (IR) stores the instruction currently being decoded, while the Accumulator (AC) holds intermediate ALU results.',
    },
    {
      id: 'je-14',
      subject: 'Computer Fundamentals',
      topic: 'RAM & Cache Memory',
      difficulty: 'Easy',
      questionEn:
        'Which type of memory is typically used to construct CPU cache because it is faster and does not need periodic refreshing?',
      questionHi:
        'CPU कैश मेमोरी बनाने के लिए सामान्यतः किस प्रकार की मेमोरी का उपयोग किया जाता है क्योंकि यह तेज होती है और इसे बार-बार रिफ्रेश करने की आवश्यकता नहीं होती?',
      optionsEn: [
        'DRAM (Dynamic RAM)',
        'SRAM (Static RAM)',
        'EEPROM',
        'Optical ROM',
      ],
      optionsHi: [
        'DRAM (डायनामिक RAM)',
        'SRAM (स्टैटिक RAM)',
        'EEPROM',
        'ऑप्टिकल ROM',
      ],
      correctIndex: 1,
      shortcutTrick: 'SRAM = Flip-flops = Fast, no refresh (Cache); DRAM = Capacitors = Needs refresh (Main RAM).',
      standardSolution:
        'Static RAM (SRAM) stores each bit using a bistable transistor latch (flip-flop circuit), so it retains data as long as power is supplied without refresh cycles and offers very low latency. Dynamic RAM (DRAM) stores charge in tiny capacitors that leak and must be refreshed continuously.',
    },
    {
      id: 'je-15',
      subject: 'Computer Fundamentals',
      topic: 'OSI Model',
      difficulty: 'Easy',
      questionEn:
        'At which layer of the 7-layer OSI model does a standard IP router operate to forward packets across different networks?',
      questionHi:
        'विभिन्न नेटवर्कों के बीच पैकेट भेजने के लिए एक सामान्य IP राउटर 7-स्तरीय OSI मॉडल की किस परत (लेयर) पर कार्य करता है?',
      optionsEn: [
        'Layer 1 — Physical Layer',
        'Layer 2 — Data Link Layer',
        'Layer 4 — Transport Layer',
        'Layer 3 — Network Layer',
      ],
      optionsHi: [
        'लेयर 1 — फिजिकल लेयर',
        'लेयर 2 — डेटा लिंक लेयर',
        'लेयर 4 — ट्रांसपोर्ट लेयर',
        'लेयर 3 — नेटवर्क लेयर',
      ],
      correctIndex: 3,
      shortcutTrick: 'Hub/Repeater = L1, Switch/Bridge = L2 (MAC), Router = L3 (IP).',
      standardSolution:
        'A router examines destination IP (logical) addresses and determines the best path between separate networks, which is the core responsibility of Layer 3 (Network Layer) in the OSI model.',
    },
    {
      id: 'je-16',
      subject: 'Computer Fundamentals',
      topic: 'TCP/IP Protocols',
      difficulty: 'Moderate',
      questionEn:
        'Which protocol operates at the Transport layer as a connection-oriented protocol ensuring reliable, ordered delivery using acknowledgements?',
      questionHi:
        'ट्रांसपोर्ट लेयर पर कौन-सा कनेक्शन-ओरिएंटेड प्रोटोकॉल एक्नॉलेजमेंट का उपयोग करके विश्वसनीय और क्रमबद्ध डेटा डिलीवरी सुनिश्चित करता है?',
      optionsEn: ['TCP', 'UDP', 'IP', 'ICMP'],
      optionsHi: ['TCP', 'UDP', 'IP', 'ICMP'],
      correctIndex: 0,
      shortcutTrick: 'TCP = Reliable (3-way handshake, ACKs); UDP = Fast, connectionless, best-effort.',
      standardSolution:
        'TCP (Transmission Control Protocol) establishes a logical connection via a three-way handshake (SYN, SYN-ACK, ACK), numbers segments, requests retransmission of lost packets, and delivers bytes in order. UDP is connectionless, while IP and ICMP operate at the Network/Internet layer.',
    },
    {
      id: 'je-17',
      subject: 'Computer Fundamentals',
      topic: 'Network Port Numbers',
      difficulty: 'Moderate',
      questionEn:
        'Which option correctly lists the standard default port numbers for HTTP, HTTPS, DNS, and SMTP?',
      questionHi:
        'निम्न में से कौन-सा विकल्प HTTP, HTTPS, DNS और SMTP के मानक डिफ़ॉल्ट पोर्ट नंबरों को सही ढंग से दर्शाता है?',
      optionsEn: [
        'HTTP: 25, HTTPS: 443, DNS: 53, SMTP: 80',
        'HTTP: 80, HTTPS: 443, DNS: 53, SMTP: 25',
        'HTTP: 80, HTTPS: 8080, DNS: 21, SMTP: 110',
        'HTTP: 443, HTTPS: 80, DNS: 23, SMTP: 25',
      ],
      optionsHi: [
        'HTTP: 25, HTTPS: 443, DNS: 53, SMTP: 80',
        'HTTP: 80, HTTPS: 443, DNS: 53, SMTP: 25',
        'HTTP: 80, HTTPS: 8080, DNS: 21, SMTP: 110',
        'HTTP: 443, HTTPS: 80, DNS: 23, SMTP: 25',
      ],
      correctIndex: 1,
      shortcutTrick: 'Anchor on HTTP = 80, HTTPS = 443, DNS = 53, SMTP = 25 (FTP = 21, Telnet = 23, POP3 = 110).',
      standardSolution:
        'Well-known IANA default port assignments are:\n• HTTP (unencrypted web): port 80\n• HTTPS (encrypted web): port 443\n• DNS (domain name lookup): port 53 (UDP/TCP)\n• SMTP (outgoing email): port 25.',
    },
    {
      id: 'je-18',
      subject: 'Computer Fundamentals',
      topic: 'DBMS & SQL Keys',
      difficulty: 'Moderate',
      questionEn:
        'In a relational database management system (DBMS), what is a Foreign Key?',
      questionHi:
        'रिलेशनल डेटाबेस मैनेजमेंट सिस्टम (DBMS) में फॉरेन की (Foreign Key) क्या होती है?',
      optionsEn: [
        'A key used strictly for encrypting database backups',
        'A field that can contain only auto-incremented numbers',
        'A temporary index dropped automatically after each query',
        'A column that references the Primary Key of another table',
      ],
      optionsHi: [
        'केवल डेटाबेस बैकअप को एन्क्रिप्ट करने के लिए उपयोग की जाने वाली कुंजी',
        'एक फील्ड जिसमें केवल स्वतः बढ़ने वाली संख्याएँ हो सकती हैं',
        'एक अस्थायी इंडेक्स जो हर क्वेरी के बाद अपने आप हट जाता है',
        'एक कॉलम जो किसी अन्य तालिका की प्राइमरी की को संदर्भित करता है',
      ],
      correctIndex: 3,
      shortcutTrick: 'Foreign Key links child table → parent table Primary Key (enforces referential integrity).',
      standardSolution:
        'A Foreign Key is one or more attributes in a child table whose values must match the Primary Key (or a unique candidate key) in a referenced parent table. It establishes table relationships and enforces referential integrity across the database.',
    },
    {
      id: 'je-19',
      subject: 'Computer Fundamentals',
      topic: 'Binary & Hex Conversion',
      difficulty: 'Moderate',
      questionEn:
        'What is the hexadecimal equivalent of the 8-bit binary number (10111010)₂?',
      questionHi:
        '8-बिट बाइनरी संख्या (10111010)₂ का हेक्साडेसिमल (षोडश आधारी) समतुल्य क्या है?',
      optionsEn: ['AB', 'B8', 'BA', 'CA'],
      optionsHi: ['AB', 'B8', 'BA', 'CA'],
      correctIndex: 2,
      shortcutTrick: 'Split into 4-bit nibbles: 1011 = 11 (B) and 1010 = 10 (A) → BA.',
      standardSolution:
        'Group the binary digits into 4-bit nibbles from right to left:\n• Left nibble: 1011₂ = 8 + 0 + 2 + 1 = 11₁₀ = B₁₆\n• Right nibble: 1010₂ = 8 + 0 + 2 + 0 = 10₁₀ = A₁₆\nTherefore, (10111010)₂ = (BA)₁₆ (decimal 186).',
    },
    {
      id: 'je-20',
      subject: 'Computer Fundamentals',
      topic: 'Cybersecurity Basics',
      difficulty: 'Moderate',
      questionEn:
        'Which statement accurately distinguishes symmetric encryption from asymmetric encryption in cybersecurity?',
      questionHi:
        'साइबर सुरक्षा में कौन-सा कथन सिमेट्रिक एन्क्रिप्शन और एसिमेट्रिक एन्क्रिप्शन के बीच सही अंतर बताता है?',
      optionsEn: [
        'Symmetric uses one shared secret key; asymmetric uses a public and private key pair',
        'Symmetric uses a public and private key pair; asymmetric uses no key',
        'Both encryption methods strictly use the sender IP address as the key',
        'Asymmetric encryption is faster and always used to encrypt large hard drives',
      ],
      optionsHi: [
        'सिमेट्रिक में एक साझा गुप्त कुंजी होती है; एसिमेट्रिक में पब्लिक और प्राइवेट कुंजी का जोड़ा होता है',
        'सिमेट्रिक में पब्लिक-प्राइवेट जोड़ा होता है; एसिमेट्रिक में कोई कुंजी नहीं होती',
        'दोनों विधियाँ हमेशा प्रेषक के IP पते को कुंजी के रूप में उपयोग करती हैं',
        'एसिमेट्रिक एन्क्रिप्शन तेज होता है और बड़ी हार्ड ड्राइव के लिए हमेशा उपयोग होता है',
      ],
      correctIndex: 0,
      shortcutTrick: 'Symmetric = Same key (AES); Asymmetric = A pair of keys — Public + Private (RSA).',
      standardSolution:
        'Symmetric encryption (e.g., AES) uses the exact same secret key for both encryption and decryption, making it fast for bulk data but requiring secure key exchange. Asymmetric encryption (e.g., RSA) uses a mathematically linked pair: a public key (shared openly) and a private key (kept secret).',
    },
    {
      id: 'je-21',
      subject: 'Computer Fundamentals',
      topic: 'OS Deadlock',
      difficulty: 'Moderate',
      questionEn:
        'Which of the following is NOT one of the four Coffman necessary conditions for a deadlock to occur in an operating system?',
      questionHi:
        'ऑपरेटिंग सिस्टम में डेडलॉक उत्पन्न होने के लिए कॉफ़मैन की चार आवश्यक शर्तों में से कौन-सी शामिल नहीं है?',
      optionsEn: [
        'Mutual Exclusion',
        'Hold and Wait',
        'Circular Wait',
        'Preemption',
      ],
      optionsHi: [
        'म्यूचुअल एक्सक्लूजन',
        'होल्ड एंड वेट',
        'सर्कुलर वेट',
        'प्रिएम्प्शन (बलपूर्वक संसाधन छीनना)',
      ],
      correctIndex: 3,
      shortcutTrick: 'Deadlock needs "NO Preemption" — allowing Preemption actually breaks deadlock.',
      standardSolution:
        'The four Coffman necessary conditions for deadlock are: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait. Preemption (forcibly reclaiming a resource from a process) breaks the "No Preemption" condition and prevents deadlock.',
    },
    {
      id: 'je-22',
      subject: 'Computer Fundamentals',
      topic: 'OS CPU Scheduling',
      difficulty: 'Hard',
      questionEn:
        'Which CPU scheduling algorithm is well known for causing the "convoy effect," where short processes wait behind one long CPU-bound process?',
      questionHi:
        'कौन-सा CPU शेड्यूलिंग एल्गोरिथ्म "कॉन्वॉय इफेक्ट" के लिए जाना जाता है, जहाँ छोटे प्रोसेस एक लंबे CPU-बाउंड प्रोसेस के पीछे फँस जाते हैं?',
      optionsEn: [
        'Round Robin (RR)',
        'First-Come, First-Served (FCFS)',
        'Shortest Remaining Time First (SRTF)',
        'Priority Preemptive Scheduling',
      ],
      optionsHi: [
        'राउंड रॉबिन (RR)',
        'फर्स्ट-कम, फर्स्ट-सर्व्ड (FCFS)',
        'शॉर्टेस्ट रिमेनिंग टाइम फर्स्ट (SRTF)',
        'प्रायोरिटी प्रिएम्प्टिव शेड्यूलिंग',
      ],
      correctIndex: 1,
      shortcutTrick: 'One slow truck blocking cars in a single lane = FCFS convoy effect.',
      standardSolution:
        'In non-preemptive First-Come, First-Served (FCFS) scheduling, if a long CPU-bound process arrives first, all subsequent short I/O-bound processes must wait until it finishes. This sharply increases average waiting time and lowers device utilization — known as the convoy effect.',
    },
    {
      id: 'je-23',
      subject: 'Computer Fundamentals',
      topic: 'MS Excel Shortcuts',
      difficulty: 'Easy',
      questionEn:
        'In Microsoft Excel, which keyboard shortcut opens the "Format Cells" dialog box directly?',
      questionHi:
        'माइक्रोसॉफ्ट एक्सेल (MS Excel) में "Format Cells" डायलॉग बॉक्स को सीधे खोलने के लिए किस कीबोर्ड शॉर्टकट का उपयोग किया जाता है?',
      optionsEn: ['Ctrl + 1', 'Ctrl + F', 'Ctrl + H', 'Ctrl + K'],
      optionsHi: ['Ctrl + 1', 'Ctrl + F', 'Ctrl + H', 'Ctrl + K'],
      correctIndex: 0,
      shortcutTrick: 'Ctrl + 1 = Format Cells; F = Find, H = Replace, K = Hyperlink.',
      standardSolution:
        'Pressing Ctrl + 1 in MS Excel opens the Format Cells dialog box (number, alignment, font, border, fill, and protection tabs). By contrast, Ctrl + F opens Find, Ctrl + H opens Find and Replace, and Ctrl + K inserts a Hyperlink.',
    },
    {
      id: 'je-24',
      subject: 'Computer Fundamentals',
      topic: 'IPv4 Address Classes',
      difficulty: 'Moderate',
      questionEn:
        'What is the valid first-octet range and default subnet mask for a Class B IPv4 address?',
      questionHi:
        'क्लास B IPv4 पते (एड्रेस) की मान्य प्रथम-ऑक्टेट सीमा और डिफ़ॉल्ट सबनेट मास्क क्या होता है?',
      optionsEn: [
        '1–126; 255.0.0.0',
        '192–223; 255.255.255.0',
        '128–191; 255.255.0.0',
        '224–239; 255.255.255.255',
      ],
      optionsHi: [
        '1–126; 255.0.0.0',
        '192–223; 255.255.255.0',
        '128–191; 255.255.0.0',
        '224–239; 255.255.255.255',
      ],
      correctIndex: 2,
      shortcutTrick: 'Class A: 1–126 (/8), Class B: 128–191 (/16), Class C: 192–223 (/24). (127 is loopback.)',
      standardSolution:
        'In classful IPv4 addressing, Class B begins with leading bits "10", giving a first-octet range of 128 to 191. It allocates 16 bits to the network portion and 16 bits to hosts, so its default subnet mask is 255.255.0.0 (/16).',
    },

    // --- Physics & Chemistry (10) ---
    {
      id: 'je-25',
      subject: 'Physics & Chemistry',
      topic: 'SI Units',
      difficulty: 'Easy',
      questionEn:
        'What is the SI unit of magnetic flux density (magnetic field strength B)?',
      questionHi:
        'चुंबकीय फ्लक्स घनत्व (मैग्नेटिक फ्लक्स डेंसिटी B) का SI मात्रक क्या है?',
      optionsEn: ['Weber (Wb)', 'Tesla (T)', 'Henry (H)', 'Farad (F)'],
      optionsHi: ['वेबर (Wb)', 'टेस्ला (T)', 'हेनरी (H)', 'फैराड (F)'],
      correctIndex: 1,
      shortcutTrick: 'Flux = Weber (Wb); Flux Density (Wb/m²) = Tesla (T).',
      standardSolution:
        'Magnetic flux density (B = Φ / A) is measured in webers per square metre (Wb/m²), which is given the SI derived unit tesla (T). Weber is magnetic flux, henry is inductance, and farad is capacitance.',
    },
    {
      id: 'je-26',
      subject: 'Physics & Chemistry',
      topic: 'Lenses & Mirrors',
      difficulty: 'Moderate',
      questionEn:
        'A convex (converging) lens has a focal length of +25 cm. What is its optical power?',
      questionHi:
        'एक उत्तल (कन्वर्जिंग) लेंस की फोकस दूरी +25 cm है। इसकी ऑप्टिकल क्षमता (पावर) कितनी होगी?',
      optionsEn: ['−4 D', '−2.5 D', '+2.5 D', '+4 D'],
      optionsHi: ['−4 D', '−2.5 D', '+2.5 D', '+4 D'],
      correctIndex: 3,
      shortcutTrick: 'P = 100 ÷ f(cm) = 100 ÷ 25 = +4 D (convex is positive).',
      standardSolution:
        'Optical power of a lens is the reciprocal of its focal length in metres:\nf = +25 cm = +0.25 m\nP = 1 / f = 1 / (+0.25) = +4 dioptres (D).\nA positive sign corresponds to a converging (convex) lens.',
    },
    {
      id: 'je-27',
      subject: 'Physics & Chemistry',
      topic: "Newton's Laws",
      difficulty: 'Easy',
      questionEn:
        "Newton's First Law of Motion (Law of Inertia) states that a body stays at rest or in uniform straight-line motion unless acted upon by what?",
      questionHi:
        'न्यूटन के गति के प्रथम नियम (जड़त्व का नियम) के अनुसार, कोई वस्तु तब तक अपनी विरामावस्था या एकसमान सरल रेखीय गति में रहती है जब तक उस पर क्या कार्य न करे?',
      optionsEn: [
        'An unbalanced external force',
        'A balanced internal force',
        'Constant momentum',
        'Zero gravitational potential',
      ],
      optionsHi: [
        'असंतुलित बाह्य बल',
        'संतुलित आंतरिक बल',
        'नियत संवेग',
        'शून्य गुरुत्वाकर्षण विभव',
      ],
      correctIndex: 0,
      shortcutTrick: 'Inertia is broken only by a net (unbalanced) EXTERNAL force.',
      standardSolution:
        "Newton's First Law defines inertia and force qualitatively: balanced forces cancel to zero net force and do not change velocity. Only an unbalanced (net non-zero) external force can accelerate a body or alter its state of motion.",
    },
    {
      id: 'je-28',
      subject: 'Physics & Chemistry',
      topic: 'Sound & Doppler Effect',
      difficulty: 'Moderate',
      questionEn:
        'When a whistling train rapidly approaches a stationary observer on a platform, how does the observed sound change due to the Doppler effect?',
      questionHi:
        'जब सीटी बजाती हुई ट्रेन प्लेटफॉर्म पर खड़े एक स्थिर प्रेक्षक की ओर तेजी से आती है, तो डॉप्लर प्रभाव के कारण सुनाई देने वाली ध्वनि में क्या परिवर्तन होता है?',
      optionsEn: [
        'Observed frequency decreases and pitch becomes lower',
        'Observed frequency remains constant while speed halves',
        'Observed frequency increases and pitch becomes higher',
        'Observed sound becomes completely silent until arrival',
      ],
      optionsHi: [
        'आवृत्ति घटती है और तारत्व (पिच) कम हो जाता है',
        'आवृत्ति समान रहती है जबकि ध्वनि की गति आधी हो जाती है',
        'आवृत्ति बढ़ती है और तारत्व (पिच) अधिक हो जाता है',
        'ट्रेन पहुँचने तक ध्वनि बिल्कुल सुनाई नहीं देती',
      ],
      correctIndex: 2,
      shortcutTrick: 'Approaching source compresses sound waves → shorter wavelength → higher frequency & pitch.',
      standardSolution:
        'As the sound source moves toward the stationary observer, each successive wavefront is emitted closer to the previous one, compressing the apparent wavelength. Because wave speed in air is unchanged (v = fλ), the observed frequency f increases and the pitch sounds higher.',
    },
    {
      id: 'je-29',
      subject: 'Physics & Chemistry',
      topic: 'Radioactivity & Isotopes',
      difficulty: 'Moderate',
      questionEn:
        'Which of the following pairs of nuclides represents isotopes?',
      questionHi:
        'निम्नलिखित में से न्यूक्लाइड का कौन-सा युग्म समस्थानिकों (आइसोटोप) को दर्शाता है?',
      optionsEn: [
        '₁₈Ar⁴⁰ and ₂₀Ca⁴⁰',
        '₆C¹² and ₆C¹⁴',
        '₆C¹⁴ and ₇N¹⁴',
        '₁₁Na²³ and ₁₂Mg²⁴',
      ],
      optionsHi: [
        '₁₈Ar⁴⁰ और ₂₀Ca⁴⁰',
        '₆C¹² और ₆C¹⁴',
        '₆C¹⁴ और ₇N¹⁴',
        '₁₁Na²³ और ₁₂Mg²⁴',
      ],
      correctIndex: 1,
      shortcutTrick: 'isoTopes = same Top? No — same ProTons (bottom Z); isoBars = same top mass number A.',
      standardSolution:
        'Isotopes belong to the same element, so they have the same atomic number (number of protons, Z) but different mass numbers (different numbers of neutrons, A). ₆C¹² and ₆C¹⁴ both have Z = 6. (By contrast, ₁₈Ar⁴⁰ and ₂₀Ca⁴⁰, and ₆C¹⁴ and ₇N¹⁴, are isobars.)',
    },
    {
      id: 'je-30',
      subject: 'Physics & Chemistry',
      topic: 'pH Scale',
      difficulty: 'Easy',
      questionEn:
        'An aqueous solution at 25°C has a hydrogen ion concentration [H⁺] = 1 × 10⁻⁴ mol/L. What is its pH value and chemical nature?',
      questionHi:
        '25°C पर एक जलीय विलयन में हाइड्रोजन आयन सांद्रता [H⁺] = 1 × 10⁻⁴ mol/L है। इसका pH मान और रासायनिक प्रकृति क्या होगी?',
      optionsEn: [
        'pH 4 — Acidic',
        'pH 4 — Basic',
        'pH 7 — Neutral',
        'pH 10 — Basic',
      ],
      optionsHi: [
        'pH 4 — अम्लीय',
        'pH 4 — क्षारीय',
        'pH 7 — उदासीन',
        'pH 10 — क्षारीय',
      ],
      correctIndex: 0,
      shortcutTrick: 'For [H⁺] = 10⁻ⁿ, pH = n directly → 4. Below 7 = Acidic.',
      standardSolution:
        'By definition, pH = −log₁₀[H⁺].\nSubstituting [H⁺] = 1 × 10⁻⁴ mol/L:\npH = −log₁₀(10⁻⁴) = 4.\nAt 25°C, solutions with pH < 7 are acidic, pH = 7 are neutral, and pH > 7 are basic.',
    },
    {
      id: 'je-31',
      subject: 'Physics & Chemistry',
      topic: 'Alloys',
      difficulty: 'Easy',
      questionEn:
        'Traditional electrical solder used to join electronic components on a printed circuit board is primarily an alloy of which two metals?',
      questionHi:
        'प्रिंटेड सर्किट बोर्ड पर इलेक्ट्रॉनिक घटकों को जोड़ने में प्रयुक्त पारंपरिक विद्युत सोल्डर मुख्यतः किन दो धातुओं की मिश्रधातु है?',
      optionsEn: [
        'Copper and Zinc',
        'Copper and Tin',
        'Iron and Chromium',
        'Lead and Tin',
      ],
      optionsHi: [
        'तांबा और जस्ता',
        'तांबा और टिन',
        'लोहा और क्रोमियम',
        'सीसा (लेड) और टिन',
      ],
      correctIndex: 3,
      shortcutTrick: 'Brass = Cu + Zn, Bronze = Cu + Sn, Solder = Pb + Sn.',
      standardSolution:
        'Traditional electrical solder is primarily an alloy of Lead (Pb) and Tin (Sn) (commonly 60% Sn / 40% Pb or 63% Sn / 37% Pb eutectic) chosen for its low melting point (~183°C) and good wetting conductivity. Brass is Cu + Zn, and bronze is Cu + Sn.',
    },
    {
      id: 'je-32',
      subject: 'Physics & Chemistry',
      topic: 'Periodic Table',
      difficulty: 'Easy',
      questionEn:
        'Elements placed in Group 17 of the modern periodic table (Fluorine, Chlorine, Bromine, Iodine) are collectively known as what?',
      questionHi:
        'आधुनिक आवर्त सारणी के समूह 17 (ग्रुप 17) में स्थित तत्वों (फ्लोरीन, क्लोरीन, ब्रोमीन, आयोडीन) को सामूहिक रूप से क्या कहा जाता है?',
      optionsEn: [
        'Alkali metals',
        'Alkaline earth metals',
        'Halogens',
        'Noble gases',
      ],
      optionsHi: [
        'क्षार धातुएँ (Alkali metals)',
        'क्षारीय मृदा धातुएँ (Alkaline earth metals)',
        'हैलोजन (Halogens)',
        'उत्कृष्ट गैसें (Noble gases)',
      ],
      correctIndex: 2,
      shortcutTrick: 'Group 1 = Alkali, Group 2 = Alkaline Earth, Group 17 = Halogens, Group 18 = Noble Gases.',
      standardSolution:
        'Group 17 elements have 7 valence electrons and readily gain one electron to form salts with metals, earning the name "halogens" (Greek: salt-formers).',
    },
    {
      id: 'je-33',
      subject: 'Physics & Chemistry',
      topic: 'Chemical Formulas',
      difficulty: 'Easy',
      questionEn: 'What is the correct chemical formula of Plaster of Paris?',
      questionHi: 'प्लास्टर ऑफ पेरिस (Plaster of Paris) का सही रासायनिक सूत्र क्या है?',
      optionsEn: [
        'CaSO₄·2H₂O',
        'CaSO₄·½H₂O',
        'Na₂CO₃·10H₂O',
        'NaHCO₃',
      ],
      optionsHi: [
        'CaSO₄·2H₂O',
        'CaSO₄·½H₂O',
        'Na₂CO₃·10H₂O',
        'NaHCO₃',
      ],
      correctIndex: 1,
      shortcutTrick: 'Plaster = Half water (½H₂O); Gypsum = Full 2 waters (2H₂O).',
      standardSolution:
        'Plaster of Paris is calcium sulphate hemihydrate: CaSO₄·½H₂O, obtained by heating gypsum (CaSO₄·2H₂O) to about 373 K (100°C). Na₂CO₃·10H₂O is washing soda and NaHCO₃ is baking soda.',
    },
    {
      id: 'je-34',
      subject: 'Physics & Chemistry',
      topic: 'Oxidation & Reduction',
      difficulty: 'Hard',
      questionEn:
        'In the displacement redox reaction Zn + CuSO₄ → ZnSO₄ + Cu, which reactant acts as the oxidizing agent?',
      questionHi:
        'विस्थापन रेडॉक्स अभिक्रिया Zn + CuSO₄ → ZnSO₄ + Cu में कौन-सा अभिकारक ऑक्सीकारक (ऑक्सीडाइजिंग एजेंट) के रूप में कार्य करता है?',
      optionsEn: [
        'Zn (Zinc metal)',
        'ZnSO₄ (Zinc sulphate)',
        'Cu (Copper metal)',
        'CuSO₄ (Copper sulphate)',
      ],
      optionsHi: [
        'Zn (जिंक धातु)',
        'ZnSO₄ (जिंक सल्फेट)',
        'Cu (कॉपर धातु)',
        'CuSO₄ (कॉपर सल्फेट)',
      ],
      correctIndex: 3,
      shortcutTrick: 'OIL RIG + flip: the species that gains electrons (gets reduced) IS the oxidizing agent.',
      standardSolution:
        'In this reaction, Zn loses 2 electrons (0 → +2) and is oxidized, so Zn is the reducing agent. The Cu²⁺ ion in CuSO₄ gains those 2 electrons (+2 → 0) and is reduced to Cu; therefore, CuSO₄ acts as the oxidizing agent.',
    },

    // --- Environment & Pollution (8) ---
    {
      id: 'je-35',
      subject: 'Environment',
      topic: 'Greenhouse Gases',
      difficulty: 'Easy',
      questionEn:
        'Which gas accounts for the largest share of long-lived greenhouse gas emissions from human activities driving global warming?',
      questionHi:
        'ग्लोबल वार्मिंग को बढ़ाने वाली मानवीय गतिविधियों से उत्सर्जित दीर्घकालिक ग्रीनहाउस गैसों में सबसे बड़ा हिस्सा किस गैस का है?',
      optionsEn: [
        'Carbon dioxide (CO₂)',
        'Methane (CH₄)',
        'Nitrous oxide (N₂O)',
        'Sulphur hexafluoride (SF₆)',
      ],
      optionsHi: [
        'कार्बन डाइऑक्साइड (CO₂)',
        'मीथेन (CH₄)',
        'नाइट्रस ऑक्साइड (N₂O)',
        'सल्फर हेक्साफ्लोराइड (SF₆)',
      ],
      correctIndex: 0,
      shortcutTrick: 'CO₂ dominates total human emissions volume (from burning coal, oil, and gas).',
      standardSolution:
        'While methane (CH₄), nitrous oxide (N₂O), and fluorinated gases have higher global warming potential per kilogram, carbon dioxide (CO₂) makes up the largest share of total human-caused greenhouse gas emissions due to massive fossil fuel combustion and deforestation.',
    },
    {
      id: 'je-36',
      subject: 'Environment',
      topic: 'Ozone Layer & Montreal Protocol',
      difficulty: 'Easy',
      questionEn:
        'The Montreal Protocol, signed in 1987, is an international environmental treaty created specifically to curb what problem?',
      questionHi:
        '1987 में हस्ताक्षरित मॉन्ट्रियल प्रोटोकॉल विशेष रूप से किस पर्यावरणीय समस्या को रोकने के लिए बनाया गया अंतर्राष्ट्रीय समझौता है?',
      optionsEn: [
        'River eutrophication',
        'Acid rain formation',
        'Depletion of the stratospheric ozone layer',
        'Marine plastic dumping',
      ],
      optionsHi: [
        'नदियों का यूट्रोफिकेशन',
        'अम्लीय वर्षा का निर्माण',
        'समतापमंडलीय ओजोन परत का क्षरण',
        'समुद्री प्लास्टिक कचरा',
      ],
      correctIndex: 2,
      shortcutTrick: 'Montreal (1987) = Ozone (CFCs); Kyoto/Paris = Climate & Greenhouse Gases.',
      standardSolution:
        'Signed on 16 September 1987 (celebrated globally as World Ozone Day), the Montreal Protocol phases out the production and consumption of ozone-depleting substances such as chlorofluorocarbons (CFCs) and halons to protect Earth’s stratospheric ozone layer.',
    },
    {
      id: 'je-37',
      subject: 'Environment',
      topic: 'Paris & Kyoto Agreements',
      difficulty: 'Moderate',
      questionEn:
        'What is the central long-term global temperature goal established under the Paris Agreement (2015)?',
      questionHi:
        'पेरिस समझौते (2015) के तहत निर्धारित मुख्य दीर्घकालिक वैश्विक तापमान लक्ष्य क्या है?',
      optionsEn: [
        'Reduce global temperature below 0°C by 2050',
        'Limit global warming well below 2°C, pursuing efforts toward 1.5°C above pre-industrial levels',
        'Stop all agricultural activity worldwide after 2030',
        'Replace all renewable energy sources with natural gas',
      ],
      optionsHi: [
        '2050 तक वैश्विक तापमान को 0°C से नीचे लाना',
        'वैश्विक तापमान वृद्धि को पूर्व-औद्योगिक स्तर से 2°C से काफी नीचे रखना और 1.5°C तक सीमित करने का प्रयास करना',
        '2030 के बाद विश्व भर में सभी कृषि गतिविधियों को बंद करना',
        'सभी नवीकरणीय ऊर्जा स्रोतों को प्राकृतिक गैस से बदलना',
      ],
      correctIndex: 1,
      shortcutTrick: 'Paris 2015 (COP21) = "Well below 2°C, aim for 1.5°C".',
      standardSolution:
        'Adopted at COP21 in December 2015, the Paris Agreement commits countries to holding the increase in global average temperature well below 2°C above pre-industrial levels and pursuing efforts to limit it to 1.5°C.',
    },
    {
      id: 'je-38',
      subject: 'Environment',
      topic: 'Acid Rain',
      difficulty: 'Easy',
      questionEn:
        'Acid rain (rainwater with pH below 5.6) is primarily caused when atmospheric moisture reacts with oxides of which two elements?',
      questionHi:
        'अम्लीय वर्षा (5.6 से कम pH वाला वर्षा जल) मुख्य रूप से वायुमंडलीय नमी की किन दो तत्वों के ऑक्साइड के साथ अभिक्रिया से होती है?',
      optionsEn: [
        'Carbon and Helium',
        'Sodium and Chlorine',
        'Lead and Mercury',
        'Sulphur and Nitrogen',
      ],
      optionsHi: [
        'कार्बन और हीलियम',
        'सोडियम और क्लोरीन',
        'सीसा और पारा',
        'सल्फर और नाइट्रोजन',
      ],
      correctIndex: 3,
      shortcutTrick: 'SO₂ + H₂O → H₂SO₄ and NOₓ + H₂O → HNO₃ (Sulphur & Nitrogen).',
      standardSolution:
        'Sulphur dioxide (SO₂) and nitrogen oxides (NOₓ) emitted mainly from fossil-fuel power stations and vehicles react with water vapour and oxygen in the atmosphere to form sulphuric acid (H₂SO₄) and nitric acid (HNO₃), causing acid rain.',
    },
    {
      id: 'je-39',
      subject: 'Environment',
      topic: 'BOD & COD',
      difficulty: 'Moderate',
      questionEn:
        'What does a high Biochemical Oxygen Demand (BOD) reading in a river water sample indicate?',
      questionHi:
        'किसी नदी के पानी के नमूने में उच्च बायोकेमिकल ऑक्सीजन डिमांड (BOD) का मान क्या दर्शाता है?',
      optionsEn: [
        'High level of biodegradable organic pollution',
        'Very pure, clean drinking water',
        'Complete absence of bacteria and algae',
        'High dissolved oxygen concentration',
      ],
      optionsHi: [
        'जैव-अपघटनीय कार्बनिक प्रदूषण का उच्च स्तर',
        'अत्यंत शुद्ध और स्वच्छ पीने योग्य पानी',
        'बैक्टीरिया और शैवाल की पूर्ण अनुपस्थिति',
        'घुलित ऑक्सीजन की बहुत अधिक मात्रा',
      ],
      correctIndex: 0,
      shortcutTrick: 'High BOD = Microbes need more oxygen to eat waste = Dirty/polluted water.',
      standardSolution:
        'BOD measures the amount of dissolved oxygen consumed by aerobic microorganisms while decomposing biodegradable organic matter over a standard period (typically 5 days at 20°C). A high BOD means heavy organic waste pollution, which depletes dissolved oxygen needed by fish and aquatic life.',
    },
    {
      id: 'je-40',
      subject: 'Environment',
      topic: 'Air Quality Index',
      difficulty: 'Moderate',
      questionEn:
        "Which of the following gases is NOT one of the eight pollutants monitored under India's National Air Quality Index (AQI)?",
      questionHi:
        'निम्नलिखित में से कौन-सी गैस भारत के राष्ट्रीय वायु गुणवत्ता सूचकांक (AQI) के अंतर्गत निगरानी किए जाने वाले आठ प्रदूषकों में शामिल नहीं है?',
      optionsEn: [
        'PM2.5',
        'Ozone (O₃)',
        'Carbon dioxide (CO₂)',
        'Ammonia (NH₃)',
      ],
      optionsHi: [
        'PM2.5',
        'ओजोन (O₃)',
        'कार्बन डाइऑक्साइड (CO₂)',
        'अमोनिया (NH₃)',
      ],
      correctIndex: 2,
      shortcutTrick: 'AQI tracks CO, NOT CO₂. (The 8 are PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb.)',
      standardSolution:
        "India's National Air Quality Index (launched in 2014) monitors exactly 8 pollutants: PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, and Pb (lead). Carbon dioxide (CO₂) is a major greenhouse gas, but it is NOT included among the 8 AQI pollutants.",
    },
    {
      id: 'je-41',
      subject: 'Environment',
      topic: 'E-Waste & Biodegradable',
      difficulty: 'Moderate',
      questionEn:
        'Which toxic heavy metal commonly present in older CRT monitors, circuit-board solder, and lead-acid batteries poses a major e-waste hazard?',
      questionHi:
        'पुराने CRT मॉनिटर, सर्किट-बोर्ड सोल्डर और लेड-एसिड बैटरी में पाया जाने वाला कौन-सा विषैला भारी धातु ई-कचरे (e-waste) का एक बड़ा खतरा है?',
      optionsEn: ['Calcium', 'Lead', 'Magnesium', 'Potassium'],
      optionsHi: ['कैल्शियम', 'सीसा (लेड)', 'मैग्नीशियम', 'पोटैशियम'],
      correctIndex: 1,
      shortcutTrick: 'E-waste big three toxic metals: Lead (Pb), Mercury (Hg), Cadmium (Cd).',
      standardSolution:
        'Lead (Pb) is a persistent neurotoxin widely found in older cathode-ray tube (CRT) glass, traditional tin-lead solder, and batteries. Improper recycling releases lead into soil and groundwater, harming the nervous system and kidneys.',
    },
    {
      id: 'je-42',
      subject: 'Environment',
      topic: 'Ramsar Wetlands',
      difficulty: 'Easy',
      questionEn:
        'The Ramsar Convention (adopted in Iran in 1971) is an international treaty focused on the conservation and wise use of what?',
      questionHi:
        '1971 में ईरान में अपनाया गया रामसर सम्मेलन (Ramsar Convention) किसके संरक्षण और सतत उपयोग पर केंद्रित अंतर्राष्ट्रीय संधि है?',
      optionsEn: ['Coral reefs only', 'Glaciers', 'Tropical deserts', 'Wetlands'],
      optionsHi: ['केवल प्रवाल भित्तियाँ', 'हिमनद (ग्लेशियर)', 'उष्णकटिबंधीय मरुस्थल', 'आर्द्रभूमियाँ (वेटलैंड्स)'],
      correctIndex: 3,
      shortcutTrick: 'Ramsar = Wetlands (World Wetlands Day is 2 February; India\'s first sites: Chilika & Keoladeo, 1981).',
      standardSolution:
        'Signed on 2 February 1971 in the Iranian city of Ramsar, the Ramsar Convention provides the global framework for conserving wetlands and their biodiversity. In 1981, Chilika Lake (Odisha) and Keoladeo National Park (Rajasthan) became India’s first Ramsar sites.',
    },

    // --- Static GK (8) ---
    {
      id: 'je-43',
      subject: 'Static GK',
      topic: 'ISRO',
      difficulty: 'Easy',
      questionEn:
        'In which Indian city is the headquarters of the Indian Space Research Organisation (ISRO) located?',
      questionHi:
        'भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) का मुख्यालय भारत के किस शहर में स्थित है?',
      optionsEn: ['Hyderabad', 'Sriharikota', 'Bengaluru', 'Thiruvananthapuram'],
      optionsHi: ['हैदराबाद', 'श्रीहरिकोटा', 'बेंगलुरु', 'तिरुवनंतपुरम'],
      correctIndex: 2,
      shortcutTrick: 'ISRO HQ = Bengaluru (launch pad = Sriharikota, Andhra Pradesh).',
      standardSolution:
        'Founded on 15 August 1969 with Dr. Vikram Sarabhai as the father of India’s space programme, ISRO is headquartered in Bengaluru, Karnataka. The Satish Dhawan Space Centre launch range is located at Sriharikota.',
    },
    {
      id: 'je-44',
      subject: 'Static GK',
      topic: 'DRDO',
      difficulty: 'Easy',
      questionEn:
        'In which year was the Defence Research and Development Organisation (DRDO) established, and what is its official motto?',
      questionHi:
        'रक्षा अनुसंधान एवं विकास संगठन (DRDO) की स्थापना किस वर्ष हुई थी और इसका आधिकारिक आदर्श वाक्य (मोटो) क्या है?',
      optionsEn: [
        '1958 — Balasya Mulam Vigyanam',
        '1969 — Satyameva Jayate',
        '1947 — Jai Jawan Jai Vigyan',
        '1974 — Service Before Self',
      ],
      optionsHi: [
        '1958 — बलस्य मूलं विज्ञानम्',
        '1969 — सत्यमेव जयते',
        '1947 — जय जवान जय विज्ञान',
        '1974 — सेवा परमो धर्मः',
      ],
      correctIndex: 0,
      shortcutTrick: 'DRDO = 1958 (New Delhi); motto means "Strength\'s Origin is in Science".',
      standardSolution:
        'DRDO was formed in 1958 (headquartered in New Delhi) by merging existing Indian defence science and technical development establishments. Its Sanskrit motto, "Balasya Mulam Vigyanam," translates to "Strength’s Origin is in Science."',
    },
    {
      id: 'je-45',
      subject: 'Static GK',
      topic: 'Indian Railways Zones',
      difficulty: 'Moderate',
      questionEn:
        'Which city serves as the headquarters of the South Central Railway (SCR) zone of Indian Railways?',
      questionHi:
        'भारतीय रेलवे के दक्षिण मध्य रेलवे (SCR) ज़ोन का मुख्यालय किस शहर में स्थित है?',
      optionsEn: ['Chennai', 'Secunderabad', 'Hubballi', 'Bilaspur'],
      optionsHi: ['चेन्नई', 'सिकंदराबाद', 'हुब्बल्लि', 'बिलासपुर'],
      correctIndex: 1,
      shortcutTrick: 'SCR = Secunderabad (SR = Chennai, SWR = Hubballi, SECR = Bilaspur).',
      standardSolution:
        'South Central Railway (SCR), formed on 2 October 1966, has its headquarters in Secunderabad, Telangana. Chennai is Southern Railway (SR), Hubballi is South Western Railway (SWR), and Bilaspur is South East Central Railway (SECR).',
    },
    {
      id: 'je-46',
      subject: 'Static GK',
      topic: 'Indian Railways Tech',
      difficulty: 'Moderate',
      questionEn:
        'What is "Kavach," indigenously developed by Indian Railways\' RDSO?',
      questionHi:
        'भारतीय रेलवे के RDSO द्वारा स्वदेशी रूप से विकसित "कवच" (Kavach) क्या है?',
      optionsEn: [
        'A high-speed electric locomotive model',
        'An automated online ticket-booking portal',
        'A solar rooftop scheme for railway stations',
        'An Automatic Train Protection (ATP) system',
      ],
      optionsHi: [
        'एक हाई-स्पीड इलेक्ट्रिक लोकोमोटिव मॉडल',
        'एक स्वचालित ऑनलाइन टिकट बुकिंग पोर्टल',
        'रेलवे स्टेशनों के लिए सोलर रूफटॉप योजना',
        'एक स्वचालित ट्रेन सुरक्षा (ATP) प्रणाली',
      ],
      correctIndex: 3,
      shortcutTrick: 'Kavach literally means "shield/armour" → Automatic Train Protection (prevents collisions & SPAD).',
      standardSolution:
        'Kavach is Indian Railways’ indigenously developed Automatic Train Protection (ATP) system designed by the Research Designs and Standards Organisation (RDSO). It automatically applies brakes if a locomotive pilot misses a red signal (SPAD) or exceeds speed limits, preventing collisions.',
    },
    {
      id: 'je-47',
      subject: 'Static GK',
      topic: 'NITI Aayog',
      difficulty: 'Easy',
      questionEn:
        'On what date was NITI Aayog established to replace the Planning Commission, and who serves as its ex-officio Chairperson?',
      questionHi:
        'योजना आयोग के स्थान पर नीति आयोग (NITI Aayog) की स्थापना किस तिथि को हुई थी और इसका पदेन अध्यक्ष कौन होता है?',
      optionsEn: [
        '1 January 2015 — Prime Minister of India',
        '1 April 2014 — Union Finance Minister',
        '15 August 2015 — President of India',
        '26 January 2016 — RBI Governor',
      ],
      optionsHi: [
        '1 जनवरी 2015 — भारत के प्रधानमंत्री',
        '1 अप्रैल 2014 — केंद्रीय वित्त मंत्री',
        '15 अगस्त 2015 — भारत के राष्ट्रपति',
        '26 जनवरी 2016 — RBI गवर्नर',
      ],
      correctIndex: 0,
      shortcutTrick: 'NITI = 01-01-2015 (New Year gift replacing Five-Year Plans); Chair = PM.',
      standardSolution:
        'NITI Aayog (National Institution for Transforming India) came into effect on 1 January 2015 as the Government of India’s premier public policy think tank replacing the Planning Commission (which ran Five-Year Plans from 1951 to 2017). The Prime Minister of India is its ex-officio Chairperson.',
    },
    {
      id: 'je-48',
      subject: 'Static GK',
      topic: 'Nobel Prize & Indian Science',
      difficulty: 'Easy',
      questionEn:
        'In which year did Sir C. V. Raman win the Nobel Prize in Physics, and for which scientific discovery?',
      questionHi:
        'सर सी. वी. रमन ने किस वर्ष और किस वैज्ञानिक खोज के लिए भौतिकी का नोबेल पुरस्कार जीता था?',
      optionsEn: [
        '1921 — Photoelectric Effect',
        '1928 — Discovery of the Neutron',
        '1930 — Scattering of Light (Raman Effect)',
        '1935 — Theory of Black Holes',
      ],
      optionsHi: [
        '1921 — प्रकाश विद्युत प्रभाव',
        '1928 — न्यूट्रॉन की खोज',
        '1930 — प्रकाश का प्रकीर्णन (रमन प्रभाव)',
        '1935 — ब्लैक होल का सिद्धांत',
      ],
      correctIndex: 2,
      shortcutTrick: 'Discovered 28 Feb 1928 (National Science Day); Nobel awarded in 1930.',
      standardSolution:
        'C. V. Raman announced the discovery of the Raman Effect (inelastic scattering of light) on 28 February 1928 — now observed annually as National Science Day in India. He was awarded the Nobel Prize in Physics in 1930, becoming the first Asian scientist to win a Nobel Prize in a science category.',
    },
    {
      id: 'je-49',
      subject: 'Static GK',
      topic: 'Indian Constitution',
      difficulty: 'Moderate',
      questionEn:
        'Under which Article of the Indian Constitution are Fundamental Duties listed, and by which Constitutional Amendment were they originally added?',
      questionHi:
        'भारतीय संविधान के किस अनुच्छेद में मौलिक कर्तव्य सूचीबद्ध हैं और उन्हें मूल रूप से किस संविधान संशोधन द्वारा जोड़ा गया था?',
      optionsEn: [
        'Article 21A — 86th Amendment Act, 2002',
        'Article 51A — 42nd Amendment Act, 1976',
        'Article 32 — 44th Amendment Act, 1978',
        'Article 44 — 1st Amendment Act, 1951',
      ],
      optionsHi: [
        'अनुच्छेद 21A — 86वाँ संशोधन अधिनियम, 2002',
        'अनुच्छेद 51A — 42वाँ संशोधन अधिनियम, 1976',
        'अनुच्छेद 32 — 44वाँ संशोधन अधिनियम, 1978',
        'अनुच्छेद 44 — प्रथम संशोधन अधिनियम, 1951',
      ],
      correctIndex: 1,
      shortcutTrick: '51A = Fundamental Duties; 42nd Amendment (1976) = Swaran Singh Committee (added 10; 11th added by 86th).',
      standardSolution:
        'Fundamental Duties (Part IV-A, Article 51A) were incorporated into the Constitution by the 42nd Constitutional Amendment Act of 1976 on the recommendation of the Swaran Singh Committee. Initially there were 10 duties; the 11th duty was added by the 86th Amendment Act, 2002.',
    },
    {
      id: 'je-50',
      subject: 'Static GK',
      topic: 'Famous Scientists & Inventions',
      difficulty: 'Easy',
      questionEn:
        'Which scientist discovered electromagnetic induction in 1831, laying the foundation for modern electric generators and transformers?',
      questionHi:
        '1831 में किस वैज्ञानिक ने विद्युत चुंबकीय प्रेरण (इलेक्ट्रोमैग्नेटिक इंडक्शन) की खोज की, जिसने आधुनिक जनरेटर और ट्रांसफार्मर की नींव रखी?',
      optionsEn: [
        'Thomas Alva Edison',
        'Alexander Graham Bell',
        'James Watt',
        'Michael Faraday',
      ],
      optionsHi: [
        'थॉमस अल्वा एडिसन',
        'अलेक्जेंडर ग्राहम बेल',
        'जेम्स वाट',
        'माइकल फैराडे',
      ],
      correctIndex: 3,
      shortcutTrick: 'Faraday = Electromagnetic Induction (1831) = Generators & Transformers.',
      standardSolution:
        'Michael Faraday discovered electromagnetic induction in 1831, demonstrating that a changing magnetic flux induces an electromotive force (EMF) in a closed conductor loop. This principle powers virtually all modern electric generators, transformers, and induction motors.',
    },
  ],
};
