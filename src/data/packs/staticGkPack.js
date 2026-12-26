export const staticGkPack = {
  id: 'pack-static-gk',
  titleEn: 'Static GK & India Mastery Pack',
  titleHi: 'स्टैटिक जीके और भारत मास्टरी पैक',
  subtitleEn: '28 States + 8 UTs Capitals/RTO codes, Parks, Dances, UNESCO, Rivers & Polity',
  subtitleHi: '28 राज्य + 8 UT राजधानियाँ/RTO कोड, राष्ट्रीय उद्यान, नृत्य, UNESCO, नदियाँ और संविधान',
  examTag: 'All Exams',
  difficulty: 'Easy–Moderate',
  defaultDurationMin: 25,
  defaultNegativeMark: 0.25,
  descriptionEn:
    '50 high-yield Indian Static GK questions spanning states/capitals/RTO codes, National Parks, Classical Dances, UNESCO Heritage sites, Rivers/Dams & Polity Articles.',
  descriptionHi:
    'राज्यों/राजधानियों/RTO कोड, राष्ट्रीय उद्यानों, शास्त्रीय नृत्य, UNESCO स्थलों, नदियों/बांधों और अनुच्छेदों के 50 प्रमुख प्रश्न।',
  questions: [
    // ==================== States & RTO (14) ====================
    {
      id: 'gk-01',
      subject: 'States & RTO',
      topic: 'North-East Capitals',
      difficulty: 'Easy',
      questionEn: 'Which of the following North-Eastern state–capital pairs is INCORRECT?',
      questionHi: 'निम्नलिखित में से कौन-सा पूर्वोत्तर राज्य–राजधानी युग्म गलत है?',
      optionsEn: [
        'Mizoram – Aizawl',
        'Manipur – Imphal',
        'Meghalaya – Shillong',
        'Nagaland – Itanagar',
      ],
      optionsHi: [
        'मिज़ोरम – आइजोल',
        'मणिपुर – इंफाल',
        'मेघालय – शिलांग',
        'नागालैंड – ईटानगर',
      ],
      correctIndex: 3,
      shortcutTrick: 'Mnemonic: N-K (Nagaland–Kohima), Ar-It (Arunachal–Itanagar), Mi-Ai (Mizoram–Aizawl), Ma-Im (Manipur–Imphal).',
      standardSolution:
        'Itanagar is the capital of Arunachal Pradesh (AR), not Nagaland. The capital of Nagaland (NL) is Kohima. Mizoram (MZ) has Aizawl, Manipur (MN) has Imphal, and Meghalaya (ML) has Shillong.',
    },
    {
      id: 'gk-02',
      subject: 'States & RTO',
      topic: 'North-East RTO Codes',
      difficulty: 'Moderate',
      questionEn: 'What are the official RTO vehicle registration code prefixes for Nagaland and Mizoram respectively?',
      questionHi: 'नागालैंड और मिज़ोरम के लिए आधिकारिक RTO वाहन पंजीकरण कोड क्रमशः क्या हैं?',
      optionsEn: ['NG and MZ', 'NL and MZ', 'NL and MR', 'NA and MI'],
      optionsHi: ['NG और MZ', 'NL और MZ', 'NL और MR', 'NA और MI'],
      correctIndex: 1,
      shortcutTrick: 'NagaLand ends with L → NL; MiZoram has Z → MZ; ManipuR/MN → MN; Meghalaya → ML.',
      standardSolution:
        'The official MoRTH RTO prefixes are NL for Nagaland and MZ for Mizoram. Other North-East codes: Arunachal Pradesh (AR), Assam (AS), Manipur (MN), Meghalaya (ML), Sikkim (SK), and Tripura (TR).',
    },
    {
      id: 'gk-03',
      subject: 'States & RTO',
      topic: 'North-East Capitals & Codes',
      difficulty: 'Easy',
      questionEn:
        'Which sequence correctly matches Tripura, Arunachal Pradesh, Assam, and Sikkim with their respective capitals?',
      questionHi:
        'कौन-सा क्रम त्रिपुरा, अरुणाचल प्रदेश, असम और सिक्किम की राजधानियों को क्रमशः सही दर्शाता है?',
      optionsEn: [
        'Dispur, Agartala, Itanagar, Gangtok',
        'Agartala, Gangtok, Dispur, Itanagar',
        'Agartala, Itanagar, Dispur, Gangtok',
        'Itanagar, Agartala, Guwahati, Gangtok',
      ],
      optionsHi: [
        'दिसपुर, अगरतला, ईटानगर, गंगटोक',
        'अगरतला, गंगटोक, दिसपुर, ईटानगर',
        'अगरतला, ईटानगर, दिसपुर, गंगटोक',
        'ईटानगर, अगरतला, गुवाहाटी, गंगटोक',
      ],
      correctIndex: 2,
      shortcutTrick: 'Exam trap: Guwahati is Assam’s largest city, NOT its capital—Dispur is!',
      standardSolution:
        'Tripura (TR) – Agartala; Arunachal Pradesh (AR) – Itanagar; Assam (AS) – Dispur (a suburb of Guwahati); and Sikkim (SK) – Gangtok. Together with MN, ML, MZ, and NL, these form the Eight North-Eastern states (Seven Sisters + brother Sikkim).',
    },
    {
      id: 'gk-04',
      subject: 'States & RTO',
      topic: 'UT Capitals & Renaming',
      difficulty: 'Easy',
      questionEn:
        'On 13 September 2024, Port Blair—capital of the Andaman and Nicobar Islands (RTO code: AN)—was officially renamed to what?',
      questionHi:
        '13 सितंबर 2024 को अंडमान और निकोबार द्वीप समूह (RTO कोड: AN) की राजधानी पोर्ट ब्लेयर का आधिकारिक नाम बदलकर क्या कर दिया गया?',
      optionsEn: [
        'Sri Vijaya Puram',
        'Swaraj Dweep',
        'Shaheed Nagar',
        'Netaji Puram',
      ],
      optionsHi: [
        'श्री विजय पुरम',
        'स्वराज द्वीप',
        'शहीद नगर',
        'नेताजी पुरम',
      ],
      correctIndex: 0,
      shortcutTrick: 'Port Blair → Sri Vijaya Puram (Chola maritime link to Srivijaya empire; AN stays the RTO code).',
      standardSolution:
        'On 13 September 2024, the Government of India announced the renaming of Port Blair (Andaman and Nicobar Islands, RTO code AN) to Sri Vijaya Puram to remove the colonial name of Archibald Blair and honour India’s freedom struggle and Chola-era maritime ties.',
    },
    {
      id: 'gk-05',
      subject: 'States & RTO',
      topic: 'Telangana & Andhra Pradesh',
      difficulty: 'Moderate',
      questionEn:
        'Which RTO prefix replaced “TS” for new vehicle registrations in Telangana in March 2024, and what is the sole capital of Andhra Pradesh (RTO: AP)?',
      questionHi:
        'मार्च 2024 में तेलंगाना में नए वाहनों के लिए “TS” के स्थान पर कौन-सा RTO कोड लागू किया गया, तथा आंध्र प्रदेश (RTO: AP) की एकमात्र राजधानी कौन-सी है?',
      optionsEn: [
        'TL; Visakhapatnam',
        'TG; Amaravati',
        'TN; Hyderabad',
        'TG; Kurnool',
      ],
      optionsHi: [
        'TL; विशाखापत्तनम',
        'TG; अमरावती',
        'TN; हैदराबाद',
        'TG; कुरनूल',
      ],
      correctIndex: 1,
      shortcutTrick: 'TelanGana → TG (TS still valid for pre-March 2024 plates); Andhra’s shared Hyderabad tenure ended 2 June 2024 → Amaravati.',
      standardSolution:
        'In March 2024, MoRTH notified TG as Telangana’s new vehicle registration prefix (effective 15 March 2024; existing TS vehicles remain valid). Telangana’s capital is Hyderabad. Andhra Pradesh (AP) has Amaravati as its sole capital after the 10-year common capital period with Hyderabad ended on 2 June 2024.',
    },
    {
      id: 'gk-06',
      subject: 'States & RTO',
      topic: 'Island & Coastal UTs',
      difficulty: 'Moderate',
      questionEn:
        'Which option correctly matches Lakshadweep and Puducherry with their respective capitals and official RTO codes?',
      questionHi:
        'निम्नलिखित में से कौन-सा विकल्प लक्षद्वीप और पुडुचेरी की राजधानियों और आधिकारिक RTO कोड को सही दर्शाता है?',
      optionsEn: [
        'Minicoy (LK) and Karaikal (PD)',
        'Kavaratti (LK) and Puducherry (PC)',
        'Kavaratti (LD) and Puducherry (PY)',
        'Agatti (LD) and Puducherry (PY)',
      ],
      optionsHi: [
        'मिनिकॉय (LK) और कराईकल (PD)',
        'कवरत्ती (LK) और पुडुचेरी (PC)',
        'कवरत्ती (LD) और पुडुचेरी (PY)',
        'अगत्ती (LD) और पुडुचेरी (PY)',
      ],
      correctIndex: 2,
      shortcutTrick: 'LakshDweep → LD (NOT LK); PondicherrY → PY (legacy spelling gave the Y).',
      standardSolution:
        'Lakshadweep’s capital is Kavaratti and its RTO code is LD (not LK). Puducherry’s capital is Puducherry and its RTO code is PY (retained from its former name Pondicherry). Puducherry UT comprises four exclaves: Puducherry, Karaikal, Mahe, and Yanam.',
    },
    {
      id: 'gk-07',
      subject: 'States & RTO',
      topic: 'Merged UT',
      difficulty: 'Moderate',
      questionEn:
        'After the 26 January 2020 merger of Dadra and Nagar Haveli with Daman and Diu (keeping India at 8 UTs), what is the unified UT’s capital and primary RTO code?',
      questionHi:
        '26 जनवरी 2020 को दादरा और नगर हवेली तथा दमन और दीव के विलय (भारत में कुल 8 UT) के बाद इस एकीकृत केंद्र शासित प्रदेश की राजधानी और मुख्य RTO कोड क्या है?',
      optionsEn: [
        'Silvassa; DN',
        'Silvassa; DD',
        'Daman; DN',
        'Daman; DD',
      ],
      optionsHi: [
        'सिलवासा; DN',
        'सिलवासा; DD',
        'दमन; DN',
        'दमन; DD',
      ],
      correctIndex: 3,
      shortcutTrick: 'Merger gave Daman as capital & DD as unified code (Silvassa/DN was old Dadra & Nagar Haveli).',
      standardSolution:
        'Effective 26 January 2020, Dadra and Nagar Haveli and Daman and Diu merged into one Union Territory with its capital at Daman. The unified RTO registration series uses DD (vehicles previously registered in Dadra & Nagar Haveli retain their old DN plates). India has 28 States and 8 Union Territories.',
    },
    {
      id: 'gk-08',
      subject: 'States & RTO',
      topic: 'Northern UTs & Himachal',
      difficulty: 'Moderate',
      questionEn:
        'Which row correctly pairs Ladakh, Jammu and Kashmir, and Himachal Pradesh with their capitals and official RTO codes?',
      questionHi:
        'कौन-सा विकल्प लद्दाख, जम्मू और कश्मीर तथा हिमाचल प्रदेश की राजधानियों और आधिकारिक RTO कोड को सही दर्शाता है?',
      optionsEn: [
        'Leh (LA); Srinagar / Jammu (JK); Shimla (HP)',
        'Leh (LD); Jammu / Srinagar (JK); Shimla (HM)',
        'Kargil (LA); Srinagar / Leh (JK); Dharamshala (HP)',
        'Leh (LK); Srinagar / Jammu (JH); Shimla (HP)',
      ],
      optionsHi: [
        'लेह (LA); श्रीनगर / जम्मू (JK); शिमला (HP)',
        'लेह (LD); जम्मू / श्रीनगर (JK); शिमला (HM)',
        'कारगिल (LA); श्रीनगर / लेह (JK); धर्मशाला (HP)',
        'लेह (LK); श्रीनगर / जम्मू (JH); शिमला (HP)',
      ],
      correctIndex: 0,
      shortcutTrick: 'LA = LAdakh (LD is Lakshadweep!); JK = Srinagar (summer) & Jammu (winter); HP = Shimla (summer) & Dharamshala (winter).',
      standardSolution:
        'Ladakh (formed 31 Oct 2019) has Leh as its capital and LA as its RTO code. Jammu and Kashmir (JK) has dual capitals: Srinagar (summer) and Jammu (winter). Himachal Pradesh (HP) has Shimla as its main/summer capital and Dharamshala as its winter capital.',
    },
    {
      id: 'gk-09',
      subject: 'States & RTO',
      topic: 'Renamed RTO Prefixes',
      difficulty: 'Hard',
      questionEn:
        'Following state name/spelling changes, Odisha (capital: Bhubaneswar) and Uttarakhand (capital: Dehradun) updated their RTO prefixes to which codes respectively?',
      questionHi:
        'राज्यों के नाम/वर्तनी में परिवर्तन के बाद ओडिशा (राजधानी: भुवनेश्वर) और उत्तराखंड (राजधानी: देहरादून) ने अपने RTO कोड क्रमशः किस रूप में बदले?',
      optionsEn: [
        'OS (from OR) and UT (from UA)',
        'OD (from OR) and UK (from UA)',
        'OD (from OS) and UK (from UT)',
        'OR (from OD) and UA (from UK)',
      ],
      optionsHi: [
        'OS (OR से) और UT (UA से)',
        'OD (OR से) और UK (UA से)',
        'OD (OS से) और UK (UT से)',
        'OR (OD से) और UA (UK से)',
      ],
      correctIndex: 1,
      shortcutTrick: 'Orissa → Odisha (OR→OD, 2012); Uttaranchal → Uttarakhand (UA→UK, 2007).',
      standardSolution:
        'Uttarakhand switched from UA (Uttaranchal) to UK in 2007; Gairsain serves as its summer capital alongside Dehradun. Following the 96th Constitutional Amendment (2011) renaming Orissa to Odisha, MoRTH shifted Odisha’s prefix from OR to OD effective 1 September 2012.',
    },
    {
      id: 'gk-10',
      subject: 'States & RTO',
      topic: 'Central, East & Goa RTO',
      difficulty: 'Moderate',
      questionEn:
        'Which sequence gives the official RTO codes for Chhattisgarh (Raipur), Jharkhand (Ranchi), and Goa (Panaji) respectively?',
      questionHi:
        'छत्तीसगढ़ (रायपुर), झारखंड (रांची) और गोवा (पणजी) के आधिकारिक RTO कोड क्रमशः क्या हैं?',
      optionsEn: [
        'CH, JH, GO',
        'CT, JR, GA',
        'CG, JH, GA',
        'CG, JK, GO',
      ],
      optionsHi: [
        'CH, JH, GO',
        'CT, JR, GA',
        'CG, JH, GA',
        'CG, JK, GO',
      ],
      correctIndex: 2,
      shortcutTrick: 'Classic trap: CH is Chandigarh (UT), NOT Chhattisgarh (CG)! GoA = GA, JHar = JH.',
      standardSolution:
        'Chhattisgarh uses CG (capital: Raipur; CH belongs to Chandigarh), Jharkhand uses JH (capital: Ranchi; JK belongs to Jammu & Kashmir), and Goa uses GA (capital: Panaji). Chhattisgarh and Jharkhand were both carved out in November 2000.',
    },
    {
      id: 'gk-11',
      subject: 'States & RTO',
      topic: 'Shared Capital & RTO',
      difficulty: 'Easy',
      questionEn:
        'Which two states share the Union Territory of Chandigarh (RTO: CH) as their joint capital, and what are their respective RTO codes?',
      questionHi:
        'कौन-से दो राज्य केंद्र शासित प्रदेश चंडीगढ़ (RTO: CH) को अपनी संयुक्त राजधानी साझा करते हैं, और उनके RTO कोड क्रमशः क्या हैं?',
      optionsEn: [
        'Punjab (PN) and Haryana (HY)',
        'Punjab (PJ) and Haryana (HA)',
        'Punjab (PB) and Himachal Pradesh (HP)',
        'Punjab (PB) and Haryana (HR)',
      ],
      optionsHi: [
        'पंजाब (PN) और हरियाणा (HY)',
        'पंजाब (PJ) और हरियाणा (HA)',
        'पंजाब (PB) और हिमाचल प्रदेश (HP)',
        'पंजाब (PB) और हरियाणा (HR)',
      ],
      correctIndex: 3,
      shortcutTrick: 'First & last/key letters: PunjaB → PB, HaRyana → HR, CHandigarh → CH.',
      standardSolution:
        'Chandigarh (UT, RTO code CH) serves as the shared capital of Punjab (PB) and Haryana (HR). Haryana was carved out of Punjab on 1 November 1966 under the Punjab Reorganisation Act.',
    },
    {
      id: 'gk-12',
      subject: 'States & RTO',
      topic: 'Western & Central States',
      difficulty: 'Easy',
      questionEn: 'Which of the following State – Capital – RTO code rows is INCORRECT?',
      questionHi: 'निम्नलिखित में से कौन-सी राज्य – राजधानी – RTO कोड पंक्ति गलत है?',
      optionsEn: [
        'Maharashtra – Nagpur – MH',
        'Gujarat – Gandhinagar – GJ',
        'Rajasthan – Jaipur – RJ',
        'Madhya Pradesh – Bhopal – MP',
      ],
      optionsHi: [
        'महाराष्ट्र – नागपुर – MH',
        'गुजरात – गांधीनगर – GJ',
        'राजस्थान – जयपुर – RJ',
        'मध्य प्रदेश – भोपाल – MP',
      ],
      correctIndex: 0,
      shortcutTrick: 'Mumbai is Maharashtra’s capital (Nagpur is only the winter session city); Ahmedabad ≠ Gujarat’s capital (Gandhinagar is).',
      standardSolution:
        'The capital of Maharashtra (MH) is Mumbai, not Nagpur (Nagpur hosts the winter session of the state legislature). Gujarat (GJ) – Gandhinagar, Rajasthan (RJ) – Jaipur, and Madhya Pradesh (MP) – Bhopal are all correct.',
    },
    {
      id: 'gk-13',
      subject: 'States & RTO',
      topic: 'Southern States',
      difficulty: 'Easy',
      questionEn:
        'Which option correctly lists the capitals and RTO codes of Karnataka, Kerala, and Tamil Nadu?',
      questionHi:
        'निम्नलिखित में से कौन-सा विकल्प कर्नाटक, केरल और तमिलनाडु की राजधानियों और RTO कोड को सही दर्शाता है?',
      optionsEn: [
        'Bengaluru (KR), Kochi (KL), Chennai (TM)',
        'Bengaluru (KA), Thiruvananthapuram (KL), Chennai (TN)',
        'Mysuru (KA), Thiruvananthapuram (KL), Madurai (TN)',
        'Bengaluru (KN), Ernakulam (KR), Chennai (TN)',
      ],
      optionsHi: [
        'बेंगलुरु (KR), कोच्चि (KL), चेन्नई (TM)',
        'बेंगलुरु (KA), तिरुवनंतपुरम (KL), चेन्नई (TN)',
        'मैसूरु (KA), तिरुवनंतपुरम (KL), मदुरै (TN)',
        'बेंगलुरु (KN), एर्नाकुलम (KR), चेन्नई (TN)',
      ],
      correctIndex: 1,
      shortcutTrick: 'KArnAtaka → KA, KeraLa → KL, Tamil Nadu → TN (all three match first + key consonant/vowel).',
      standardSolution:
        'Karnataka (KA) has Bengaluru as capital; Kerala (KL) has Thiruvananthapuram (not Kochi); Tamil Nadu (TN) has Chennai. Along with Andhra Pradesh (AP) and Telangana (TG), these make the five peninsular southern states.',
    },
    {
      id: 'gk-14',
      subject: 'States & RTO',
      topic: 'Eastern, UP & Delhi NCR',
      difficulty: 'Easy',
      questionEn:
        'Which row correctly matches West Bengal, Bihar, Uttar Pradesh, and the NCT of Delhi with their capitals and RTO codes?',
      questionHi:
        'कौन-सा विकल्प पश्चिम बंगाल, बिहार, उत्तर प्रदेश और दिल्ली (NCT) की राजधानियों और RTO कोड को सही दर्शाता है?',
      optionsEn: [
        'Kolkata (WB), Patna (BH), Lucknow (UP), New Delhi (DL)',
        'Kolkata (WN), Patna (BR), Prayagraj (UP), New Delhi (DH)',
        'Kolkata (WB), Patna (BR), Lucknow (UP), New Delhi (DL)',
        'Howrah (WB), Patna (BR), Lucknow (UT), New Delhi (DL)',
      ],
      optionsHi: [
        'कोलकाता (WB), पटना (BH), लखनऊ (UP), नई दिल्ली (DL)',
        'कोलकाता (WN), पटना (BR), प्रयागराज (UP), नई दिल्ली (DH)',
        'कोलकाता (WB), पटना (BR), लखनऊ (UP), नई दिल्ली (DL)',
        'हावड़ा (WB), पटना (BR), लखनऊ (UT), नई दिल्ली (DL)',
      ],
      correctIndex: 2,
      shortcutTrick: 'Classic trap: BH is the pan-India “Bharat Series” plate—Bihar’s RTO code is BR!',
      standardSolution:
        'West Bengal (WB) – Kolkata; Bihar (BR, not BH) – Patna; Uttar Pradesh (UP) – Lucknow; and National Capital Territory of Delhi (DL) – New Delhi. (BH denotes the nationwide Bharat Series introduced in 2021 for transferable jobs.)',
    },

    // ==================== National Parks (8) ====================
    {
      id: 'gk-15',
      subject: 'National Parks',
      topic: 'One-Horned Rhinoceros',
      difficulty: 'Easy',
      questionEn:
        'Kaziranga National Park (Assam), inscribed as a UNESCO World Heritage Site in 1985, is globally famous for sheltering the largest population of which animal?',
      questionHi:
        '1985 में UNESCO विश्व धरोहर स्थल घोषित काजीरंगा राष्ट्रीय उद्यान (असम) किस जीव की सर्वाधिक आबादी के लिए विश्व प्रसिद्ध है?',
      optionsEn: [
        'Greater One-Horned Rhinoceros',
        'Asiatic Lion',
        'Snow Leopard',
        'Lion-tailed Macaque',
      ],
      optionsHi: [
        'भारतीय एक सींग वाला गैंडा',
        'एशियाई शेर',
        'हिम तेंदुआ',
        'शेर जैसी पूंछ वाला मकाक',
      ],
      correctIndex: 0,
      shortcutTrick: 'Kaziranga (Assam) = One-Horned Rhino; Manas (Assam) = Pygmy Hog & Golden Langur.',
      standardSolution:
        'Located along the Brahmaputra floodplains in Assam, Kaziranga National Park hosts over two-thirds of the world’s Greater One-Horned Rhinoceros (Rhinoceros unicornis) population. It was designated a UNESCO Natural World Heritage Site in 1985.',
    },
    {
      id: 'gk-16',
      subject: 'National Parks',
      topic: 'First National Park',
      difficulty: 'Easy',
      questionEn:
        'Which park in Uttarakhand was established in 1936 as Hailey National Park—India’s first National Park—and also launched Project Tiger in 1973?',
      questionHi:
        'उत्तराखंड का कौन-सा उद्यान 1936 में हैली नेशनल पार्क के रूप में स्थापित भारत का पहला राष्ट्रीय उद्यान था और जहाँ 1973 में प्रोजेक्ट टाइगर शुरू हुआ?',
      optionsEn: [
        'Rajaji National Park',
        'Valley of Flowers National Park',
        'Jim Corbett National Park',
        'Nanda Devi National Park',
      ],
      optionsHi: [
        'राजाजी राष्ट्रीय उद्यान',
        'फूलों की घाटी राष्ट्रीय उद्यान',
        'जिम कॉर्बेट राष्ट्रीय उद्यान',
        'नंदा देवी राष्ट्रीय उद्यान',
      ],
      correctIndex: 2,
      shortcutTrick: 'Hailey (1936) → Ramganga → Jim Corbett (Project Tiger launch: 1 April 1973).',
      standardSolution:
        'Jim Corbett National Park (Uttarakhand, Ramganga river basin) was created in 1936 as Hailey National Park, making it India’s oldest national park. It was renamed after naturalist Jim Corbett and became the launch site of Project Tiger on 1 April 1973.',
    },
    {
      id: 'gk-17',
      subject: 'National Parks',
      topic: 'Asiatic Lion Habitat',
      difficulty: 'Easy',
      questionEn:
        'Gir National Park in Gujarat is the only natural habitat in the world for which big cat?',
      questionHi: 'गुजरात स्थित गिर राष्ट्रीय उद्यान विश्व में किस बड़ी बिल्ली का एकमात्र प्राकृतिक आवास है?',
      optionsEn: ['Royal Bengal Tiger', 'Asiatic Lion', 'Clouded Leopard', 'Indian Cheetah'],
      optionsHi: ['रॉयल बंगाल टाइगर', 'एशियाई शेर', 'धूमिल तेंदुआ', 'भारतीय चीता'],
      correctIndex: 1,
      shortcutTrick: 'G-G-L: Gir = Gujarat = Asiatic Lion (Kuno NP in MP is for reintroduced cheetahs!).',
      standardSolution:
        'Gir Forest National Park (Junagadh/Gir Somnath/Amreli region of Gujarat) is the sole wild home of the Asiatic Lion (Panthera leo persica). Cheetahs reintroduced from Africa reside in Kuno National Park (Madhya Pradesh).',
    },
    {
      id: 'gk-18',
      subject: 'National Parks',
      topic: 'Floating National Park',
      difficulty: 'Moderate',
      questionEn:
        'Keibul Lamjao National Park in Manipur—the world’s only floating national park—is located on which lake and protects which endangered deer?',
      questionHi:
        'मणिपुर में स्थित विश्व का एकमात्र तैरता राष्ट्रीय उद्यान केबुल लामजाओ किस झील पर है और किस लुप्तप्राय हिरण का संरक्षण करता है?',
      optionsEn: [
        'Umiam Lake – Barking Deer',
        'Chilika Lake – Blackbuck',
        'Pulicat Lake – Sambar Deer',
        'Loktak Lake – Sangai (Brow-antlered Deer)',
      ],
      optionsHi: [
        'उमियम झील – भौंकने वाला हिरण',
        'चिल्का झील – काला हिरण',
        'पुलिकट झील – सांभर हिरण',
        'लोकटक झील – संगाई (डांसिंग डियर)',
      ],
      correctIndex: 3,
      shortcutTrick: 'Keibul + Loktak + Phumdis + Sangai ("dancing deer" of Manipur).',
      standardSolution:
        'Keibul Lamjao National Park floats on biomass islands called phumdis in Loktak Lake, Manipur. It is the last natural habitat of the Sangai (brow-antlered deer, Rucervus eldii eldii), popularly called the dancing deer.',
    },
    {
      id: 'gk-19',
      subject: 'National Parks',
      topic: 'Mangrove Delta',
      difficulty: 'Easy',
      questionEn:
        'Sundarbans National Park in West Bengal is famous for being the world’s largest mangrove ecosystem named after which tree, and hosts which apex predator?',
      questionHi:
        'पश्चिम बंगाल का सुंदरवन राष्ट्रीय उद्यान किस वृक्ष के नाम पर बने विश्व के सबसे बड़े मैंग्रोव डेल्टा और किस शीर्ष शिकारी के लिए प्रसिद्ध है?',
      optionsEn: [
        'Sundari tree – Royal Bengal Tiger',
        'Teak tree – Indian Leopard',
        'Sal tree – Asiatic Lion',
        'Deodar tree – Snow Leopard',
      ],
      optionsHi: [
        'सुंदरी वृक्ष – रॉयल बंगाल टाइगर',
        'सागौन वृक्ष – भारतीय तेंदुआ',
        'साल वृक्ष – एशियाई शेर',
        'देवदार वृक्ष – हिम तेंदुआ',
      ],
      correctIndex: 0,
      shortcutTrick: 'Sundarbans = Sundari mangrove + Ganga–Brahmaputra delta + swimming Bengal Tigers (UNESCO 1987).',
      standardSolution:
        'Named after the Sundari (Heritiera fomes) mangrove tree, Sundarbans spans the Ganga–Brahmaputra–Meghna delta in West Bengal (and Bangladesh). It is a UNESCO Natural World Heritage Site (1987) and Ramsar Wetland renowned for Royal Bengal Tigers.',
    },
    {
      id: 'gk-20',
      subject: 'National Parks',
      topic: 'Aravalli–Vindhya Tiger Reserve',
      difficulty: 'Moderate',
      questionEn:
        'Situated at the junction of the Aravalli and Vindhya hill ranges in Sawai Madhopur district (Rajasthan), which tiger reserve houses a historic UNESCO-listed hill fort?',
      questionHi:
        'राजस्थान के सवाई माधोपुर जिले में अरावली और विंध्य पर्वतमाला के संगम पर स्थित किस बाघ अभयारण्य के भीतर UNESCO-सूचीबद्ध ऐतिहासिक किला स्थित है?',
      optionsEn: [
        'Sariska Tiger Reserve',
        'Keoladeo National Park',
        'Desert National Park',
        'Ranthambore National Park',
      ],
      optionsHi: [
        'सरिस्का बाघ अभयारण्य',
        'केवलादेव राष्ट्रीय उद्यान',
        'मरु राष्ट्रीय उद्यान',
        'रणथंभौर राष्ट्रीय उद्यान',
      ],
      correctIndex: 3,
      shortcutTrick: 'Ranthambore = Fort + Tigers (Rajasthan); Keoladeo (Bharatpur) = Siberian cranes/migratory birds.',
      standardSolution:
        'Ranthambore National Park (Sawai Madhopur, Rajasthan) sits between the Banas and Chambal rivers at the Aravalli–Vindhya junction. It encompasses the 10th-century Ranthambore Fort, one of the six UNESCO Hill Forts of Rajasthan.',
    },
    {
      id: 'gk-21',
      subject: 'National Parks',
      topic: 'Western Ghats Biodiversity',
      difficulty: 'Moderate',
      questionEn:
        'Which Kerala national park in the Nilgiri Hills is renowned for tropical evergreen rainforests and the endangered Lion-tailed Macaque?',
      questionHi:
        'नीलगिरि पहाड़ियों में स्थित केरल का कौन-सा राष्ट्रीय उद्यान उष्णकटिबंधीय सदाबहार वर्षावनों और लुप्तप्राय शेर जैसी पूंछ वाले मकाक के लिए प्रसिद्ध है?',
      optionsEn: [
        'Periyar National Park',
        'Eravikulam National Park',
        'Silent Valley National Park',
        'Bandipur National Park',
      ],
      optionsHi: [
        'पेरियार राष्ट्रीय उद्यान',
        'एराविकुलम राष्ट्रीय उद्यान',
        'साइलेंट वैली राष्ट्रीय उद्यान',
        'बांदीपुर राष्ट्रीय उद्यान',
      ],
      correctIndex: 2,
      shortcutTrick: 'Silent Valley = Lion-tailed Macaque (Palakkad); Periyar = Elephants & Lake; Eravikulam = Nilgiri Tahr.',
      standardSolution:
        'Silent Valley National Park (Palakkad district, Kerala) lies in the Nilgiri Biosphere Reserve along the Kunthipuzha river and is famed for its pristine rainforest and Lion-tailed Macaque population. Periyar National Park (Idukki) is famous for elephants and Periyar Lake.',
    },
    {
      id: 'gk-22',
      subject: 'National Parks',
      topic: 'Largest NP & Flagship Species',
      difficulty: 'Hard',
      questionEn:
        'Which is India’s LARGEST National Park by area, located in Ladakh and famous for the Snow Leopard?',
      questionHi:
        'लद्दाख में स्थित और हिम तेंदुए के लिए प्रसिद्ध, क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राष्ट्रीय उद्यान कौन-सा है?',
      optionsEn: [
        'Dachigam National Park',
        'Hemis National Park',
        'Kanha National Park',
        'Namdapha National Park',
      ],
      optionsHi: [
        'दाचीगाम राष्ट्रीय उद्यान',
        'हेमिस राष्ट्रीय उद्यान',
        'कान्हा राष्ट्रीय उद्यान',
        'नामदफा राष्ट्रीय उद्यान',
      ],
      correctIndex: 1,
      shortcutTrick: 'Hemis (Ladakh, ~4,400 km²) = Largest + Snow Leopard; Dachigam (J&K) = Hangul; Kanha (MP) = Barasingha.',
      standardSolution:
        'Hemis National Park in Ladakh spans roughly 4,400 sq km, making it India’s largest National Park (and South Asia’s largest high-altitude park), globally noted for Snow Leopards. By contrast, Dachigam (J&K) protects the Hangul (Kashmir stag), and Kanha (MP) saved the hard-ground Barasingha (mascot: Bhoorsingh).',
    },

    // ==================== Classical Dances (7) ====================
    {
      id: 'gk-23',
      subject: 'Classical Dances',
      topic: 'Tamil Nadu Classical',
      difficulty: 'Easy',
      questionEn:
        'Bharatanatyam, India’s oldest classical dance tradition originally known as Sadir (Dasi Attam), originated in which state?',
      questionHi:
        'भारत की सबसे प्राचीन शास्त्रीय नृत्य परंपरा भरतनाट्यम (पूर्व नाम: सादिर/दासी अट्टम) की उत्पत्ति किस राज्य में हुई?',
      optionsEn: ['Andhra Pradesh', 'Tamil Nadu', 'Karnataka', 'Kerala'],
      optionsHi: ['आंध्र प्रदेश', 'तमिलनाडु', 'कर्नाटक', 'केरल'],
      correctIndex: 1,
      shortcutTrick: 'Bharatanatyam = Tamil Nadu (Rukmini Devi Arundale revived it at Kalakshetra, Chennai).',
      standardSolution:
        'Bharatanatyam traces its codification to Bharata Muni’s Natyashastra and Nandikeshvara’s Abhinaya Darpana, flourishing in Tamil Nadu temples. Rukmini Devi Arundale revitalized and renamed Sadir as Bharatanatyam in the 20th century.',
    },
    {
      id: 'gk-24',
      subject: 'Classical Dances',
      topic: 'Kerala Classical Dances',
      difficulty: 'Easy',
      questionEn:
        'Which pair of recognized Indian classical dances BOTH originate from the state of Kerala?',
      questionHi:
        'मान्यता प्राप्त भारतीय शास्त्रीय नृत्यों का कौन-सा युग्म दोनों केरल राज्य से संबंधित है?',
      optionsEn: [
        'Kathak and Kathakali',
        'Mohiniyattam and Kuchipudi',
        'Bharatanatyam and Mohiniyattam',
        'Kathakali and Mohiniyattam',
      ],
      optionsHi: [
        'कथक और कथकली',
        'मोहिनीअट्टम और कुचिपुड़ी',
        'भरतनाट्यम और मोहिनीअट्टम',
        'कथकली और मोहिनीअट्टम',
      ],
      correctIndex: 3,
      shortcutTrick: 'Kerala has the ONLY pair of classical dances: Kathakali (green/red makeup, Tandava) + Mohiniyattam (white-gold Kasavu, Lasya).',
      standardSolution:
        'Kerala uniquely gave birth to two of India’s eight Sangeet Natak Akademi classical dances: Kathakali (dramatic story-play with elaborate facial makeup like Pachcha/Kathi) and Mohiniyattam (graceful solo lasya dance dressed in white-and-gold Kasavu sarees).',
    },
    {
      id: 'gk-25',
      subject: 'Classical Dances',
      topic: 'Andhra Pradesh Classical',
      difficulty: 'Easy',
      questionEn:
        'Which classical dance form from Andhra Pradesh is famous for the “Tarangam” sequence, where dancers balance on the rim of a brass plate?',
      questionHi:
        'आंध्र प्रदेश का कौन-सा शास्त्रीय नृत्य “तरंगम” के लिए प्रसिद्ध है, जिसमें नर्तक पीतल की थाली के किनारे पर संतुलन बनाकर नृत्य करते हैं?',
      optionsEn: ['Kuchipudi', 'Odissi', 'Manipuri', 'Sattriya'],
      optionsHi: ['कुचिपुड़ी', 'ओडिसी', 'मणिपुरी', 'सत्त्रिया'],
      correctIndex: 0,
      shortcutTrick: 'Kuchipudi = Krishna district (AP) + brass plate Tarangam + Siddhendra Yogi.',
      standardSolution:
        'Kuchipudi derives its name from Kuchelapuram (Kuchipudi) village in Krishna district, Andhra Pradesh. Its hallmark item Tarangam showcases intricate footwork while standing on the edges of a brass plate, often holding a water pot on the head.',
    },
    {
      id: 'gk-26',
      subject: 'Classical Dances',
      topic: 'Odisha Classical',
      difficulty: 'Moderate',
      questionEn:
        'The “Tribhanga” (three-bent) posture and “Chowk” square stance, inspired by temple sculptures of Konark and Jagannath, characterize which classical dance?',
      questionHi:
        'कोणार्क और जगन्नाथ मंदिर की मूर्तियों से प्रेरित “त्रिभंग” मुद्रा और “चौक” स्थिति किस शास्त्रीय नृत्य की पहचान हैं?',
      optionsEn: ['Bharatanatyam', 'Manipuri', 'Odissi', 'Kathak'],
      optionsHi: ['भरतनाट्यम', 'मणिपुरी', 'ओडिसी', 'कथक'],
      correctIndex: 2,
      shortcutTrick: 'Odissi = Tribhanga (3 bends: head, torso, knee) + silver filigree jewelry + Guru Kelucharan Mohapatra.',
      standardSolution:
        'Odissi (from Odisha) is renowned for its fluid sculptural poses—especially Tribhanga (feminine three-body bend) and Chowk (masculine square stance). It was revived in the 20th century by gurus such as Kelucharan Mohapatra.',
    },
    {
      id: 'gk-27',
      subject: 'Classical Dances',
      topic: 'Manipur Classical',
      difficulty: 'Moderate',
      questionEn:
        'Which classical dance form is distinguished by Raslila themes, a stiff cylindrical skirt (potloi/kumil), and the absence of ankle bells (ghungroo)?',
      questionHi:
        'रासलीला विषयों, कठोर बेलनाकार स्कर्ट (पोटलोई/कुमिल) और घुंघरुओं के अभाव से कौन-सा शास्त्रीय नृत्य पहचाना जाता है?',
      optionsEn: ['Sattriya', 'Manipuri', 'Kathak', 'Mohiniyattam'],
      optionsHi: ['सत्त्रिया', 'मणिपुरी', 'कथक', 'मोहिनीअट्टम'],
      correctIndex: 1,
      shortcutTrick: 'Soft, circular, NO ghungroo + Raslila + Pung Cholom drum = Manipuri.',
      standardSolution:
        'Manipuri (from Manipur) emphasizes gentle, flowing, inward-turned movements devoid of loud ankle bells (ghungroo). Dancers portray Radha–Krishna Raslila wearing the ornate cylindrical potloi skirt, accompanied by the Pung drum and Kartal cymbals.',
    },
    {
      id: 'gk-28',
      subject: 'Classical Dances',
      topic: 'Assam Classical',
      difficulty: 'Moderate',
      questionEn:
        'Introduced by the 15th-century Vaishnava saint Srimanta Sankaradeva in monasteries (Sattras) of Assam, which dance was recognized as classical by Sangeet Natak Akademi in 2000?',
      questionHi:
        '15वीं शताब्दी के वैष्णव संत श्रीमंत शंकरदेव द्वारा असम के मठों (सत्रों) में शुरू किए गए किस नृत्य को संगीत नाटक अकादमी ने वर्ष 2000 में शास्त्रीय नृत्य की मान्यता दी?',
      optionsEn: ['Sattriya', 'Bihu', 'Chhau', 'Bagurumba'],
      optionsHi: ['सत्त्रिया', 'बिहू', 'छऊ', 'बागुरुम्बा'],
      correctIndex: 0,
      shortcutTrick: 'Sattra monasteries + Sankaradeva (Assam) + Year 2000 (youngest of the 8 classical dances) = Sattriya.',
      standardSolution:
        'Sattriya Nritya originated in Assam’s Vaishnavite Sattras founded by Srimanta Sankaradeva and his disciple Madhavadeva. On 15 November 2000, the Sangeet Natak Akademi recognized it as India’s eighth (and most recent) official classical dance form.',
    },
    {
      id: 'gk-29',
      subject: 'Classical Dances',
      topic: 'Kathak & Folk Dances',
      difficulty: 'Moderate',
      questionEn:
        'Which of the following classical/folk dance – state pairs is INCORRECT?',
      questionHi: 'निम्नलिखित में से कौन-सा शास्त्रीय/लोक नृत्य – राज्य युग्म गलत है?',
      optionsEn: [
        'Yakshagana – Karnataka',
        'Garba – Gujarat',
        'Bihu – Assam',
        'Kathak – Kerala',
      ],
      optionsHi: [
        'यक्षगान – कर्नाटक',
        'गरबा – गुजरात',
        'बिहू – असम',
        'कथक – केरल',
      ],
      correctIndex: 3,
      shortcutTrick: 'Kathak = North India / UP (Lucknow, Jaipur, Banaras gharanas); KathaKALI = Kerala!',
      standardSolution:
        'Kathak is the classical dance of North India (especially Uttar Pradesh, associated with Pandit Birju Maharaj and Lucknow/Jaipur/Banaras gharanas), NOT Kerala (which has Kathakali & Mohiniyattam). Yakshagana (Karnataka), Garba (Gujarat—UNESCO Intangible Heritage, Dec 2023), and Bihu (Assam) are correctly paired.',
    },

    // ==================== UNESCO Sites (7) ====================
    {
      id: 'gk-30',
      subject: 'UNESCO Sites',
      topic: 'Rock-Cut Caves',
      difficulty: 'Easy',
      questionEn:
        'Located in Maharashtra, which UNESCO site includes Buddhist, Hindu, AND Jain caves—highlighted by the monolithic Kailasa Temple (Cave 16) built by Rashtrakuta King Krishna I?',
      questionHi:
        'महाराष्ट्र में स्थित किस UNESCO स्थल में बौद्ध, हिंदू और जैन तीनों धर्मों की गुफाएँ हैं और राष्ट्रकूट राजा कृष्ण प्रथम द्वारा निर्मित एकाश्म कैलाश मंदिर (गुफा 16) स्थित है?',
      optionsEn: [
        'Ajanta Caves',
        'Elephanta Caves',
        'Ellora Caves',
        'Karla Caves',
      ],
      optionsHi: [
        'अजंता की गुफाएँ',
        'एलीफेंटा की गुफाएँ',
        'एलोरा की गुफाएँ',
        'कार्ला की गुफाएँ',
      ],
      correctIndex: 2,
      shortcutTrick: 'Ajanta = All Buddhist (murals); Ellora = All 3 religions + Cave 16 Kailasa monolithic temple (top-down cut).',
      standardSolution:
        'Ellora Caves (Chhatrapati Sambhajinagar district, Maharashtra; UNESCO 1983) features 34 rock-cut caves spanning Buddhism (1–12), Hinduism (13–29, including Kailasa Temple in Cave 16), and Jainism (30–34). Nearby Ajanta Caves (also 1983) are purely Buddhist.',
    },
    {
      id: 'gk-31',
      subject: 'UNESCO Sites',
      topic: 'Vijayanagara Ruins',
      difficulty: 'Easy',
      questionEn:
        'The Group of Monuments at Hampi (UNESCO 1986), famed for its Virupaksha Temple and Vittala Temple Stone Chariot, sits on the banks of which river in Karnataka?',
      questionHi:
        'विरुपाक्ष मंदिर और विट्ठल मंदिर के पत्थर के रथ के लिए प्रसिद्ध हम्पी के स्मारक समूह (UNESCO 1986) कर्नाटक में किस नदी के तट पर स्थित हैं?',
      optionsEn: ['Tungabhadra', 'Cauvery', 'Godavari', 'Krishna'],
      optionsHi: ['तुंगभद्रा', 'कावेरी', 'गोदावरी', 'कृष्णा'],
      correctIndex: 0,
      shortcutTrick: 'Hampi (capital of Vijayanagara) = Karnataka + Tungabhadra river (also featured on ₹50 note!).',
      standardSolution:
        'Hampi, the ruined 14th–16th century capital of the Vijayanagara Empire, lies along the Tungabhadra river in Karnataka. The iconic Stone Chariot of the Vittala Temple also appears on the reverse of the Indian ₹50 banknote.',
    },
    {
      id: 'gk-32',
      subject: 'UNESCO Sites',
      topic: 'Chandela Temples',
      difficulty: 'Moderate',
      questionEn:
        'The Khajuraho Group of Monuments (Madhya Pradesh, UNESCO 1986), showcasing Nagara-style Hindu and Jain temples such as Kandariya Mahadeva, was built by which dynasty?',
      questionHi:
        'कंदरिया महादेव जैसे नागर शैली के हिंदू और जैन मंदिरों वाले खजुराहो स्मारक समूह (मध्य प्रदेश, UNESCO 1986) का निर्माण किस राजवंश ने करवाया था?',
      optionsEn: ['Pallava Dynasty', 'Chola Dynasty', 'Eastern Ganga Dynasty', 'Chandela Dynasty'],
      optionsHi: ['पल्लव राजवंश', 'चोल राजवंश', 'पूर्वी गंग राजवंश', 'चंदेल राजवंश'],
      correctIndex: 3,
      shortcutTrick: 'Khajuraho = Chandela (MP, 950–1050 CE); Konark = Eastern Ganga; Brihadeeswarar = Chola.',
      standardSolution:
        'Built largely between 950 and 1050 CE by the Chandela Rajput rulers, the Khajuraho temples in Chhatarpur district, Madhya Pradesh, are acclaimed for Nagara-style shikhara architecture and intricate sculptures spanning Hindu and Jain traditions.',
    },
    {
      id: 'gk-33',
      subject: 'UNESCO Sites',
      topic: 'Odisha Sun Temple',
      difficulty: 'Easy',
      questionEn:
        'Known as the “Black Pagoda,” the 13th-century Konark Sun Temple in Odisha (UNESCO 1984) was built by which ruler in the shape of a colossal chariot?',
      questionHi:
        '“ब्लैक पैगोडा” के नाम से प्रसिद्ध 13वीं शताब्दी के कोणार्क सूर्य मंदिर (ओडिशा, UNESCO 1984) का निर्माण एक विशाल रथ के रूप में किस शासक ने करवाया था?',
      optionsEn: [
        'Rajaraja Chola I',
        'Narasimhadeva I',
        'Krishnadevaraya',
        'Harshavardhana',
      ],
      optionsHi: [
        'राजराजा चोल प्रथम',
        'नरसिंहदेव प्रथम',
        'कृष्णदेवराय',
        'हर्षवर्धन',
      ],
      correctIndex: 1,
      shortcutTrick: 'Konark = Narasimhadeva I (Eastern Ganga) + 12 pairs (24) wheels + 7 horses + ₹10 note!',
      standardSolution:
        'King Narasimhadeva I of the Eastern Ganga dynasty commissioned the Konark Sun Temple around 1250 CE. Designed as Surya’s giant chariot with 24 carved wheels and 7 horses, European sailors called it the “Black Pagoda” (contrast: Jagannath Puri = “White Pagoda”).',
    },
    {
      id: 'gk-34',
      subject: 'UNESCO Sites',
      topic: 'Mauryan Buddhist Heritage',
      difficulty: 'Moderate',
      questionEn:
        'The Great Stupa at Sanchi in Madhya Pradesh (UNESCO 1989), famous for its four intricately carved gateways (toranas), was originally commissioned by which emperor?',
      questionHi:
        'चार नक्काशीदार तोरण द्वारों के लिए प्रसिद्ध मध्य प्रदेश स्थित सांची का महान स्तूप (UNESCO 1989) मूल रूप से किस सम्राट द्वारा बनवाया गया था?',
      optionsEn: ['Chandragupta Maurya', 'Kanishka', 'Emperor Ashoka', 'Samudragupta'],
      optionsHi: ['चंद्रगुप्त मौर्य', 'कनिष्क', 'सम्राट अशोक', 'समुद्रगुप्त'],
      correctIndex: 2,
      shortcutTrick: 'Sanchi (Raisen, MP) = Ashoka (3rd c. BCE) + ₹200 note reverse motif.',
      standardSolution:
        'The original brick core of the Great Stupa at Sanchi (near Bhopal, Madhya Pradesh) was commissioned by Mauryan Emperor Ashoka in the 3rd century BCE, later encased in stone and adorned with carved toranas during the Shunga and Satavahana periods.',
    },
    {
      id: 'gk-35',
      subject: 'UNESCO Sites',
      topic: 'Mughal Capital',
      difficulty: 'Easy',
      questionEn:
        'Which red-sandstone Mughal capital city in Uttar Pradesh (UNESCO 1986) was built by Emperor Akbar and features the towering Buland Darwaza commemorating his Gujarat victory?',
      questionHi:
        'अकबर द्वारा निर्मित और गुजरात विजय की स्मृति में बनाए गए भव्य बुलंद दरवाज़े वाला उत्तर प्रदेश का कौन-सा लाल बलुआ पत्थर मुगल शहर UNESCO (1986) स्थल है?',
      optionsEn: ['Fatehpur Sikri', 'Agra Fort', 'Humayun’s Tomb', 'Sikandra'],
      optionsHi: ['फतेहपुर सीकरी', 'आगरा किला', 'हुमायूँ का मकबरा', 'सिकंदरा'],
      correctIndex: 0,
      shortcutTrick: 'Akbar + Gujarat win → Buland Darwaza → Fatehpur Sikri (1986); compare with Natural site Kaziranga (1985).',
      standardSolution:
        'Fatehpur Sikri (Agra district, UP) served as Akbar’s capital (1571–1585) and includes Jama Masjid, Panch Mahal, and Buland Darwaza (world’s highest gateway). Unlike cultural sites such as Fatehpur Sikri, Kaziranga (Assam, 1985) is a UNESCO Natural site.',
    },
    {
      id: 'gk-36',
      subject: 'UNESCO Sites',
      topic: 'Recent UNESCO Inscriptions',
      difficulty: 'Hard',
      questionEn:
        'Which Harappan (Indus Valley) city in Gujarat became India’s 40th UNESCO World Heritage Site in 2021, famed for its advanced water-conservation reservoirs?',
      questionHi:
        'उन्नत जल-संरक्षण जलाशयों के लिए प्रसिद्ध गुजरात का कौन-सा हड़प्पा (सिंधु घाटी) नगर 2021 में भारत का 40वाँ UNESCO विश्व धरोहर स्थल बना?',
      optionsEn: ['Lothal', 'Kalibangan', 'Rakhigarhi', 'Dholavira'],
      optionsHi: ['लोथल', 'कालीबंगा', 'राखीगढ़ी', 'धोलावीरा'],
      correctIndex: 3,
      shortcutTrick: 'Recent timeline: 40th Dholavira (’21) → 41st Santiniketan (’23) → 42nd Hoysalas (’23) → 43rd Moidams (’24) → 44th Maratha Forts (’25) → 45th Sarnath (’26).',
      standardSolution:
        'Dholavira (Kutch, Gujarat) became India’s 40th UNESCO site in July 2021 (after 39th Ramappa Temple, Telangana). Later additions: 41st Santiniketan (WB, 2023), 42nd Sacred Ensembles of the Hoysalas (Karnataka, 2023), 43rd Moidams of Assam (2024), 44th Maratha Military Landscapes (2025: 11 MH forts + Gingee Fort, TN), and 45th Ancient Buddhist Site of Sarnath (UP, July 2026).',
    },

    // ==================== Rivers & Dams (7) ====================
    {
      id: 'gk-37',
      subject: 'Rivers & Dams',
      topic: 'Longest Dam',
      difficulty: 'Easy',
      questionEn:
        'Hirakud Dam—India’s longest major earthen dam (~25.8 km including dykes)—is built across which river in Odisha?',
      questionHi:
        'भारत का सबसे लंबा प्रमुख मिट्टी का बांध हीराकुंड बांध (डाइक सहित लगभग 25.8 किमी) ओडिशा में किस नदी पर बना है?',
      optionsEn: ['Godavari', 'Mahanadi', 'Brahmani', 'Subarnarekha'],
      optionsHi: ['गोदावरी', 'महानदी', 'ब्राह्मणी', 'सुवर्णरेखा'],
      correctIndex: 1,
      shortcutTrick: 'Hi-Ma-O: Hirakud = Mahanadi = Odisha (Sambalpur); Longest ≠ Tallest (Tehri)!',
      standardSolution:
        'Built across the Mahanadi river near Sambalpur, Odisha, and inaugurated in 1957, Hirakud Dam is the longest major earthen dam in India (main dam 4.8 km; total length ~25.8 km with dykes).',
    },
    {
      id: 'gk-38',
      subject: 'Rivers & Dams',
      topic: 'Tallest Dam',
      difficulty: 'Easy',
      questionEn:
        'Which dam in Uttarakhand—rising to 260.5 metres on the Bhagirathi river—is India’s tallest dam?',
      questionHi:
        'उत्तराखंड में भागीरथी नदी पर 260.5 मीटर ऊँचाई वाला भारत का सबसे ऊँचा बांध कौन-सा है?',
      optionsEn: ['Bhakra Dam', 'Sardar Sarovar Dam', 'Idukki Dam', 'Tehri Dam'],
      optionsHi: ['भाखड़ा बांध', 'सरदार सरोवर बांध', 'इडुक्की बांध', 'टिहरी बांध'],
      correctIndex: 3,
      shortcutTrick: 'Tallest = Tehri (260.5 m, Bhagirathi); Highest Gravity = Bhakra (226 m, Sutlej); Longest = Hirakud (Mahanadi).',
      standardSolution:
        'Tehri Dam on the Bhagirathi river (near its confluence with the Bhilangna) in Uttarakhand is a 260.5-metre rock-and-earth-fill embankment dam, making it the tallest dam in India.',
    },
    {
      id: 'gk-39',
      subject: 'Rivers & Dams',
      topic: 'Gravity Dam & Reservoir',
      difficulty: 'Moderate',
      questionEn:
        'The Bhakra-Nangal multipurpose project, creating the Gobind Sagar reservoir across the Himachal Pradesh–Punjab border, is constructed on which river?',
      questionHi:
        'हिमाचल प्रदेश–पंजाब सीमा पर गोबिंद सागर जलाशय बनाने वाली भाखड़ा-नांगल बहुउद्देशीय परियोजना किस नदी पर निर्मित है?',
      optionsEn: ['Beas', 'Ravi', 'Sutlej', 'Chenab'],
      optionsHi: ['ब्यास', 'रावी', 'सतलुज', 'चिनाब'],
      correctIndex: 2,
      shortcutTrick: 'Bha-Su-G: Bhakra = Sutlej = Gobind Sagar (called “New Temple of Resurgent India” by Nehru).',
      standardSolution:
        'Bhakra Dam (226 m) on the Sutlej river in Bilaspur (HP), paired with downstream Nangal Dam (Punjab), is India’s highest straight gravity dam. Its reservoir is named Gobind Sagar after Guru Gobind Singh.',
    },
    {
      id: 'gk-40',
      subject: 'Rivers & Dams',
      topic: 'West-Flowing Rivers & Dam',
      difficulty: 'Easy',
      questionEn:
        'The Sardar Sarovar Dam at Ekta Nagar (Kevadia), Gujarat, is built on which west-flowing river?',
      questionHi:
        'गुजरात के एकता नगर (केवड़िया) में स्थित सरदार सरोवर बांध किस पश्चिम की ओर बहने वाली नदी पर बना है?',
      optionsEn: ['Narmada', 'Sabarmati', 'Mahi', 'Tapti'],
      optionsHi: ['नर्मदा', 'साबरमती', 'माही', 'ताप्ती'],
      correctIndex: 0,
      shortcutTrick: 'Sardar Sarovar & Statue of Unity = Narmada (flows between Vindhya & Satpura ranges).',
      standardSolution:
        'Sardar Sarovar Dam is a concrete gravity dam across the Narmada river in Narmada district, Gujarat, supplying water and hydroelectric power to Gujarat, Madhya Pradesh, Maharashtra, and Rajasthan.',
    },
    {
      id: 'gk-41',
      subject: 'Rivers & Dams',
      topic: 'Masonry Dam',
      difficulty: 'Moderate',
      questionEn:
        'Nagarjuna Sagar Dam, straddling the border of Telangana and Andhra Pradesh, is built across which peninsular river?',
      questionHi:
        'तेलंगाना और आंध्र प्रदेश की सीमा पर स्थित नागार्जुन सागर बांध किस प्रायद्वीपीय नदी पर बनाया गया है?',
      optionsEn: ['Godavari', 'Krishna', 'Tungabhadra', 'Penna'],
      optionsHi: ['गोदावरी', 'कृष्णा', 'तुंगभद्रा', 'पेन्ना'],
      correctIndex: 1,
      shortcutTrick: 'Mahabharata link: Arjun (Nagarjuna) ↔ Krishna river! (Srisailam is also on Krishna.)',
      standardSolution:
        'Nagarjuna Sagar Dam is one of the world’s largest masonry dams, built on the Krishna river between Nalgonda district (Telangana) and Palnadu district (Andhra Pradesh).',
    },
    {
      id: 'gk-42',
      subject: 'Rivers & Dams',
      topic: 'Major Lakes of India',
      difficulty: 'Moderate',
      questionEn:
        'Which lake in Jammu and Kashmir—fed by the Jhelum river—is India’s largest freshwater lake?',
      questionHi:
        'झेलम नदी से पोषित जम्मू और कश्मीर की कौन-सी झील भारत की सबसे बड़ी मीठे पानी की झील है?',
      optionsEn: ['Dal Lake', 'Chilika Lake', 'Loktak Lake', 'Wular Lake'],
      optionsHi: ['डल झील', 'चिल्का झील', 'लोकटक झील', 'वुलर झील'],
      correctIndex: 3,
      shortcutTrick: 'Largest Freshwater = Wular (J&K); Largest Brackish Lagoon = Chilika (Odisha); NE Floating = Loktak (Manipur).',
      standardSolution:
        'Wular Lake in Bandipora district (Jammu & Kashmir) is India’s largest freshwater lake (fed by the Jhelum river and formed by tectonic activity). By comparison, Chilika (Odisha) is Asia’s largest brackish-water lagoon, and Loktak (Manipur) is North-East India’s largest freshwater lake.',
    },
    {
      id: 'gk-43',
      subject: 'Rivers & Dams',
      topic: 'Drainage Patterns',
      difficulty: 'Moderate',
      questionEn:
        'Which pair consists EXCLUSIVELY of west-flowing peninsular rivers that drain into the Arabian Sea forming estuaries instead of deltas?',
      questionHi:
        'निम्नलिखित में से किस युग्म की दोनों नदियाँ पश्चिम की ओर बहकर डेल्टा के बजाय ज्वारनदमुख (एस्चुअरी) बनाती हुई अरब सागर में गिरती हैं?',
      optionsEn: [
        'Narmada and Tapti (Tapi)',
        'Godavari and Krishna',
        'Mahanadi and Cauvery',
        'Brahmaputra and Ganga',
      ],
      optionsHi: [
        'नर्मदा और ताप्ती (तापी)',
        'गोदावरी और कृष्णा',
        'महानदी और कावेरी',
        'ब्रह्मपुत्र और गंगा',
      ],
      correctIndex: 0,
      shortcutTrick: 'Na-Ta-Ma (Narmada, Tapti, Mahi) → West → Arabian Sea (Estuary); Go-Kr-Ka-Ma → East → Bay of Bengal (Delta).',
      standardSolution:
        'Narmada and Tapti (Tapi) flow westward through structural rift valleys into the Arabian Sea, forming estuaries rather than deltas. By contrast, Godavari (“Dakshin Ganga”), Krishna, Mahanadi, Cauvery, Ganga, and Brahmaputra (known as Yarlung Tsangpo in Tibet and Siang/Dihang in Arunachal Pradesh) drain eastward into the Bay of Bengal.',
    },

    // ==================== Indian Polity (7) ====================
    {
      id: 'gk-44',
      subject: 'Indian Polity',
      topic: 'Fundamental Rights & Writs',
      difficulty: 'Easy',
      questionEn:
        'Which Article of the Indian Constitution—empowering citizens to move the Supreme Court via 5 writs—was called the “Heart and Soul of the Constitution” by Dr. B. R. Ambedkar?',
      questionHi:
        'डॉ. बी. आर. अम्बेडकर ने भारतीय संविधान के किस अनुच्छेद (जिसके तहत 5 रिट जारी की जाती हैं) को “संविधान का हृदय और आत्मा” कहा था?',
      optionsEn: ['Article 17', 'Article 21A', 'Article 32', 'Article 226'],
      optionsHi: ['अनुच्छेद 17', 'अनुच्छेद 21A', 'अनुच्छेद 32', 'अनुच्छेद 226'],
      correctIndex: 2,
      shortcutTrick: 'SC writs = Art 32 (“Heart & Soul”); HC writs = Art 226; Untouchability = Art 17; RTE = Art 21A.',
      standardSolution:
        'Article 32 guarantees the Right to Constitutional Remedies, enabling direct petitions to the Supreme Court for writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari). High Courts exercise writ jurisdiction under Article 226.',
    },
    {
      id: 'gk-45',
      subject: 'Indian Polity',
      topic: 'DPSP & Fundamental Duties',
      difficulty: 'Moderate',
      questionEn: 'Which of the following Constitutional Article – Subject pairs is INCORRECT?',
      questionHi: 'निम्नलिखित में से कौन-सा संवैधानिक अनुच्छेद – विषय युग्म गलत है?',
      optionsEn: [
        'Article 40 – Organisation of Village Panchayats',
        'Article 44 – Uniform Civil Code for citizens',
        'Article 51A – Fundamental Duties (Part IV-A)',
        'Article 17 – Right to Education (6–14 years)',
      ],
      optionsHi: [
        'अनुच्छेद 40 – ग्राम पंचायतों का संगठन',
        'अनुच्छेद 44 – नागरिकों के लिए समान नागरिक संहिता',
        'अनुच्छेद 51A – मौलिक कर्तव्य (भाग IV-A)',
        'अनुच्छेद 17 – शिक्षा का अधिकार (6–14 वर्ष)',
      ],
      correctIndex: 3,
      shortcutTrick: 'Art 17 = Abolition of Untouchability; Art 21A = Right to Education (inserted by 86th Amendment, 2002).',
      standardSolution:
        'Article 17 deals with Abolition of Untouchability, NOT Right to Education (which is Article 21A, added by the 86th Amendment Act, 2002). Articles 40 (Village Panchayats), 44 (Uniform Civil Code), and 51A (Fundamental Duties—added by the 42nd Amendment, 1976) are all correctly matched.',
    },
    {
      id: 'gk-46',
      subject: 'Indian Polity',
      topic: 'Executive & Parliament',
      difficulty: 'Moderate',
      questionEn:
        'Under which Article of the Constitution is the President of India empowered to grant pardons, reprieves, respites, or remissions of punishment?',
      questionHi:
        'संविधान के किस अनुच्छेद के अंतर्गत भारत के राष्ट्रपति को क्षमादान, प्रविलंबन, विराम या परिहार प्रदान करने की शक्ति प्राप्त है?',
      optionsEn: ['Article 61', 'Article 72', 'Article 110', 'Article 123'],
      optionsHi: ['अनुच्छेद 61', 'अनुच्छेद 72', 'अनुच्छेद 110', 'अनुच्छेद 123'],
      correctIndex: 1,
      shortcutTrick: '61 = President Impeachment; 72 = Pardon; 110 = Money Bill; 123 = Ordinance.',
      standardSolution:
        'Article 72 grants pardoning powers to the President (including for death sentences and court-martial punishments). By contrast, Article 61 covers Presidential impeachment, Article 110 defines a Money Bill (certified by the Lok Sabha Speaker), and Article 123 covers Presidential ordinances.',
    },
    {
      id: 'gk-47',
      subject: 'Indian Polity',
      topic: 'Constitutional Bodies',
      difficulty: 'Easy',
      questionEn:
        'Which pair of Articles establishes the Finance Commission of India and the Election Commission of India respectively?',
      questionHi:
        'क्रमशः भारत के वित्त आयोग और भारत के निर्वाचन आयोग की स्थापना किन दो अनुच्छेदों के अंतर्गत होती है?',
      optionsEn: [
        'Article 280 and Article 324',
        'Article 263 and Article 315',
        'Article 280 and Article 315',
        'Article 324 and Article 280',
      ],
      optionsHi: [
        'अनुच्छेद 280 और अनुच्छेद 324',
        'अनुच्छेद 263 और अनुच्छेद 315',
        'अनुच्छेद 280 और अनुच्छेद 315',
        'अनुच्छेद 324 और अनुच्छेद 280',
      ],
      correctIndex: 0,
      shortcutTrick: '280 = Finance Commission (₹); 315 = UPSC; 324 = Election Commission (Votes).',
      standardSolution:
        'Article 280 mandates the President to constitute the Finance Commission every five years (or earlier) to recommend Union–State tax devolution. Article 324 vests superintendence, direction, and control of elections in the Election Commission of India.',
    },
    {
      id: 'gk-48',
      subject: 'Indian Polity',
      topic: 'Emergency & Amendments',
      difficulty: 'Easy',
      questionEn:
        'Among India’s three Emergency provisions (Articles 352, 356, and 360), which Article has NEVER been proclaimed in India so far?',
      questionHi:
        'भारत के तीन आपातकाल प्रावधानों (अनुच्छेद 352, 356 और 360) में से कौन-सा अनुच्छेद अब तक भारत में कभी लागू नहीं किया गया है?',
      optionsEn: [
        'Article 352 (National Emergency)',
        'Article 356 (President’s Rule)',
        'Article 360 (Financial Emergency)',
        'Article 368 (Amendment Procedure)',
      ],
      optionsHi: [
        'अनुच्छेद 352 (राष्ट्रीय आपातकाल)',
        'अनुच्छेद 356 (राष्ट्रपति शासन)',
        'अनुच्छेद 360 (वित्तीय आपातकाल)',
        'अनुच्छेद 368 (संविधान संशोधन प्रक्रिया)',
      ],
      correctIndex: 2,
      shortcutTrick: 'Gap of +4: 352 (National—3 times) → 356 (State—many) → 360 (Financial—0 times!); 368 = Amendment.',
      standardSolution:
        'Financial Emergency under Article 360 has never been declared in India. National Emergency (Article 352) was proclaimed in 1962, 1971, and 1975, and President’s Rule (Article 356) has been imposed numerous times. Article 368 governs Parliament’s power to amend the Constitution.',
    },
    {
      id: 'gk-49',
      subject: 'Indian Polity',
      topic: 'Landmark Amendments',
      difficulty: 'Moderate',
      questionEn:
        'Which Constitutional Amendment lowered the minimum voting age for Lok Sabha and State Assembly elections from 21 to 18 years (amending Article 326)?',
      questionHi:
        'किस संविधान संशोधन द्वारा अनुच्छेद 326 में संशोधन कर लोकसभा और राज्य विधानसभा चुनावों में मतदान की न्यूनतम आयु 21 वर्ष से घटाकर 18 वर्ष कर दी गई?',
      optionsEn: [
        '42nd Amendment Act, 1976',
        '61st Amendment Act, 1988',
        '44th Amendment Act, 1978',
        '73rd Amendment Act, 1992',
      ],
      optionsHi: [
        '42वाँ संशोधन अधिनियम, 1976',
        '61वाँ संशोधन अधिनियम, 1988',
        '44वाँ संशोधन अधिनियम, 1978',
        '73वाँ संशोधन अधिनियम, 1992',
      ],
      correctIndex: 1,
      shortcutTrick: '61st (enforced 28 Mar 1989) = 21→18; 42nd = “Mini-Constitution”; 44th = Right to Property → Art 300A.',
      standardSolution:
        'The 61st Constitutional Amendment Act, 1988 (came into force on 28 March 1989) lowered the voting age from 21 to 18 years. By contrast, the 42nd Amendment (1976) added Socialist, Secular, Integrity & Fundamental Duties, while the 44th Amendment (1978) moved Right to Property to Article 300A.',
    },
    {
      id: 'gk-50',
      subject: 'Indian Polity',
      topic: '73rd, 86th & 101st Amendments',
      difficulty: 'Hard',
      questionEn:
        'Which pair correctly matches the Constitutional Amendment with its milestone reform?',
      questionHi:
        'निम्नलिखित में से कौन-सा विकल्प संविधान संशोधन और उसके प्रमुख सुधार को सही दर्शाता है?',
      optionsEn: [
        '73rd Amendment – Panchayati Raj; 101st Amendment – GST',
        '73rd Amendment – GST; 86th Amendment – Panchayati Raj',
        '74th Amendment – Panchayati Raj; 101st Amendment – Right to Education',
        '86th Amendment – GST; 101st Amendment – Right to Education',
      ],
      optionsHi: [
        '73वाँ संशोधन – पंचायती राज; 101वाँ संशोधन – GST',
        '73वाँ संशोधन – GST; 86वाँ संशोधन – पंचायती राज',
        '74वाँ संशोधन – पंचायती राज; 101वाँ संशोधन – शिक्षा का अधिकार',
        '86वाँ संशोधन – GST; 101वाँ संशोधन – शिक्षा का अधिकार',
      ],
      correctIndex: 0,
      shortcutTrick: '73rd (1992) = Rural Panchayats (11th Sch.); 86th (2002) = Art 21A RTE; 101st (2016) = ₹101 “shagun” for GST!',
      standardSolution:
        'The 73rd Amendment Act (1992) gave constitutional status to Panchayati Raj Institutions (Part IX, 11th Schedule; 74th covered Municipalities). The 86th Amendment (2002) inserted Article 21A (Right to Education). The 101st Amendment Act (2016, effective 1 July 2017) introduced the Goods and Services Tax (GST).',
    },
  ],
};
