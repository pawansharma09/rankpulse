export const ntpcFullMockPack = {
  id: 'pack-ntpc-full-mock',
  titleEn: 'RRB NTPC Full Mixed Mock',
  titleHi: 'RRB NTPC पूर्ण मिश्रित मॉक टेस्ट',
  subtitleEn: '50-question CBT sprint across Maths, Reasoning & General Awareness',
  subtitleHi: 'गणित, रीजनिंग और सामान्य जागरूकता के 50 प्रश्नों का CBT स्प्रिंट',
  examTag: 'RRB NTPC',
  difficulty: 'Moderate',
  defaultDurationMin: 45,
  defaultNegativeMark: 1 / 3,
  descriptionEn:
    '50 realistic TCS iON-style railway questions with accurate Hindi translations, 10-second shortcuts, and step-by-step solutions.',
  descriptionHi:
    'सटीक हिंदी अनुवाद, 10-सेकंड शॉर्टकट और चरण-दर-चरण हल के साथ रेलवे परीक्षा पैटर्न पर आधारित 50 प्रश्न।',
  questions: [
    // ==================== MATHEMATICS (17) ====================
    {
      id: 'ntpc-01',
      subject: 'Mathematics',
      topic: 'Trains & Platforms',
      difficulty: 'Easy',
      questionEn:
        'Two trains of lengths 160 m and 140 m are running towards each other on parallel tracks at 54 km/h and 36 km/h respectively. How long will they take to cross each other completely?',
      questionHi:
        '160 मीटर और 140 मीटर लंबी दो ट्रेनें समानांतर पटरियों पर क्रमशः 54 किमी/घंटा और 36 किमी/घंटा की गति से एक-दूसरे की ओर चल रही हैं। वे एक-दूसरे को पूरी तरह पार करने में कितना समय लेंगी?',
      optionsEn: ['10 seconds', '12 seconds', '15 seconds', '18 seconds'],
      optionsHi: ['10 सेकंड', '12 सेकंड', '15 सेकंड', '18 सेकंड'],
      correctIndex: 1,
      shortcutTrick:
        'Opposite direction → add speeds: 54 + 36 = 90 km/h = 25 m/s. Total length = 300 m. Time = 300 ÷ 25 = 12 s.',
      standardSolution:
        'Step 1: Combined length (distance) = 160 + 140 = 300 m.\nStep 2: Relative speed (opposite direction) = 54 + 36 = 90 km/h.\nStep 3: Convert to m/s: 90 × (5/18) = 25 m/s.\nStep 4: Time = 300 ÷ 25 = 12 seconds.',
    },
    {
      id: 'ntpc-02',
      subject: 'Mathematics',
      topic: 'Time & Work',
      difficulty: 'Hard',
      questionEn:
        'A, B, and C can finish a piece of work independently in 12, 18, and 36 days respectively. All three start working together; A leaves after 2 days and B leaves 3 days before the work is completed. In how many total days is the work finished?',
      questionHi:
        'A, B और C अकेले किसी कार्य को क्रमशः 12, 18 और 36 दिनों में पूरा कर सकते हैं। तीनों एक साथ कार्य शुरू करते हैं; A 2 दिन बाद कार्य छोड़ देता है और B कार्य पूरा होने से 3 दिन पहले छोड़ देता है। पूरा कार्य कुल कितने दिनों में समाप्त हुआ?',
      optionsEn: ['9 days', '10 days', '11 days', '12 days'],
      optionsHi: ['9 दिन', '10 दिन', '11 दिन', '12 दिन'],
      correctIndex: 3,
      shortcutTrick:
        'LCM = 36 units (A=3, B=2, C=1). First 2 days (A+B+C) = 12. Last 3 days (C) = 3. Remaining 21 ÷ (B+C=3) = 7 days. Total = 2 + 7 + 3 = 12 days.',
      standardSolution:
        'Take total work = LCM(12, 18, 36) = 36 units.\nDaily efficiencies: A = 36/12 = 3, B = 36/18 = 2, C = 36/36 = 1 unit/day.\nWork done in first 2 days by A, B, C = 2 × (3 + 2 + 1) = 12 units.\nWork done in last 3 days by C alone = 3 × 1 = 3 units.\nRemaining work done by B and C together = 36 − 12 − 3 = 21 units.\nTime taken by B + C = 21 ÷ (2 + 1) = 7 days.\nTotal time = 2 + 7 + 3 = 12 days.',
    },
    {
      id: 'ntpc-03',
      subject: 'Mathematics',
      topic: 'Simple & Compound Interest',
      difficulty: 'Moderate',
      questionEn:
        'What is the difference between the compound interest (compounded annually) and the simple interest on ₹12,500 at 8% per annum for 2 years?',
      questionHi:
        '₹12,500 पर 8% वार्षिक ब्याज दर से 2 वर्षों के लिए चक्रवृद्धि ब्याज (वार्षिक रूप से संयोजित) और साधारण ब्याज के बीच कितना अंतर है?',
      optionsEn: ['₹64', '₹75', '₹80', '₹96'],
      optionsHi: ['₹64', '₹75', '₹80', '₹96'],
      correctIndex: 2,
      shortcutTrick:
        'For 2 years: CI − SI = P × (R/100)² = 12,500 × (8/100)² = 12,500 × 64/10,000 = ₹80.',
      standardSolution:
        'Simple Interest (SI) = (12,500 × 8 × 2) / 100 = ₹2,000.\nFor Compound Interest: Year 1 interest = 8% of 12,500 = ₹1,000.\nYear 2 interest = 8% of (12,500 + 1,000) = 8% of 13,500 = ₹1,080.\nTotal CI = 1,000 + 1,080 = ₹2,080.\nDifference (CI − SI) = 2,080 − 2,000 = ₹80.',
    },
    {
      id: 'ntpc-04',
      subject: 'Mathematics',
      topic: 'Profit & Loss',
      difficulty: 'Easy',
      questionEn:
        'By selling an article for ₹1,080, a shopkeeper incurs a loss of 10%. At what price must he sell it to gain a profit of 20%?',
      questionHi:
        'एक वस्तु को ₹1,080 में बेचने पर एक दुकानदार को 10% की हानि होती है। 20% का लाभ कमाने के लिए उसे वह वस्तु किस मूल्य पर बेचनी चाहिए?',
      optionsEn: ['₹1,320', '₹1,380', '₹1,400', '₹1,440'],
      optionsHi: ['₹1,320', '₹1,380', '₹1,400', '₹1,440'],
      correctIndex: 3,
      shortcutTrick:
        'Direct scaling: New SP = 1,080 × (120 / 90) = 1,080 × (4 / 3) = ₹1,440.',
      standardSolution:
        'At 10% loss, Selling Price = 90% of Cost Price (CP).\n0.90 × CP = 1,080 ⇒ CP = 1,080 ÷ 0.90 = ₹1,200.\nFor a 20% profit, required SP = 120% of ₹1,200 = 1.20 × 1,200 = ₹1,440.',
    },
    {
      id: 'ntpc-05',
      subject: 'Mathematics',
      topic: 'Percentages',
      difficulty: 'Easy',
      questionEn:
        'The price of sugar increases by 25%. By what percentage should a family reduce its consumption so that its expenditure on sugar remains unchanged?',
      questionHi:
        'चीनी की कीमत में 25% की वृद्धि हो जाती है। किसी परिवार को अपनी खपत कितने प्रतिशत कम करनी चाहिए ताकि चीनी पर खर्च अपरिवर्तित रहे?',
      optionsEn: ['20%', '22.5%', '25%', '16.67%'],
      optionsHi: ['20%', '22.5%', '25%', '16.67%'],
      correctIndex: 0,
      shortcutTrick:
        'Fraction rule: +25% = +1/4 → reduce by 1/(4 + 1) = 1/5 = 20%.',
      standardSolution:
        'Let original price = ₹100/kg and consumption = 1 kg (expenditure = ₹100).\nNew price = ₹125/kg.\nTo keep expenditure at ₹100, new consumption = 100 / 125 = 0.8 kg.\nPercentage reduction = (1 − 0.8) / 1 × 100 = 20%.',
    },
    {
      id: 'ntpc-06',
      subject: 'Mathematics',
      topic: 'Ratio & Proportion',
      difficulty: 'Moderate',
      questionEn:
        'A bag contains ₹1, ₹2, and ₹5 coins in the ratio 5 : 3 : 2. If the total value of the coins is ₹420, how many ₹2 coins are in the bag?',
      questionHi:
        'एक थैले में ₹1, ₹2 और ₹5 के सिक्के 5 : 3 : 2 के अनुपात में हैं। यदि सिक्कों का कुल मूल्य ₹420 है, तो थैले में ₹2 के कितने सिक्के हैं?',
      optionsEn: ['60', '70', '75', '80'],
      optionsHi: ['60', '70', '75', '80'],
      correctIndex: 0,
      shortcutTrick:
        'Value per ratio unit set = 5(1) + 3(2) + 2(5) = ₹21. Multiplier = 420 ÷ 21 = 20. ₹2 coins = 3 × 20 = 60.',
      standardSolution:
        'Let the number of ₹1, ₹2, and ₹5 coins be 5x, 3x, and 2x respectively.\nTotal value = 1(5x) + 2(3x) + 5(2x) = 5x + 6x + 10x = 21x.\nGiven 21x = 420 ⇒ x = 20.\nNumber of ₹2 coins = 3x = 3 × 20 = 60.',
    },
    {
      id: 'ntpc-07',
      subject: 'Mathematics',
      topic: 'Averages',
      difficulty: 'Easy',
      questionEn:
        'The average weight of 12 students is 45 kg. When the weight of their teacher is included, the average weight increases by 2 kg. What is the teacher’s weight?',
      questionHi:
        '12 छात्रों का औसत वजन 45 किग्रा है। जब उनके शिक्षक का वजन शामिल किया जाता है, तो औसत वजन 2 किग्रा बढ़ जाता है। शिक्षक का वजन कितना है?',
      optionsEn: ['67 kg', '69 kg', '71 kg', '73 kg'],
      optionsHi: ['67 किग्रा', '69 किग्रा', '71 किग्रा', '73 किग्रा'],
      correctIndex: 2,
      shortcutTrick:
        'Teacher brings old average + extra for all 13 members: 45 + (13 × 2) = 45 + 26 = 71 kg.',
      standardSolution:
        'Sum of weights of 12 students = 12 × 45 = 540 kg.\nNew average (with teacher, 13 people) = 45 + 2 = 47 kg.\nTotal weight of 13 people = 13 × 47 = 611 kg.\nTeacher’s weight = 611 − 540 = 71 kg.',
    },
    {
      id: 'ntpc-08',
      subject: 'Mathematics',
      topic: 'LCM & HCF',
      difficulty: 'Easy',
      questionEn:
        'The HCF and LCM of two numbers are 12 and 180 respectively. If one of the numbers is 36, what is the other number?',
      questionHi:
        'दो संख्याओं का म.स. (HCF) और ल.स. (LCM) क्रमशः 12 और 180 हैं। यदि उनमें से एक संख्या 36 है, तो दूसरी संख्या क्या होगी?',
      optionsEn: ['42', '48', '54', '60'],
      optionsHi: ['42', '48', '54', '60'],
      correctIndex: 3,
      shortcutTrick:
        'Other number = (HCF × LCM) ÷ First number = (12 × 180) ÷ 36 = 180 ÷ 3 = 60.',
      standardSolution:
        'Property: Product of two numbers = HCF × LCM.\n36 × Second number = 12 × 180.\nSecond number = 2,160 ÷ 36 = 60.\nCheck: HCF(36, 60) = 12 and LCM(36, 60) = 180.',
    },
    {
      id: 'ntpc-09',
      subject: 'Mathematics',
      topic: 'Algebra',
      difficulty: 'Moderate',
      questionEn: 'If x − 1/x = 4, what is the value of x³ − 1/x³?',
      questionHi: 'यदि x − 1/x = 4 है, तो x³ − 1/x³ का मान क्या होगा?',
      optionsEn: ['52', '64', '72', '76'],
      optionsHi: ['52', '64', '72', '76'],
      correctIndex: 3,
      shortcutTrick:
        'Cube plus 3k rule: if x − 1/x = k, then x³ − 1/x³ = k³ + 3k = 4³ + 3(4) = 64 + 12 = 76.',
      standardSolution:
        'Cubing both sides of x − 1/x = 4:\n(x − 1/x)³ = 4³\nx³ − 1/x³ − 3(x)(1/x)(x − 1/x) = 64\nx³ − 1/x³ − 3(4) = 64\nx³ − 1/x³ = 64 + 12 = 76.',
    },
    {
      id: 'ntpc-10',
      subject: 'Mathematics',
      topic: 'Geometry',
      difficulty: 'Moderate',
      questionEn:
        'In a cyclic quadrilateral ABCD, ∠A = (2x + 15)° and ∠C = (3x + 15)°. What is the measure of ∠C?',
      questionHi:
        'एक चक्रीय चतुर्भुज ABCD में ∠A = (2x + 15)° और ∠C = (3x + 15)° हैं। ∠C का माप क्या है?',
      optionsEn: ['75°', '90°', '105°', '120°'],
      optionsHi: ['75°', '90°', '105°', '120°'],
      correctIndex: 2,
      shortcutTrick:
        'Opposite angles sum to 180°: 5x + 30 = 180 → x = 30. Plug in: ∠C = 3(30) + 15 = 105°.',
      standardSolution:
        'In a cyclic quadrilateral, opposite angles are supplementary:\n∠A + ∠C = 180°\n(2x + 15) + (3x + 15) = 180\n5x + 30 = 180 ⇒ 5x = 150 ⇒ x = 30.\nTherefore, ∠C = 3(30) + 15 = 90 + 15 = 105°.',
    },
    {
      id: 'ntpc-11',
      subject: 'Mathematics',
      topic: '2D Mensuration',
      difficulty: 'Moderate',
      questionEn:
        'The radius of a circular wheel is 35 cm. How many complete revolutions will it make to travel a distance of 1.1 km? (Use π = 22/7)',
      questionHi:
        'एक वृत्ताकार पहिये की त्रिज्या 35 सेमी है। 1.1 किमी की दूरी तय करने में यह कितने पूर्ण चक्कर लगाएगा? (π = 22/7 का उपयोग करें)',
      optionsEn: ['400', '450', '500', '550'],
      optionsHi: ['400', '450', '500', '550'],
      correctIndex: 2,
      shortcutTrick:
        'Radius 7 cm → circumference 44 cm. Here r = 35 cm (5×7) → C = 5×44 = 220 cm = 2.2 m. Revolutions = 1,100 ÷ 2.2 = 500.',
      standardSolution:
        'Circumference of wheel = 2πr = 2 × (22/7) × 35 = 220 cm = 2.2 m.\nTotal distance = 1.1 km = 1,100 m.\nNumber of revolutions = Total distance ÷ Circumference = 1,100 ÷ 2.2 = 500.',
    },
    {
      id: 'ntpc-12',
      subject: 'Mathematics',
      topic: '3D Mensuration',
      difficulty: 'Moderate',
      questionEn:
        'A solid metallic sphere of radius 6 cm is melted and recast into identical smaller solid spheres of radius 2 cm each. How many smaller spheres are formed?',
      questionHi:
        '6 सेमी त्रिज्या वाले एक ठोस धातु के गोले को पिघलाकर 2 सेमी त्रिज्या वाले समान छोटे ठोस गोले बनाए जाते हैं। कितने छोटे गोले बनेंगे?',
      optionsEn: ['9', '18', '24', '27'],
      optionsHi: ['9', '18', '24', '27'],
      correctIndex: 3,
      shortcutTrick:
        'Volume scales as radius³: Number of spheres = (R / r)³ = (6 / 2)³ = 3³ = 27.',
      standardSolution:
        'Volume of large sphere = (4/3)π(6)³.\nVolume of one small sphere = (4/3)π(2)³.\nNumber of small spheres = [(4/3)π × 216] ÷ [(4/3)π × 8] = 216 ÷ 8 = 27.',
    },
    {
      id: 'ntpc-13',
      subject: 'Mathematics',
      topic: 'Boats & Streams',
      difficulty: 'Easy',
      questionEn:
        'A boat covers 24 km downstream in 2 hours and returns the same distance upstream in 3 hours. What is the speed of the boat in still water?',
      questionHi:
        'एक नाव धारा की दिशा में 24 किमी की दूरी 2 घंटे में तय करती है और धारा के विपरीत वही दूरी 3 घंटे में वापस तय करती है। शांत जल में नाव की गति क्या है?',
      optionsEn: ['7 km/h', '8 km/h', '9 km/h', '10 km/h'],
      optionsHi: ['7 किमी/घंटा', '8 किमी/घंटा', '9 किमी/घंटा', '10 किमी/घंटा'],
      correctIndex: 3,
      shortcutTrick:
        'Downstream = 24/2 = 12, Upstream = 24/3 = 8. Still water speed = (12 + 8) ÷ 2 = 10 km/h.',
      standardSolution:
        'Downstream speed (D) = Distance ÷ Time = 24 ÷ 2 = 12 km/h.\nUpstream speed (U) = 24 ÷ 3 = 8 km/h.\nSpeed of boat in still water = (D + U) / 2 = (12 + 8) / 2 = 10 km/h.',
    },
    {
      id: 'ntpc-14',
      subject: 'Mathematics',
      topic: 'Pipes & Cisterns',
      difficulty: 'Moderate',
      questionEn:
        'Pipe A can fill a tank in 16 hours, Pipe B can fill it in 24 hours, and an outlet Pipe C can empty the full tank in 48 hours. If all three pipes are opened simultaneously, in how many hours will the empty tank be filled?',
      questionHi:
        'पाइप A एक टंकी को 16 घंटे में भर सकता है, पाइप B उसे 24 घंटे में भर सकता है, और एक निकासी पाइप C भरी टंकी को 48 घंटे में खाली कर सकता है। यदि तीनों पाइप एक साथ खोल दिए जाएं, तो खाली टंकी कितने घंटे में भर जाएगी?',
      optionsEn: ['10 hours', '12 hours', '14 hours', '16 hours'],
      optionsHi: ['10 घंटे', '12 घंटे', '14 घंटे', '16 घंटे'],
      correctIndex: 1,
      shortcutTrick:
        'Capacity = LCM(16, 24, 48) = 48 units. Net rate = +3 + 2 − 1 = 4 units/h. Time = 48 ÷ 4 = 12 hours.',
      standardSolution:
        'Let total tank capacity = LCM(16, 24, 48) = 48 units.\nRate of Pipe A = +48/16 = +3 units/h.\nRate of Pipe B = +48/24 = +2 units/h.\nRate of outlet Pipe C = −48/48 = −1 unit/h.\nCombined rate = 3 + 2 − 1 = 4 units/h.\nTime required = 48 ÷ 4 = 12 hours.',
    },
    {
      id: 'ntpc-15',
      subject: 'Mathematics',
      topic: 'Mixture & Alligation',
      difficulty: 'Easy',
      questionEn:
        'In what ratio must rice costing ₹42 per kg be mixed with rice costing ₹58 per kg so that the mixture is worth ₹48 per kg?',
      questionHi:
        '₹42 प्रति किग्रा वाले चावल को ₹58 प्रति किग्रा वाले चावल के साथ किस अनुपात में मिलाया जाना चाहिए ताकि मिश्रण का मूल्य ₹48 प्रति किग्रा हो जाए?',
      optionsEn: ['5 : 3', '3 : 5', '2 : 3', '4 : 3'],
      optionsHi: ['5 : 3', '3 : 5', '2 : 3', '4 : 3'],
      correctIndex: 0,
      shortcutTrick:
        'Alligation cross: (58 − 48) : (48 − 42) = 10 : 6 = 5 : 3.',
      standardSolution:
        'By the rule of alligation:\nQuantity of cheaper : Quantity of dearer = (Dearer price − Mean price) : (Mean price − Cheaper price)\n= (58 − 48) : (48 − 42) = 10 : 6 = 5 : 3.',
    },
    {
      id: 'ntpc-16',
      subject: 'Mathematics',
      topic: 'Trigonometry',
      difficulty: 'Moderate',
      questionEn:
        'If sin θ = 3/5 and θ is an acute angle, what is the value of (sec θ + tan θ)?',
      questionHi:
        'यदि sin θ = 3/5 और θ एक न्यून कोण है, तो (sec θ + tan θ) का मान क्या होगा?',
      optionsEn: ['1.5', '2', '2.5', '3'],
      optionsHi: ['1.5', '2', '2.5', '3'],
      correctIndex: 1,
      shortcutTrick:
        '3-4-5 right triangle! cos θ = 4/5, so sec θ = 5/4 and tan θ = 3/4. Sum = 8/4 = 2.',
      standardSolution:
        'Given sin θ = Perpendicular / Hypotenuse = 3 / 5.\nBase = √(5² − 3²) = √(25 − 9) = √16 = 4.\nSo sec θ = Hypotenuse / Base = 5/4 and tan θ = Perpendicular / Base = 3/4.\nTherefore, sec θ + tan θ = 5/4 + 3/4 = 8/4 = 2.',
    },
    {
      id: 'ntpc-17',
      subject: 'Mathematics',
      topic: 'Heights & Distances',
      difficulty: 'Hard',
      questionEn:
        'A vertical tree breaks due to a storm and its top touches the level ground at a distance of 9 m from the foot of the tree, making an angle of 30° with the ground. What was the original height of the tree?',
      questionHi:
        'एक सीधा पेड़ तूफान से टूट जाता है और उसका ऊपरी सिरा पेड़ के पाद से 9 मीटर की दूरी पर जमीन को छूता है, तथा जमीन के साथ 30° का कोण बनाता है। पेड़ की मूल ऊँचाई कितनी थी?',
      optionsEn: ['6√3 m', '9√3 m', '12√3 m', '18 m'],
      optionsHi: ['6√3 मीटर', '9√3 मीटर', '12√3 मीटर', '18 मीटर'],
      correctIndex: 1,
      shortcutTrick:
        'In 30-60-90 triangle: base = 9 m → upright = 9/√3 = 3√3 m, broken part = 2×upright = 6√3 m. Total = 9√3 m.',
      standardSolution:
        'Let the unbroken upright height be h and the broken slanted length be l, with ground distance = 9 m.\ntan 30° = h / 9 ⇒ 1/√3 = h / 9 ⇒ h = 9/√3 = 3√3 m.\ncos 30° = 9 / l ⇒ √3/2 = 9 / l ⇒ l = 18/√3 = 6√3 m.\nOriginal height of the tree = h + l = 3√3 + 6√3 = 9√3 m.',
    },

    // ==================== REASONING (17) ====================
    {
      id: 'ntpc-18',
      subject: 'Reasoning',
      topic: 'Number Series',
      difficulty: 'Easy',
      questionEn: 'Find the missing number in the series: 5, 11, 23, 47, 95, ?',
      questionHi: 'श्रृंखला में लुप्त संख्या ज्ञात कीजिए: 5, 11, 23, 47, 95, ?',
      optionsEn: ['185', '187', '189', '191'],
      optionsHi: ['185', '187', '189', '191'],
      correctIndex: 3,
      shortcutTrick:
        'Rule is ×2 + 1 each step: 95 × 2 + 1 = 191.',
      standardSolution:
        'Pattern between consecutive terms:\n5 × 2 + 1 = 11\n11 × 2 + 1 = 23\n23 × 2 + 1 = 47\n47 × 2 + 1 = 95\n95 × 2 + 1 = 191.',
    },
    {
      id: 'ntpc-19',
      subject: 'Reasoning',
      topic: 'Coding-Decoding',
      difficulty: 'Easy',
      questionEn:
        'In a certain code language, MIND is written as KGLB. How will RAIL be written in that same code?',
      questionHi:
        'एक निश्चित कूट भाषा में MIND को KGLB लिखा जाता है। उसी कूट भाषा में RAIL को कैसे लिखा जाएगा?',
      optionsEn: ['PYGJ', 'PYGK', 'PXGJ', 'QZHK'],
      optionsHi: ['PYGJ', 'PYGK', 'PXGJ', 'QZHK'],
      correctIndex: 0,
      shortcutTrick:
        'Each letter shifts −2 (wrapping A→Y): R−2=P, A−2=Y, I−2=G, L−2=J → PYGJ.',
      standardSolution:
        'Check letter shifts in MIND → KGLB:\nM(13) − 2 = K(11)\nI(9) − 2 = G(7)\nN(14) − 2 = L(12)\nD(4) − 2 = B(2)\nApplying −2 to RAIL (wrapping cyclically): R→P, A→Y, I→G, L→J, giving PYGJ.',
    },
    {
      id: 'ntpc-20',
      subject: 'Reasoning',
      topic: 'Blood Relations',
      difficulty: 'Easy',
      questionEn:
        'A is the brother of B. B is the sister of C. C is the father of D. How is A related to D?',
      questionHi:
        'A, B का भाई है। B, C की बहन है। C, D का पिता है। A का D से क्या संबंध है?',
      optionsEn: ['Paternal Uncle', 'Father', 'Grandfather', 'Brother'],
      optionsHi: ['चाचा / ताऊ', 'पिता', 'दादा', 'भाई'],
      correctIndex: 0,
      shortcutTrick:
        'A, B, C are siblings; C is D’s father → A is the brother of D’s father (Paternal Uncle).',
      standardSolution:
        'From the clues:\n• A is male and brother of B.\n• B is female and sister of C.\nSo A, B, and C are siblings.\n• C is the father of D.\nSince A is the brother of D’s father (C), A is D’s paternal uncle.',
    },
    {
      id: 'ntpc-21',
      subject: 'Reasoning',
      topic: 'Direction Sense',
      difficulty: 'Moderate',
      questionEn:
        'Vikram walks 6 km North, turns right and walks 8 km, turns right again and walks 6 km, and finally turns left and walks 4 km. How far and in which direction is he from his starting point?',
      questionHi:
        'विक्रम 6 किमी उत्तर की ओर चलता है, फिर दाएँ मुड़कर 8 किमी चलता है, पुनः दाएँ मुड़कर 6 किमी चलता है, और अंत में बाएँ मुड़कर 4 किमी चलता है। वह अपने प्रारंभिक बिंदु से कितनी दूरी पर और किस दिशा में है?',
      optionsEn: ['12 km East', '12 km West', '14 km East', '8 km North'],
      optionsHi: ['12 किमी पूर्व', '12 किमी पश्चिम', '14 किमी पूर्व', '8 किमी उत्तर'],
      correctIndex: 0,
      shortcutTrick:
        'North 6 & South 6 cancel out. Right of North = East (8 km); left of South = East (4 km). Total = 12 km East.',
      standardSolution:
        'Track displacement using coordinates (start at (0, 0), North = +y, East = +x):\n1. 6 km North → (0, 6)\n2. Turn right (East), 8 km → (8, 6)\n3. Turn right (South), 6 km → (8, 0)\n4. Turn left (East), 4 km → (12, 0)\nFinal position is 12 km East of the starting point.',
    },
    {
      id: 'ntpc-22',
      subject: 'Reasoning',
      topic: 'Syllogism',
      difficulty: 'Moderate',
      questionEn:
        'Statements:\n1. All trains are engines.\n2. Some engines are electric.\nConclusions:\nI. Some trains are electric.\nII. Some electric are engines.\nWhich conclusion(s) logically follow?',
      questionHi:
        'कथन:\n1. सभी ट्रेनें इंजन हैं।\n2. कुछ इंजन इलेक्ट्रिक हैं।\nनिष्कर्ष:\nI. कुछ ट्रेनें इलेक्ट्रिक हैं।\nII. कुछ इलेक्ट्रिक इंजन हैं।\nकौन-सा/से निष्कर्ष तार्किक रूप से अनुसरण करता है/करते हैं?',
      optionsEn: [
        'Only Conclusion I follows',
        'Only Conclusion II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      optionsHi: [
        'केवल निष्कर्ष I अनुसरण करता है',
        'केवल निष्कर्ष II अनुसरण करता है',
        'I और II दोनों अनुसरण करते हैं',
        'न तो I और न ही II अनुसरण करता है',
      ],
      correctIndex: 1,
      shortcutTrick:
        '"Some A are B" always converts to "Some B are A" (II is true). Train and Electric need not overlap (I is uncertain).',
      standardSolution:
        '• Conclusion I: The "electric" circle may overlap only the non-train part of "engines", so "Some trains are electric" does not definitely follow.\n• Conclusion II: From "Some engines are electric", its direct converse "Some electric are engines" definitely follows.\nHence, only Conclusion II follows.',
    },
    {
      id: 'ntpc-23',
      subject: 'Reasoning',
      topic: 'Clock Angle',
      difficulty: 'Moderate',
      questionEn:
        'What is the smaller angle between the hour hand and the minute hand of a clock at 8:20?',
      questionHi: 'घड़ी में 8:20 बजे घंटे की सुई और मिनट की सुई के बीच छोटा कोण कितना होता है?',
      optionsEn: ['110°', '120°', '130°', '140°'],
      optionsHi: ['110°', '120°', '130°', '140°'],
      correctIndex: 2,
      shortcutTrick:
        '|30H − 5.5M| = |30(8) − 5.5(20)| = |240 − 110| = 130°.',
      standardSolution:
        'Angle = |30H − (11/2)M| where H = 8 and M = 20.\nHour hand angle from 12 = 30 × 8 + 20 × 0.5 = 240° + 10° = 250°.\nMinute hand angle from 12 = 6 × 20 = 120°.\nDifference = |250° − 120°| = 130° (which is less than 180°, so it is the smaller angle).',
    },
    {
      id: 'ntpc-24',
      subject: 'Reasoning',
      topic: 'Clock Mirror Image',
      difficulty: 'Easy',
      questionEn:
        'A clock shows 9:15. What time will be seen in its vertical mirror image?',
      questionHi: 'एक घड़ी में 9:15 बजे हैं। उसके ऊर्ध्वाधर दर्पण प्रतिबिंब में क्या समय दिखाई देगा?',
      optionsEn: ['2:45', '3:15', '3:45', '4:15'],
      optionsHi: ['2:45', '3:15', '3:45', '4:15'],
      correctIndex: 0,
      shortcutTrick:
        'Subtract from 11:60 → 11:60 − 9:15 = 2:45.',
      standardSolution:
        'For any vertical mirror image of a 12-hour clock, subtract the given time from 11:60 (i.e., 12:00).\n11 hours 60 minutes − 9 hours 15 minutes = 2 hours 45 minutes (2:45).',
    },
    {
      id: 'ntpc-25',
      subject: 'Reasoning',
      topic: 'Calendar',
      difficulty: 'Moderate',
      questionEn:
        'If 1 January 2024 was a Monday, what day of the week was 1 January 2025?',
      questionHi:
        'यदि 1 जनवरी 2024 को सोमवार था, तो 1 जनवरी 2025 को सप्ताह का कौन-सा दिन था?',
      optionsEn: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      optionsHi: ['मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार'],
      correctIndex: 1,
      shortcutTrick:
        '2024 is a leap year (366 days = 52 weeks + 2 odd days). Monday + 2 = Wednesday.',
      standardSolution:
        '2024 is divisible by 4 (and not a century year), so it is a leap year with 29 days in February.\nTotal days from 1 Jan 2024 to 1 Jan 2025 = 366 days.\n366 mod 7 = 2 odd days.\nAdding 2 days to Monday gives Wednesday.',
    },
    {
      id: 'ntpc-26',
      subject: 'Reasoning',
      topic: 'Ranking & Order',
      difficulty: 'Easy',
      questionEn:
        'In a row of 45 students, Amit is 18th from the left end. What is his rank from the right end?',
      questionHi:
        '45 छात्रों की एक पंक्ति में अमित बाएँ छोर से 18वें स्थान पर है। दाएँ छोर से उसका स्थान कौन-सा होगा?',
      optionsEn: ['26th', '27th', '28th', '29th'],
      optionsHi: ['26वाँ', '27वाँ', '28वाँ', '29वाँ'],
      correctIndex: 2,
      shortcutTrick:
        'Rank from right = Total − Left + 1 = 45 − 18 + 1 = 28th.',
      standardSolution:
        'There are 17 students to Amit’s left and 45 − 18 = 27 students to his right.\nTherefore, counting from the right end, Amit’s position is 27 + 1 = 28th.',
    },
    {
      id: 'ntpc-27',
      subject: 'Reasoning',
      topic: 'Seating Arrangement',
      difficulty: 'Moderate',
      questionEn:
        'Five friends P, Q, R, S, and T are sitting in a straight row facing North. P is at the extreme left end and T is at the extreme right end. Q is sitting immediately between P and R. Who is sitting to the immediate right of R?',
      questionHi:
        'पाँच मित्र P, Q, R, S और T एक सीधी पंक्ति में उत्तर की ओर मुख करके बैठे हैं। P एकदम बाएँ छोर पर है और T एकदम दाएँ छोर पर है। Q, P और R के ठीक बीच में बैठा है। R के ठीक दाएँ कौन बैठा है?',
      optionsEn: ['P', 'Q', 'S', 'T'],
      optionsHi: ['P', 'Q', 'S', 'T'],
      correctIndex: 2,
      shortcutTrick:
        'Order forced from left to right: P _ _ _ T → P, Q, R, S, T. Immediate right of R is S.',
      standardSolution:
        'Number the seats 1 to 5 from left to right.\n• P is at seat 1 (extreme left).\n• T is at seat 5 (extreme right).\n• Q is immediately between P and R, so P-Q-R occupies seats 1, 2, and 3.\n• The only remaining person S takes seat 4.\nArrangement: P, Q, R, S, T. Thus, S sits immediately to the right of R.',
    },
    {
      id: 'ntpc-28',
      subject: 'Reasoning',
      topic: 'Odd One Out',
      difficulty: 'Easy',
      questionEn: 'Choose the odd number out from the given alternatives.',
      questionHi: 'दिए गए विकल्पों में से विषम (असंगत) संख्या चुनिए।',
      optionsEn: ['121', '144', '169', '192'],
      optionsHi: ['121', '144', '169', '192'],
      correctIndex: 3,
      shortcutTrick:
        '121 = 11², 144 = 12², 169 = 13². Only 192 is not a perfect square.',
      standardSolution:
        '121 = 11 × 11\n144 = 12 × 12\n169 = 13 × 13\n192 lies between 13² (169) and 14² (196), so it is not a perfect square. Hence, 192 is the odd one out.',
    },
    {
      id: 'ntpc-29',
      subject: 'Reasoning',
      topic: 'Analogy',
      difficulty: 'Easy',
      questionEn: 'Thermometer : Temperature :: Barometer : ?',
      questionHi: 'थर्मामीटर : तापमान :: बैरोमीटर : ?',
      optionsEn: ['Humidity', 'Atmospheric Pressure', 'Wind Speed', 'Altitude'],
      optionsHi: ['आर्द्रता', 'वायुमंडलीय दाब', 'पवन गति', 'ऊँचाई'],
      correctIndex: 1,
      shortcutTrick:
        'Instrument : quantity measured. A barometer measures atmospheric pressure.',
      standardSolution:
        'A thermometer is an instrument used to measure temperature.\nSimilarly, a barometer is an instrument used to measure atmospheric pressure (whereas hygrometer measures humidity and anemometer measures wind speed).',
    },
    {
      id: 'ntpc-30',
      subject: 'Reasoning',
      topic: 'Venn Diagrams',
      difficulty: 'Easy',
      questionEn:
        'Which Venn diagram relationship best represents: Mammals, Dogs, and Cats?',
      questionHi:
        'कौन-सा वेन आरेख संबंध स्तनधारी (Mammals), कुत्ते (Dogs) और बिल्लियाँ (Cats) का सबसे अच्छा प्रतिनिधित्व करता है?',
      optionsEn: [
        'Three completely separate circles',
        'Three concentric circles',
        'Two separate circles inside one larger circle',
        'Three mutually overlapping circles',
      ],
      optionsHi: [
        'तीन पूरी तरह अलग-अलग वृत्त',
        'तीन संकेंद्रित वृत्त',
        'एक बड़े वृत्त के अंदर दो अलग-अलग वृत्त',
        'तीन परस्पर ओवरलैप होते वृत्त',
      ],
      correctIndex: 2,
      shortcutTrick:
        'Dogs and Cats have zero overlap, and both are subsets of Mammals → two separate circles inside one big circle.',
      standardSolution:
        'All dogs are mammals and all cats are mammals, so both the "Dogs" circle and the "Cats" circle lie completely inside the "Mammals" circle.\nSince no dog is a cat, the two inner circles do not intersect each other.',
    },
    {
      id: 'ntpc-31',
      subject: 'Reasoning',
      topic: 'Dice',
      difficulty: 'Moderate',
      questionEn:
        'Two positions of the same six-sided die (numbered 1 to 6) are observed with face 3 common to both. Moving clockwise from 3, the first position shows 3, 2, 4 and the second position shows 3, 5, 1. Which number lies opposite to 2?',
      questionHi:
        'एक ही छह-फलक वाले पासे (1 से 6 तक अंकित) की दो स्थितियों में फलक 3 उभयनिष्ठ है। 3 से दक्षिणावर्त (क्लॉकवाइज) चलने पर पहली स्थिति में 3, 2, 4 और दूसरी स्थिति में 3, 5, 1 दिखाई देते हैं। फलक 2 के विपरीत कौन-सी संख्या है?',
      optionsEn: ['1', '3', '4', '5'],
      optionsHi: ['1', '3', '4', '5'],
      correctIndex: 3,
      shortcutTrick:
        'Align clockwise from common face 3: [3, 2, 4] vs [3, 5, 1] → 2 ↔ 5, 4 ↔ 1, 3 ↔ 6.',
      standardSolution:
        'Write the visible faces in clockwise order starting from the common face 3:\nPosition 1: 3 → 2 → 4\nPosition 2: 3 → 5 → 1\nCorresponding faces are opposite each other:\n• 2 is opposite to 5\n• 4 is opposite to 1\n• Remaining face 3 is opposite to 6.\nTherefore, 5 lies opposite to 2.',
    },
    {
      id: 'ntpc-32',
      subject: 'Reasoning',
      topic: 'Mathematical Operations',
      difficulty: 'Moderate',
      questionEn:
        'If "+" means "÷", "−" means "×", "×" means "+", and "÷" means "−", evaluate: 24 + 6 − 4 × 10 ÷ 5',
      questionHi:
        'यदि "+" का अर्थ "÷", "−" का अर्थ "×", "×" का अर्थ "+" और "÷" का अर्थ "−" है, तो मान ज्ञात कीजिए: 24 + 6 − 4 × 10 ÷ 5',
      optionsEn: ['19', '21', '23', '25'],
      optionsHi: ['19', '21', '23', '25'],
      correctIndex: 1,
      shortcutTrick:
        'Rewrite: 24 ÷ 6 × 4 + 10 − 5 = 4 × 4 + 5 = 16 + 5 = 21.',
      standardSolution:
        'Substitute each operator with its coded meaning:\n24 ÷ 6 × 4 + 10 − 5\nApply BODMAS:\n= (24 ÷ 6) × 4 + 10 − 5\n= 4 × 4 + 10 − 5\n= 16 + 10 − 5 = 21.',
    },
    {
      id: 'ntpc-33',
      subject: 'Reasoning',
      topic: 'Seating Arrangement',
      difficulty: 'Hard',
      questionEn:
        'Six friends A, B, C, D, E, and F sit around a circular table facing the center. A sits opposite to D. B sits to the immediate right of A, and F sits to the immediate left of A. C sits directly between D and F. Who sits to the immediate left of D?',
      questionHi:
        'छह मित्र A, B, C, D, E और F एक वृत्ताकार मेज के चारों ओर केंद्र की ओर मुख करके बैठे हैं। A, D के सामने बैठा है। B, A के ठीक दाएँ और F, A के ठीक बाएँ बैठा है। C, D और F के ठीक बीच में बैठा है। D के ठीक बाएँ कौन बैठा है?',
      optionsEn: ['B', 'C', 'E', 'F'],
      optionsHi: ['B', 'C', 'E', 'F'],
      correctIndex: 2,
      shortcutTrick:
        'Counter-clockwise (facing center = moving right): A → B → E → D → C → F. Immediate left of D (clockwise) is E.',
      standardSolution:
        'Number the 6 seats 0 to 5 counter-clockwise (moving +1 = immediate right when facing center; moving −1 = immediate left).\n• Place A at seat 0 ⇒ D (opposite) is at seat 3.\n• B (immediate right of A) is at seat 1.\n• F (immediate left of A) is at seat 5.\n• C sits directly between D (3) and F (5), so C is at seat 4.\n• The remaining friend E occupies seat 2.\nImmediate left of D (seat 3 − 1 = seat 2) is E.',
    },
    {
      id: 'ntpc-34',
      subject: 'Reasoning',
      topic: 'Analogy',
      difficulty: 'Hard',
      questionEn: 'Select the related number: 6 : 222 :: 7 : ?',
      questionHi: 'संबंधित संख्या का चयन कीजिए: 6 : 222 :: 7 : ?',
      optionsEn: ['343', '349', '350', '356'],
      optionsHi: ['343', '349', '350', '356'],
      correctIndex: 2,
      shortcutTrick:
        'n³ + n pattern: 6³ + 6 = 216 + 6 = 222 → 7³ + 7 = 343 + 7 = 350.',
      standardSolution:
        'Identify the relationship on the left pair:\n6³ + 6 = 216 + 6 = 222.\nApply the same rule to 7:\n7³ + 7 = 343 + 7 = 350.',
    },

    // ==================== GENERAL AWARENESS (16) ====================
    {
      id: 'ntpc-35',
      subject: 'General Awareness',
      topic: 'Indian Geography',
      difficulty: 'Moderate',
      questionEn:
        'Which mountain pass in the Himalayas connects Srinagar to Leh?',
      questionHi: 'हिमालय का कौन-सा दर्रा श्रीनगर को लेह से जोड़ता है?',
      optionsEn: ['Zoji La', 'Nathu La', 'Rohtang Pass', 'Shipki La'],
      optionsHi: ['ज़ोज़ी ला', 'नाथू ला', 'रोहतांग दर्रा', 'शिपकी ला'],
      correctIndex: 0,
      shortcutTrick:
        'Memory hook: Srinagar–Leh NH-1 crosses Zoji La (Ladakh).',
      standardSolution:
        'Zoji La connects Srinagar (Kashmir Valley) with Leh (Ladakh) via NH-1.\nFor reference: Nathu La is in Sikkim, Rohtang Pass connects Kullu to Lahaul-Spiti in Himachal Pradesh, and Shipki La is on the Himachal Pradesh–Tibet border.',
    },
    {
      id: 'ntpc-36',
      subject: 'General Awareness',
      topic: 'Indian Geography',
      difficulty: 'Easy',
      questionEn:
        'The Tropic of Cancer (23.5° N latitude) passes through how many Indian states?',
      questionHi: 'कर्क रेखा (23.5° उत्तरी अक्षांश) भारत के कितने राज्यों से होकर गुजरती है?',
      optionsEn: ['6', '7', '8', '9'],
      optionsHi: ['6', '7', '8', '9'],
      correctIndex: 2,
      shortcutTrick:
        '8 states west-to-east: GJ, RJ, MP, CG, JH, WB, TR, MZ.',
      standardSolution:
        'The Tropic of Cancer passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.',
    },
    {
      id: 'ntpc-37',
      subject: 'General Awareness',
      topic: 'Indian Polity',
      difficulty: 'Easy',
      questionEn:
        'Which Article of the Constitution of India abolishes "Untouchability" and forbids its practice in any form?',
      questionHi:
        'भारतीय संविधान का कौन-सा अनुच्छेद "अस्पृश्यता" (छुआछूत) का उन्मूलन करता है और किसी भी रूप में इसके आचरण को निषिद्ध करता है?',
      optionsEn: ['Article 15', 'Article 16', 'Article 17', 'Article 18'],
      optionsHi: ['अनुच्छेद 15', 'अनुच्छेद 16', 'अनुच्छेद 17', 'अनुच्छेद 18'],
      correctIndex: 2,
      shortcutTrick:
        'Right to Equality quick map: 14 Law, 15 Discrimination, 16 Jobs, 17 Untouchability, 18 Titles.',
      standardSolution:
        'Article 17 of the Indian Constitution abolishes "Untouchability" and declares the enforcement of any disability arising out of untouchability to be an offence punishable in accordance with law.',
    },
    {
      id: 'ntpc-38',
      subject: 'General Awareness',
      topic: 'Indian Polity',
      difficulty: 'Moderate',
      questionEn:
        'Under which Article of the Constitution of India can the President proclaim a National Emergency?',
      questionHi:
        'भारतीय संविधान के किस अनुच्छेद के अंतर्गत राष्ट्रपति राष्ट्रीय आपातकाल की घोषणा कर सकते हैं?',
      optionsEn: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
      optionsHi: ['अनुच्छेद 352', 'अनुच्छेद 356', 'अनुच्छेद 360', 'अनुच्छेद 368'],
      correctIndex: 0,
      shortcutTrick:
        '+4 gap Emergency triad: 352 National, 356 State (President’s Rule), 360 Financial.',
      standardSolution:
        'Article 352 empowers the President to proclaim a National Emergency on the grounds of war, external aggression, or armed rebellion.\nArticle 356 covers State Emergency (President’s Rule), Article 360 covers Financial Emergency, and Article 368 deals with Constitutional Amendments.',
    },
    {
      id: 'ntpc-39',
      subject: 'General Awareness',
      topic: 'Modern History',
      difficulty: 'Easy',
      questionEn:
        'Who gave the famous slogan "Swaraj is my birthright and I shall have it"?',
      questionHi: 'प्रसिद्ध नारा "स्वराज मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूँगा" किसने दिया था?',
      optionsEn: [
        'Bal Gangadhar Tilak',
        'Mahatma Gandhi',
        'Subhas Chandra Bose',
        'Lala Lajpat Rai',
      ],
      optionsHi: [
        'बाल गंगाधर तिलक',
        'महात्मा गांधी',
        'सुभाष चंद्र बोस',
        'लाला लाजपत राय',
      ],
      correctIndex: 0,
      shortcutTrick:
        'Swaraj birthright slogan = Lokmanya Bal Gangadhar Tilak (1916 Home Rule movement).',
      standardSolution:
        'Lokmanya Bal Gangadhar Tilak popularized the slogan "Swaraj is my birthright and I shall have it" during the Indian Home Rule movement in 1916.',
    },
    {
      id: 'ntpc-40',
      subject: 'General Awareness',
      topic: 'Modern History',
      difficulty: 'Moderate',
      questionEn:
        'The Battle of Plassey (1757) was fought between the British East India Company led by Robert Clive and which Nawab of Bengal?',
      questionHi:
        'प्लासी का युद्ध (1757) रॉबर्ट क्लाइव के नेतृत्व वाली ब्रिटिश ईस्ट इंडिया कंपनी और बंगाल के किस नवाब के बीच लड़ा गया था?',
      optionsEn: [
        'Mir Qasim',
        'Siraj-ud-Daulah',
        'Alivardi Khan',
        'Shuja-ud-Daulah',
      ],
      optionsHi: ['मीर कासिम', 'सिराजुद्दौला', 'अलीवर्दी खान', 'शुजाउद्दौला'],
      correctIndex: 1,
      shortcutTrick:
        '1757 Plassey = Clive vs Siraj-ud-Daulah (Mir Jafar betrayed Siraj).',
      standardSolution:
        'On 23 June 1757, Robert Clive’s East India Company forces defeated Siraj-ud-Daulah, the last independent Nawab of Bengal, at Plassey (Palashi), largely due to the betrayal of his commander Mir Jafar.',
    },
    {
      id: 'ntpc-41',
      subject: 'General Awareness',
      topic: 'Physics',
      difficulty: 'Easy',
      questionEn:
        'Which optical phenomenon is primarily responsible for the blue colour of a clear daytime sky?',
      questionHi:
        'दिन के समय साफ आसमान के नीले रंग के लिए मुख्य रूप से कौन-सी प्रकाशिक घटना जिम्मेदार है?',
      optionsEn: [
        'Refraction of light',
        'Reflection of light',
        'Scattering of light',
        'Total internal reflection',
      ],
      optionsHi: [
        'प्रकाश का अपवर्तन',
        'प्रकाश का परावर्तन',
        'प्रकाश का प्रकीर्णन',
        'पूर्ण आंतरिक परावर्तन',
      ],
      correctIndex: 2,
      shortcutTrick:
        'Blue sky / red sunset = Rayleigh scattering (shorter blue wavelength scatters most).',
      standardSolution:
        'Atmospheric gas molecules scatter shorter wavelengths of sunlight (blue/violet) far more strongly than longer wavelengths (red/orange) — a phenomenon known as Rayleigh scattering of light.',
    },
    {
      id: 'ntpc-42',
      subject: 'General Awareness',
      topic: 'Physics',
      difficulty: 'Easy',
      questionEn: 'What is the SI unit of frequency?',
      questionHi: 'आवृत्ति (Frequency) का SI मात्रक क्या है?',
      optionsEn: ['Joule', 'Watt', 'Pascal', 'Hertz'],
      optionsHi: ['जूल', 'वाट', 'पास्कल', 'हर्ट्ज़'],
      correctIndex: 3,
      shortcutTrick:
        '1 cycle per second = 1 Hertz (Hz). Joule = energy, Watt = power, Pascal = pressure.',
      standardSolution:
        'The SI derived unit of frequency is the Hertz (Hz), equal to one cycle per second (s⁻¹).\nJoule measures energy/work, Watt measures power, and Pascal measures pressure.',
    },
    {
      id: 'ntpc-43',
      subject: 'General Awareness',
      topic: 'Chemistry',
      difficulty: 'Moderate',
      questionEn: 'Which organic acid is naturally present in tamarind?',
      questionHi: 'इमली में प्राकृतिक रूप से कौन-सा कार्बनिक अम्ल पाया जाता है?',
      optionsEn: ['Tartaric acid', 'Citric acid', 'Acetic acid', 'Oxalic acid'],
      optionsHi: ['टार्टरिक अम्ल', 'सिट्रिक अम्ल', 'एसिटिक अम्ल', 'ऑक्जेलिक अम्ल'],
      correctIndex: 0,
      shortcutTrick:
        'Memory match: T for Tamarind = T for Tartaric acid.',
      standardSolution:
        'Tamarind and grapes contain tartaric acid.\nFor comparison: citric acid is in lemons/oranges, acetic acid is in vinegar, and oxalic acid is in tomatoes and spinach.',
    },
    {
      id: 'ntpc-44',
      subject: 'General Awareness',
      topic: 'Chemistry',
      difficulty: 'Moderate',
      questionEn:
        'Which chemical compound is commonly known as "Laughing Gas"?',
      questionHi: 'किस रासायनिक यौगिक को सामान्यतः "लाफिंग गैस" (हँसाने वाली गैस) कहा जाता है?',
      optionsEn: [
        'Nitric oxide (NO)',
        'Nitrous oxide (N₂O)',
        'Nitrogen dioxide (NO₂)',
        'Ammonia (NH₃)',
      ],
      optionsHi: [
        'नाइट्रिक ऑक्साइड (NO)',
        'नाइट्रस ऑक्साइड (N₂O)',
        'नाइट्रोजन डाइऑक्साइड (NO₂)',
        'अमोनिया (NH₃)',
      ],
      correctIndex: 1,
      shortcutTrick:
        'Laughing gas = N₂O ("-ous" not "-ic"!).',
      standardSolution:
        'Nitrous oxide (N₂O) is popularly called laughing gas because inhaling small amounts can produce mild euphoria and laughter; it is also used as a mild anaesthetic in dentistry.',
    },
    {
      id: 'ntpc-45',
      subject: 'General Awareness',
      topic: 'Biology',
      difficulty: 'Easy',
      questionEn: 'Which organ in the human body produces bile juice?',
      questionHi: 'मानव शरीर का कौन-सा अंग पित्त रस (Bile juice) का उत्पादन करता है?',
      optionsEn: ['Liver', 'Pancreas', 'Gallbladder', 'Stomach'],
      optionsHi: ['यकृत (लिवर)', 'अग्न्याशय', 'पित्ताशय', 'आमाशय'],
      correctIndex: 0,
      shortcutTrick:
        'Exam trap: Liver PRODUCES bile; Gallbladder only STORES it!',
      standardSolution:
        'Bile juice is synthesized and secreted by the liver. It is temporarily stored and concentrated in the gallbladder before being released into the small intestine to help emulsify fats.',
    },
    {
      id: 'ntpc-46',
      subject: 'General Awareness',
      topic: 'Biology',
      difficulty: 'Easy',
      questionEn:
        'Which cell organelle is famously called the "powerhouse of the cell"?',
      questionHi: 'किस कोशिकांग को प्रसिद्ध रूप से "कोशिका का पावरहाउस" (ऊर्जा गृह) कहा जाता है?',
      optionsEn: ['Ribosome', 'Lysosome', 'Golgi apparatus', 'Mitochondria'],
      optionsHi: ['राइबोसोम', 'लाइसोसोम', 'गॉल्जी उपकरण', 'माइटोकॉन्ड्रिया'],
      correctIndex: 3,
      shortcutTrick:
        'Mitochondria = ATP energy factory. Lysosome = suicidal bag. Ribosome = protein factory.',
      standardSolution:
        'Mitochondria generate most of the cell’s supply of adenosine triphosphate (ATP), the energy currency of the cell, through cellular respiration.',
    },
    {
      id: 'ntpc-47',
      subject: 'General Awareness',
      topic: 'Indian Railways',
      difficulty: 'Hard',
      questionEn:
        'Where is the headquarters of the South East Central Railway (SECR) zone located?',
      questionHi: 'दक्षिण पूर्व मध्य रेलवे (SECR) ज़ोन का मुख्यालय कहाँ स्थित है?',
      optionsEn: ['Bhubaneswar', 'Bilaspur', 'Jabalpur', 'Hajipur'],
      optionsHi: ['भुवनेश्वर', 'बिलासपुर', 'जबलपुर', 'हाजीपुर'],
      correctIndex: 1,
      shortcutTrick:
        'SECR = Bilaspur (Chhattisgarh). EC=Hajipur, ECoR=Bhubaneswar, WCR=Jabalpur.',
      standardSolution:
        'South East Central Railway (SECR), formed in 2003, has its headquarters at Bilaspur (Chhattisgarh).\nThe other three options are headquarters of: East Coast Railway (Bhubaneswar), West Central Railway (Jabalpur), and East Central Railway (Hajipur).',
    },
    {
      id: 'ntpc-48',
      subject: 'General Awareness',
      topic: 'Indian Railways',
      difficulty: 'Easy',
      questionEn:
        'In which year did the first passenger train in India run between Bori Bunder (Bombay) and Thane?',
      questionHi:
        'भारत में पहली यात्री ट्रेन बोरी बंदर (बॉम्बे) और ठाणे के बीच किस वर्ष चली थी?',
      optionsEn: ['1848', '1853', '1857', '1861'],
      optionsHi: ['1848', '1853', '1857', '1861'],
      correctIndex: 1,
      shortcutTrick:
        '16 April 1853 — 34 km route hauled by Sahib, Sindh & Sultan.',
      standardSolution:
        'India’s first passenger train ran on 16 April 1853 between Bori Bunder (Bombay) and Thane, covering roughly 34 km during the tenure of Lord Dalhousie.',
    },
    {
      id: 'ntpc-49',
      subject: 'General Awareness',
      topic: 'Sports & Static GK',
      difficulty: 'Moderate',
      questionEn: 'The prestigious "Thomas Cup" is associated with which sport?',
      questionHi: 'प्रतिष्ठित "थॉमस कप" किस खेल से संबंधित है?',
      optionsEn: ['Football', 'Hockey', 'Table Tennis', 'Badminton'],
      optionsHi: ['फुटबॉल', 'हॉकी', 'टेबल टेनिस', 'बैडमिंटन'],
      correctIndex: 3,
      shortcutTrick:
        'Thomas Cup = Men’s World Team Badminton; Uber Cup = Women’s World Team Badminton.',
      standardSolution:
        'The Thomas Cup is the international men’s team championship in badminton (its women’s counterpart is the Uber Cup). India won its maiden Thomas Cup title in 2022.',
    },
    {
      id: 'ntpc-50',
      subject: 'General Awareness',
      topic: 'National Parks',
      difficulty: 'Easy',
      questionEn:
        'Jim Corbett National Park, India’s oldest national park, is located in which state?',
      questionHi:
        'जिम कॉर्बेट राष्ट्रीय उद्यान, जो भारत का सबसे पुराना राष्ट्रीय उद्यान है, किस राज्य में स्थित है?',
      optionsEn: [
        'Himachal Pradesh',
        'Uttarakhand',
        'Madhya Pradesh',
        'Assam',
      ],
      optionsHi: ['हिमाचल प्रदेश', 'उत्तराखंड', 'मध्य प्रदेश', 'असम'],
      correctIndex: 1,
      shortcutTrick:
        'Jim Corbett (est. 1936 as Hailey National Park) is in Nainital district, Uttarakhand.',
      standardSolution:
        'Established in 1936 as Hailey National Park, Jim Corbett National Park is located in Uttarakhand and is India’s oldest national park (and the first park included under Project Tiger in 1973).',
    },
  ],
};
