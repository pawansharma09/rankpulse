export const quantSpeedPack = {
  id: 'pack-quant-speed',
  titleEn: 'Quant Speed Mastery Pack',
  titleHi: 'क्वांट स्पीड मास्टरी पैक',
  subtitleEn: '50 rapid arithmetic, mensuration, ratio, interest & percentage drills',
  subtitleHi: 'लाभ-हानि, समय-दूरी, क्षेत्रमिति, अनुपात, ब्याज और प्रतिशत के 50 प्रश्न',
  examTag: 'SSC & RRB',
  difficulty: 'Moderate',
  defaultDurationMin: 45,
  defaultNegativeMark: 1 / 3,
  descriptionEn:
    '50 mathematically verified calculation-speed drills with mental-math 10-second shortcuts for Profit/Loss, TSD, Mensuration, Ratio, CI/SI & Percentages.',
  descriptionHi:
    'लाभ-हानि, चाल-दूरी-समय, क्षेत्रमिति, अनुपात, साधारण/चक्रवृद्धि ब्याज और प्रतिशत के 50 सत्यापित शॉर्टकट प्रश्न।',
  questions: [
    // --- Profit & Loss (9) ---
    {
      id: 'quant-01',
      subject: 'Profit & Loss',
      topic: 'Markup & Discount',
      difficulty: 'Easy',
      questionEn:
        'A shopkeeper marks his goods 40% above the cost price and offers a discount of 25%. What is his net profit percentage?',
      questionHi:
        'एक दुकानदार अपने माल का अंकित मूल्य क्रय मूल्य से 40% अधिक रखता है और उस पर 25% की छूट देता है। उसका शुद्ध लाभ प्रतिशत क्या है?',
      optionsEn: ['4%', '5%', '6%', '8%'],
      optionsHi: ['4%', '5%', '6%', '8%'],
      correctIndex: 1,
      shortcutTrick: '1.40 × 0.75 = 1.05 → direct 5% profit (or 40 − 25 − 10 = 5%).',
      standardSolution:
        'Let CP = ₹100. Then MP = ₹140.\nDiscount = 25% of 140 = ₹35.\nSP = 140 − 35 = ₹105.\nProfit% = (105 − 100) / 100 × 100 = 5%.',
    },
    {
      id: 'quant-02',
      subject: 'Profit & Loss',
      topic: 'Dishonest Shopkeeper',
      difficulty: 'Moderate',
      questionEn:
        'A dishonest trader claims to sell rice at cost price but uses a false weight of 750 g instead of 1 kg. What is his actual gain percentage?',
      questionHi:
        'एक बेईमान व्यापारी क्रय मूल्य पर चावल बेचने का दावा करता है लेकिन 1 किग्रा के स्थान पर 750 ग्राम के गलत बाट का उपयोग करता है। उसका वास्तविक लाभ प्रतिशत क्या है?',
      optionsEn: ['25%', '30%', '35%', '33⅓%'],
      optionsHi: ['25%', '30%', '35%', '33⅓%'],
      correctIndex: 3,
      shortcutTrick: 'Error ÷ False Weight × 100 = 250 / 750 × 100 = 100/3 = 33⅓%.',
      standardSolution:
        'Let CP of 1 g = ₹1.\nTrader charges ₹1,000 for 750 g whose actual CP is ₹750.\nGain = 1,000 − 750 = ₹250.\nGain% = (250 / 750) × 100 = 33⅓%.',
    },
    {
      id: 'quant-03',
      subject: 'Profit & Loss',
      topic: 'CP vs SP Equivalence',
      difficulty: 'Easy',
      questionEn:
        'If the cost price of 24 notebooks equals the selling price of 30 notebooks, what is the profit or loss percentage?',
      questionHi:
        'यदि 24 कॉपियों का क्रय मूल्य 30 कॉपियों के विक्रय मूल्य के बराबर है, तो लाभ या हानि प्रतिशत क्या है?',
      optionsEn: ['20% loss', '20% profit', '25% loss', '15% loss'],
      optionsHi: ['20% हानि', '20% लाभ', '25% हानि', '15% हानि'],
      correctIndex: 0,
      shortcutTrick: '(24 − 30) / 30 × 100 = −6 / 30 × 100 = −20% → 20% loss.',
      standardSolution:
        '24 × CP = 30 × SP ⇒ SP / CP = 24 / 30 = 4 / 5.\nLoss = 5 − 4 = 1 unit on CP of 5 units.\nLoss% = (1 / 5) × 100 = 20% loss.',
    },
    {
      id: 'quant-04',
      subject: 'Profit & Loss',
      topic: 'Same Selling Price',
      difficulty: 'Moderate',
      questionEn:
        'A dealer sells two watches for ₹1,980 each, gaining 10% on one and losing 10% on the other. What is his net profit or loss in rupees?',
      questionHi:
        'एक विक्रेता दो घड़ियाँ ₹1,980 प्रत्येक की दर से बेचता है। एक पर उसे 10% लाभ और दूसरी पर 10% हानि होती है। उसका शुद्ध लाभ या हानि रुपये में क्या है?',
      optionsEn: ['Profit of ₹40', 'Loss of ₹36', 'Loss of ₹40', 'No profit, no loss'],
      optionsHi: ['₹40 का लाभ', '₹36 की हानि', '₹40 की हानि', 'न लाभ न हानि'],
      correctIndex: 2,
      shortcutTrick: 'Always loss of x²/100 = 1%. Total SP ₹3,960 = 99% → Loss (1%) = ₹40.',
      standardSolution:
        'CP of first watch = 1,980 / 1.10 = ₹1,800.\nCP of second watch = 1,980 / 0.90 = ₹2,200.\nTotal CP = ₹4,000; Total SP = ₹3,960.\nNet Loss = 4,000 − 3,960 = ₹40.',
    },
    {
      id: 'quant-05',
      subject: 'Profit & Loss',
      topic: 'Successive Discounts',
      difficulty: 'Easy',
      questionEn:
        'Three successive discounts of 30%, 20%, and 10% are equivalent to a single discount of:',
      questionHi:
        '30%, 20% और 10% की तीन क्रमिक छूटें किस एकल छूट के बराबर हैं?',
      optionsEn: ['60%', '52.4%', '50.4%', '49.6%'],
      optionsHi: ['60%', '52.4%', '50.4%', '49.6%'],
      correctIndex: 3,
      shortcutTrick: '100 − (7 × 8 × 9) / 10 = 100 − 50.4 = 49.6%.',
      standardSolution:
        'Let MP = 100.\nPrice after discounts = 100 × 0.70 × 0.80 × 0.90 = 50.4.\nEquivalent single discount = 100 − 50.4 = 49.6%.',
    },
    {
      id: 'quant-06',
      subject: 'Profit & Loss',
      topic: 'Marked Price from CP',
      difficulty: 'Moderate',
      questionEn:
        'A merchant wants to earn a 26% profit even after giving a 16% discount on the marked price. If the cost price is ₹600, what should the marked price be?',
      questionHi:
        'एक व्यापारी अंकित मूल्य पर 16% छूट देने के बाद भी 26% लाभ कमाना चाहता है। यदि क्रय मूल्य ₹600 है, तो अंकित मूल्य क्या होना चाहिए?',
      optionsEn: ['₹840', '₹900', '₹880', '₹960'],
      optionsHi: ['₹840', '₹900', '₹880', '₹960'],
      correctIndex: 1,
      shortcutTrick: 'MP/CP = (100+P)/(100−D) = 126/84 = 3/2 → MP = 600 × 3/2 = ₹900.',
      standardSolution:
        'Desired SP = 600 × 1.26 = ₹756.\nSince 16% discount is given, 84% of MP = ₹756.\nMP = (756 × 100) / 84 = ₹900.',
    },
    {
      id: 'quant-07',
      subject: 'Profit & Loss',
      topic: 'Difference in Selling Prices',
      difficulty: 'Moderate',
      questionEn:
        'The difference between selling an article at a 14% profit and at a 6% loss is ₹150. At what price should it be sold to gain 18%?',
      questionHi:
        'किसी वस्तु को 14% लाभ और 6% हानि पर बेचने से प्राप्त विक्रय मूल्यों का अंतर ₹150 है। 18% लाभ कमाने के लिए इसे किस मूल्य पर बेचा जाना चाहिए?',
      optionsEn: ['₹885', '₹865', '₹900', '₹915'],
      optionsHi: ['₹885', '₹865', '₹900', '₹915'],
      correctIndex: 0,
      shortcutTrick: '20% = ₹150 → CP = ₹750. Add 18% (75 + 60 = 135) → ₹885.',
      standardSolution:
        'Percentage difference = 14% − (−6%) = 20% of CP.\n20% of CP = ₹150 ⇒ CP = 150 × 5 = ₹750.\nSP for 18% profit = 750 × 1.18 = ₹885.',
    },
    {
      id: 'quant-08',
      subject: 'Profit & Loss',
      topic: 'Free Items Discount',
      difficulty: 'Easy',
      questionEn:
        'A supermarket runs a promotional offer: "Buy 5, Get 3 Free". What is the effective discount percentage?',
      questionHi:
        'एक सुपरमार्केट में "5 खरीदें, 3 मुफ्त पाएं" का ऑफर चल रहा है। प्रभावी छूट प्रतिशत क्या है?',
      optionsEn: ['30%', '35%', '37.5%', '60%'],
      optionsHi: ['30%', '35%', '37.5%', '60%'],
      correctIndex: 2,
      shortcutTrick: 'Free / Total items = 3 / (5 + 3) = 3/8 = 37.5%.',
      standardSolution:
        'Customer receives 5 + 3 = 8 items and pays for only 5 items.\nDiscount = 3 items out of 8.\nDiscount% = (3 / 8) × 100 = 37.5%.',
    },
    {
      id: 'quant-09',
      subject: 'Profit & Loss',
      topic: 'Markup + False Weight',
      difficulty: 'Hard',
      questionEn:
        'A grocer marks his goods 25% above cost price, allows a 4% discount, and also uses an 800 g weight instead of 1 kg. Find his true profit percentage.',
      questionHi:
        'एक किराना व्यापारी अपने माल का मूल्य क्रय मूल्य से 25% अधिक अंकित करता है, 4% की छूट देता है और 1 किग्रा के बजाय 800 ग्राम का बाट उपयोग करता है। उसका वास्तविक लाभ प्रतिशत ज्ञात कीजिए।',
      optionsEn: ['40%', '45%', '48%', '50%'],
      optionsHi: ['40%', '45%', '48%', '50%'],
      correctIndex: 3,
      shortcutTrick: 'Chain multipliers: (5/4) × (24/25) × (1000/800) = 1.20 × 1.25 = 1.50 → 50%.',
      standardSolution:
        'Let CP of 1,000 g = ₹1,000.\nMP = ₹1,250. After 4% discount, SP = 1,250 × 0.96 = ₹1,200.\nActual goods delivered = 800 g (CP = ₹800).\nProfit% = (1,200 − 800) / 800 × 100 = 50%.',
    },

    // --- Time, Speed & Distance (9) ---
    {
      id: 'quant-10',
      subject: 'Time, Speed & Distance',
      topic: 'Unit Conversion',
      difficulty: 'Easy',
      questionEn:
        'A motorcycle travels at a uniform speed of 108 km/h. How many metres does it cover in 15 seconds?',
      questionHi:
        'एक मोटरसाइकिल 108 किमी/घंटा की एकसमान चाल से चलती है। वह 15 सेकंड में कितने मीटर की दूरी तय करेगी?',
      optionsEn: ['450 m', '420 m', '480 m', '540 m'],
      optionsHi: ['450 मीटर', '420 मीटर', '480 मीटर', '540 मीटर'],
      correctIndex: 0,
      shortcutTrick: '108 km/h = 6 × 18 → 6 × 5 = 30 m/s. Distance = 30 × 15 = 450 m.',
      standardSolution:
        'Speed in m/s = 108 × (5 / 18) = 30 m/s.\nDistance = Speed × Time = 30 × 15 = 450 m.',
    },
    {
      id: 'quant-11',
      subject: 'Time, Speed & Distance',
      topic: 'Train Crossing Pole',
      difficulty: 'Easy',
      questionEn:
        'A 240 m long train passes an electric pole in 12 seconds. What is the speed of the train in km/h?',
      questionHi:
        '240 मीटर लंबी एक ट्रेन एक बिजली के खंभे को 12 सेकंड में पार करती है। ट्रेन की चाल किमी/घंटा में क्या है?',
      optionsEn: ['64 km/h', '72 km/h', '68 km/h', '75 km/h'],
      optionsHi: ['64 किमी/घंटा', '72 किमी/घंटा', '68 किमी/घंटा', '75 किमी/घंटा'],
      correctIndex: 1,
      shortcutTrick: '240 ÷ 12 = 20 m/s → 20 = 4 × 5 → 4 × 18 = 72 km/h.',
      standardSolution:
        'Speed = 240 / 12 = 20 m/s.\nSpeed in km/h = 20 × (18 / 5) = 72 km/h.',
    },
    {
      id: 'quant-12',
      subject: 'Time, Speed & Distance',
      topic: 'Train Crossing Platform',
      difficulty: 'Moderate',
      questionEn:
        'A 180 m long train moving at 54 km/h completely crosses a platform in 28 seconds. What is the length of the platform?',
      questionHi:
        '54 किमी/घंटा की चाल से चल रही 180 मीटर लंबी ट्रेन एक प्लेटफॉर्म को 28 सेकंड में पार करती है। प्लेटफॉर्म की लंबाई क्या है?',
      optionsEn: ['210 m', '260 m', '280 m', '240 m'],
      optionsHi: ['210 मीटर', '260 मीटर', '280 मीटर', '240 मीटर'],
      correctIndex: 3,
      shortcutTrick: '54 km/h = 15 m/s → 15 × 28 = 420 m total → 420 − 180 = 240 m.',
      standardSolution:
        'Speed = 54 × (5 / 18) = 15 m/s.\nTotal distance = Train length + Platform length = 15 × 28 = 420 m.\nPlatform length = 420 − 180 = 240 m.',
    },
    {
      id: 'quant-13',
      subject: 'Time, Speed & Distance',
      topic: 'Two Trains Opposite Direction',
      difficulty: 'Moderate',
      questionEn:
        'Two trains of lengths 210 m and 190 m move toward each other on parallel tracks at 42 km/h and 48 km/h. How long do they take to cross each other completely?',
      questionHi:
        '210 मीटर और 190 मीटर लंबी दो ट्रेनें समानांतर पटरियों पर क्रमशः 42 किमी/घंटा और 48 किमी/घंटा की चाल से एक-दूसरे की ओर आ रही हैं। वे एक-दूसरे को कितने समय में पार करेंगी?',
      optionsEn: ['14 sec', '15 sec', '16 sec', '18 sec'],
      optionsHi: ['14 सेकंड', '15 सेकंड', '16 सेकंड', '18 सेकंड'],
      correctIndex: 2,
      shortcutTrick: 'Rel. speed = 90 km/h = 25 m/s. Total len = 400 m → 400 ÷ 25 = 16 sec.',
      standardSolution:
        'Total distance = 210 + 190 = 400 m.\nRelative speed = 42 + 48 = 90 km/h = 90 × (5 / 18) = 25 m/s.\nTime = 400 / 25 = 16 seconds.',
    },
    {
      id: 'quant-14',
      subject: 'Time, Speed & Distance',
      topic: 'Average Speed',
      difficulty: 'Hard',
      questionEn:
        'A cyclist covers three equal stretches of a route at 12 km/h, 15 km/h, and 20 km/h. What is his average speed for the entire route?',
      questionHi:
        'एक साइकिल चालक तीन समान दूरियाँ क्रमशः 12 किमी/घंटा, 15 किमी/घंटा और 20 किमी/घंटा की चाल से तय करता है। पूरी यात्रा की औसत चाल क्या है?',
      optionsEn: ['15 km/h', '14 km/h', '15.5 km/h', '16 km/h'],
      optionsHi: ['15 किमी/घंटा', '14 किमी/घंटा', '15.5 किमी/घंटा', '16 किमी/घंटा'],
      correctIndex: 0,
      shortcutTrick: 'Assume each stretch = LCM(12,15,20) = 60 km. Times: 5+4+3 = 12 h → 180 ÷ 12 = 15.',
      standardSolution:
        'Let each equal distance be 60 km (LCM of 12, 15, 20).\nTotal distance = 3 × 60 = 180 km.\nTotal time = (60/12) + (60/15) + (60/20) = 5 + 4 + 3 = 12 hours.\nAverage speed = 180 / 12 = 15 km/h.',
    },
    {
      id: 'quant-15',
      subject: 'Time, Speed & Distance',
      topic: 'Boats & Streams',
      difficulty: 'Easy',
      questionEn:
        'A boat covers 42 km downstream in 3 hours and 24 km upstream in 3 hours. What is the speed of the stream?',
      questionHi:
        'एक नाव धारा की दिशा में 42 किमी की दूरी 3 घंटे में और धारा के विपरीत 24 किमी की दूरी 3 घंटे में तय करती है। धारा की चाल क्या है?',
      optionsEn: ['2 km/h', '2.5 km/h', '3.5 km/h', '3 km/h'],
      optionsHi: ['2 किमी/घंटा', '2.5 किमी/घंटा', '3.5 किमी/घंटा', '3 किमी/घंटा'],
      correctIndex: 3,
      shortcutTrick: 'Stream = (D − U) / 2 = (14 − 8) / 2 = 3 km/h.',
      standardSolution:
        'Downstream speed (D) = 42 / 3 = 14 km/h.\nUpstream speed (U) = 24 / 3 = 8 km/h.\nSpeed of stream = (D − U) / 2 = (14 − 8) / 2 = 3 km/h.',
    },
    {
      id: 'quant-16',
      subject: 'Time, Speed & Distance',
      topic: 'Boats & Streams Round Trip',
      difficulty: 'Hard',
      questionEn:
        'The speed of a boat in still water is 9 km/h and the stream flows at 3 km/h. If the boat takes 6 hours in total to travel to a point and return, how far is that point?',
      questionHi:
        'शांत जल में एक नाव की चाल 9 किमी/घंटा और धारा की चाल 3 किमी/घंटा है। यदि किसी स्थान तक जाने और वापस आने में कुल 6 घंटे लगते हैं, तो उस स्थान की दूरी कितनी है?',
      optionsEn: ['18 km', '24 km', '20 km', '22 km'],
      optionsHi: ['18 किमी', '24 किमी', '20 किमी', '22 किमी'],
      correctIndex: 1,
      shortcutTrick: 'd = t(b² − s²) / (2b) = 6(81 − 9) / 18 = 72 / 3 = 24 km.',
      standardSolution:
        'Downstream speed = 9 + 3 = 12 km/h; Upstream speed = 9 − 3 = 6 km/h.\nLet distance = d km.\nd/12 + d/6 = 6 ⇒ (d + 2d)/12 = 6 ⇒ 3d = 72 ⇒ d = 24 km.',
    },
    {
      id: 'quant-17',
      subject: 'Time, Speed & Distance',
      topic: 'Early & Late Arrival',
      difficulty: 'Moderate',
      questionEn:
        'Walking at 4 km/h, a student reaches school 15 minutes late. Walking at 5 km/h, he arrives 9 minutes early. What is the distance to his school?',
      questionHi:
        '4 किमी/घंटा की चाल से चलकर एक छात्र 15 मिनट देरी से स्कूल पहुँचता है। 5 किमी/घंटा की चाल से चलने पर वह 9 मिनट पहले पहुँच जाता है। स्कूल की दूरी कितनी है?',
      optionsEn: ['6 km', '9 km', '8 km', '10 km'],
      optionsHi: ['6 किमी', '9 किमी', '8 किमी', '10 किमी'],
      correctIndex: 2,
      shortcutTrick: 'd = (S₁S₂ / |S₁−S₂|) × Δt = (20/1) × (24/60) = 8 km.',
      standardSolution:
        'Total time difference = 15 + 9 = 24 minutes = 24/60 = 2/5 hour.\nLet distance = d km.\nd/4 − d/5 = 2/5 ⇒ d/20 = 2/5 ⇒ d = 8 km.',
    },
    {
      id: 'quant-18',
      subject: 'Time, Speed & Distance',
      topic: 'Thief & Police Relative Speed',
      difficulty: 'Moderate',
      questionEn:
        'A policeman spots a thief 250 m ahead. The policeman chases at 12 km/h while the thief runs at 10 km/h. In how many minutes will the policeman catch the thief?',
      questionHi:
        'एक पुलिसकर्मी ने अपने से 250 मीटर आगे एक चोर को देखा। पुलिसकर्मी 12 किमी/घंटा और चोर 10 किमी/घंटा की चाल से भागते हैं। कितने मिनट में पुलिसकर्मी चोर को पकड़ लेगा?',
      optionsEn: ['7.5 min', '6.5 min', '7 min', '8 min'],
      optionsHi: ['7.5 मिनट', '6.5 मिनट', '7 मिनट', '8 मिनट'],
      correctIndex: 0,
      shortcutTrick: 'Gap closes at 2 km/h = 2,000 m per 60 min → 250 m is 1/8 of 2,000 → 60/8 = 7.5 min.',
      standardSolution:
        'Relative speed = 12 − 10 = 2 km/h = 2 × (5 / 18) = 5/9 m/s.\nTime = Distance / Relative speed = 250 ÷ (5/9) = 450 seconds = 450 / 60 = 7.5 minutes.',
    },

    // --- Mensuration (9) ---
    {
      id: 'quant-19',
      subject: 'Mensuration',
      topic: 'Circle',
      difficulty: 'Easy',
      questionEn:
        'If the circumference of a circle is 88 cm, find its area. (Use π = 22/7)',
      questionHi:
        'यदि एक वृत्त की परिधि 88 सेमी है, तो उसका क्षेत्रफल ज्ञात कीजिए। (π = 22/7 लें)',
      optionsEn: ['584 cm²', '640 cm²', '676 cm²', '616 cm²'],
      optionsHi: ['584 वर्ग सेमी', '640 वर्ग सेमी', '676 वर्ग सेमी', '616 वर्ग सेमी'],
      correctIndex: 3,
      shortcutTrick: 'Memorize circle table: r=7 → C=44, A=154. Double C (88) → r=14, A = 4×154 = 616.',
      standardSolution:
        '2πr = 88 ⇒ 2 × (22/7) × r = 88 ⇒ r = 14 cm.\nArea = πr² = (22/7) × 14 × 14 = 616 cm².',
    },
    {
      id: 'quant-20',
      subject: 'Mensuration',
      topic: 'Semicircle',
      difficulty: 'Moderate',
      questionEn:
        'What is the perimeter of a semicircular protractor of radius 14 cm? (Use π = 22/7)',
      questionHi:
        '14 सेमी त्रिज्या वाले एक अर्धवृत्ताकार चाँदे (प्रोट्रैक्टर) का परिमाप क्या है? (π = 22/7 लें)',
      optionsEn: ['44 cm', '72 cm', '58 cm', '88 cm'],
      optionsHi: ['44 सेमी', '72 सेमी', '58 सेमी', '88 सेमी'],
      correctIndex: 1,
      shortcutTrick: 'Always use (36/7) × r for semicircle perimeter: (36/7) × 14 = 72 cm.',
      standardSolution:
        'Perimeter of semicircle = Curved arc + Diameter = πr + 2r.\n= (22/7) × 14 + 2 × 14 = 44 + 28 = 72 cm.',
    },
    {
      id: 'quant-21',
      subject: 'Mensuration',
      topic: 'Square Diagonal',
      difficulty: 'Easy',
      questionEn: 'The diagonal of a square measures 16 cm. What is its area?',
      questionHi: 'एक वर्ग के विकर्ण की लंबाई 16 सेमी है। इसका क्षेत्रफल क्या है?',
      optionsEn: ['128 cm²', '112 cm²', '144 cm²', '256 cm²'],
      optionsHi: ['128 वर्ग सेमी', '112 वर्ग सेमी', '144 वर्ग सेमी', '256 वर्ग सेमी'],
      correctIndex: 0,
      shortcutTrick: 'Area = d² / 2 = 256 / 2 = 128 cm².',
      standardSolution:
        'Let side = a. Diagonal d = a√2 = 16 ⇒ d² = 2a² = 256.\nArea = a² = 256 / 2 = 128 cm².',
    },
    {
      id: 'quant-22',
      subject: 'Mensuration',
      topic: 'Rectangle Path',
      difficulty: 'Moderate',
      questionEn:
        'A rectangular lawn measures 30 m by 20 m. A uniform 2 m wide path runs inside along all four edges. Find the area of the path.',
      questionHi:
        'एक आयताकार लॉन की माप 30 मीटर × 20 मीटर है। इसके अंदर चारों किनारों पर 2 मीटर चौड़ा एकसमान रास्ता बना है। रास्ते का क्षेत्रफल ज्ञात कीजिए।',
      optionsEn: ['168 m²', '176 m²', '184 m²', '216 m²'],
      optionsHi: ['168 वर्ग मीटर', '176 वर्ग मीटर', '184 वर्ग मीटर', '216 वर्ग मीटर'],
      correctIndex: 2,
      shortcutTrick: 'Inner path = 2w(l + b − 2w) = 4 × (50 − 4) = 4 × 46 = 184 m².',
      standardSolution:
        'Outer area = 30 × 20 = 600 m².\nInner dimensions = (30 − 4) × (20 − 4) = 26 × 16 = 416 m².\nArea of path = 600 − 416 = 184 m².',
    },
    {
      id: 'quant-23',
      subject: 'Mensuration',
      topic: 'Rhombus',
      difficulty: 'Moderate',
      questionEn:
        'The diagonals of a rhombus measure 16 cm and 12 cm. What is its perimeter?',
      questionHi:
        'एक समचतुर्भुज के विकर्ण 16 सेमी और 12 सेमी हैं। इसका परिमाप क्या है?',
      optionsEn: ['28 cm', '40 cm', '36 cm', '48 cm'],
      optionsHi: ['28 सेमी', '40 सेमी', '36 सेमी', '48 सेमी'],
      correctIndex: 1,
      shortcutTrick: 'Half-diagonals are 8 & 6 → 6-8-10 triplet → side 10 → P = 40 cm.',
      standardSolution:
        'Diagonals of a rhombus bisect each other at right angles.\nHalf-diagonals = 8 cm and 6 cm.\nSide = √(8² + 6²) = √100 = 10 cm.\nPerimeter = 4 × 10 = 40 cm.',
    },
    {
      id: 'quant-24',
      subject: 'Mensuration',
      topic: 'Equilateral Triangle',
      difficulty: 'Easy',
      questionEn:
        'What is the area of an equilateral triangle with side length 12 cm?',
      questionHi: '12 सेमी भुजा वाले एक समबाहु त्रिभुज का क्षेत्रफल क्या है?',
      optionsEn: ['24√3 cm²', '30√3 cm²', '48√3 cm²', '36√3 cm²'],
      optionsHi: ['24√3 वर्ग सेमी', '30√3 वर्ग सेमी', '48√3 वर्ग सेमी', '36√3 वर्ग सेमी'],
      correctIndex: 3,
      shortcutTrick: '(√3 / 4) × a² → 12/4 = 3, 3 × 12 = 36 → 36√3 cm².',
      standardSolution:
        'Area of an equilateral triangle = (√3 / 4) × a².\n= (√3 / 4) × 12² = (√3 / 4) × 144 = 36√3 cm².',
    },
    {
      id: 'quant-25',
      subject: 'Mensuration',
      topic: 'Cuboid Space Diagonal',
      difficulty: 'Easy',
      questionEn:
        'Find the length of the longest straight rod that can be placed inside a cuboid box measuring 12 cm × 9 cm × 8 cm.',
      questionHi:
        '12 सेमी × 9 सेमी × 8 सेमी माप वाले एक घनाभ डिब्बे के अंदर रखी जा सकने वाली सबसे लंबी सीधी छड़ की लंबाई ज्ञात कीजिए।',
      optionsEn: ['17 cm', '15 cm', '16 cm', '18 cm'],
      optionsHi: ['17 सेमी', '15 सेमी', '16 सेमी', '18 सेमी'],
      correctIndex: 0,
      shortcutTrick: '12-9 gives 15; then famous 8-15-17 triplet → 17 cm!',
      standardSolution:
        'Space diagonal = √(l² + b² + h²) = √(12² + 9² + 8²).\n= √(144 + 81 + 64) = √289 = 17 cm.',
    },
    {
      id: 'quant-26',
      subject: 'Mensuration',
      topic: 'Cylinder',
      difficulty: 'Moderate',
      questionEn:
        'A right circular cylinder has a base radius of 7 cm and height of 15 cm. Find its curved surface area. (Use π = 22/7)',
      questionHi:
        'एक लंब वृत्तीय बेलन के आधार की त्रिज्या 7 सेमी और ऊँचाई 15 सेमी है। इसका वक्र पृष्ठीय क्षेत्रफल ज्ञात कीजिए। (π = 22/7 लें)',
      optionsEn: ['620 cm²', '640 cm²', '660 cm²', '770 cm²'],
      optionsHi: ['620 वर्ग सेमी', '640 वर्ग सेमी', '660 वर्ग सेमी', '770 वर्ग सेमी'],
      correctIndex: 2,
      shortcutTrick: 'r=7 means 2πr = 44. Multiply 44 × 15 = 440 + 220 = 660 cm².',
      standardSolution:
        'Curved Surface Area (CSA) = 2πrh.\n= 2 × (22/7) × 7 × 15 = 44 × 15 = 660 cm².',
    },
    {
      id: 'quant-27',
      subject: 'Mensuration',
      topic: 'Hemisphere Melted into Cones',
      difficulty: 'Hard',
      questionEn:
        'A solid metallic hemisphere of radius 9 cm is melted and recast into identical small cones, each of radius 3 cm and height 6 cm. How many cones are formed?',
      questionHi:
        '9 सेमी त्रिज्या वाले एक ठोस धातु के अर्धगोले को पिघलाकर 3 सेमी त्रिज्या और 6 सेमी ऊँचाई वाले समान शंकुओं में ढाला जाता है। कितने शंकु बनेंगे?',
      optionsEn: ['18', '27', '24', '36'],
      optionsHi: ['18', '27', '24', '36'],
      correctIndex: 1,
      shortcutTrick: 'Cancel π/3 immediately: (2 × R³) / (r² × h) = (2 × 729) / (9 × 6) = 162/6 = 27.',
      standardSolution:
        'Volume of hemisphere = (2/3)πR³ = (2/3)π × 9³ = 486π cm³.\nVolume of one cone = (1/3)πr²h = (1/3)π × 3² × 6 = 18π cm³.\nNumber of cones = 486π / 18π = 27.',
    },

    // --- Ratio & Proportion (8) ---
    {
      id: 'quant-28',
      subject: 'Ratio & Proportion',
      topic: 'Merging Ratios',
      difficulty: 'Easy',
      questionEn:
        'If A : B = 3 : 5 and B : C = 4 : 7, and C − A = 46, what is the value of B?',
      questionHi:
        'यदि A : B = 3 : 5 और B : C = 4 : 7 तथा C − A = 46 है, तो B का मान क्या है?',
      optionsEn: ['35', '44', '48', '40'],
      optionsHi: ['35', '44', '48', '40'],
      correctIndex: 3,
      shortcutTrick: 'A:B:C = 12:20:35. Gap C−A = 23 parts = 46 (×2) → B = 20×2 = 40.',
      standardSolution:
        'Make B common (LCM of 5 and 4 is 20):\nA : B = 12 : 20 and B : C = 20 : 35.\nSo A : B : C = 12 : 20 : 35.\nC − A = (35 − 12)k = 23k = 46 ⇒ k = 2.\nTherefore, B = 20k = 40.',
    },
    {
      id: 'quant-29',
      subject: 'Ratio & Proportion',
      topic: 'Mean & Third Proportional',
      difficulty: 'Easy',
      questionEn:
        'What is the ratio of the mean proportional between 9 and 16 to the third proportional to 4 and 12?',
      questionHi:
        '9 और 16 के मध्यानुपाती तथा 4 और 12 के तृतीयानुपाती का अनुपात क्या है?',
      optionsEn: ['1 : 3', '1 : 2', '2 : 3', '1 : 4'],
      optionsHi: ['1 : 3', '1 : 2', '2 : 3', '1 : 4'],
      correctIndex: 0,
      shortcutTrick: 'Mean = √144 = 12. Third = 12²/4 = 36. Ratio = 12:36 = 1:3.',
      standardSolution:
        'Mean proportional of 9 and 16 = √(9 × 16) = 3 × 4 = 12.\nThird proportional to 4 and 12 = b² / a = 12² / 4 = 144 / 4 = 36.\nRequired ratio = 12 : 36 = 1 : 3.',
    },
    {
      id: 'quant-30',
      subject: 'Ratio & Proportion',
      topic: 'Ages',
      difficulty: 'Moderate',
      questionEn:
        'Five years ago, the ratio of ages of Maya and Priya was 3 : 4. Five years from now, it will be 4 : 5. What is Maya’s present age?',
      questionHi:
        'पाँच वर्ष पहले माया और प्रिया की आयु का अनुपात 3 : 4 था। अब से पाँच वर्ष बाद यह 4 : 5 हो जाएगा। माया की वर्तमान आयु क्या है?',
      optionsEn: ['30 years', '32 years', '35 years', '40 years'],
      optionsHi: ['30 वर्ष', '32 वर्ष', '35 वर्ष', '40 वर्ष'],
      correctIndex: 2,
      shortcutTrick: 'Gap already equal (1 part). 3→4 (+1 part) spans 10 yrs → 3 parts = 30, +5 = 35 yrs.',
      standardSolution:
        'Let ages 5 years ago be 3x and 4x.\nAfter 10 more years (5 yrs from now): (3x + 10) / (4x + 10) = 4 / 5.\n15x + 50 = 16x + 40 ⇒ x = 10.\nMaya’s present age = 3x + 5 = 35 years.',
    },
    {
      id: 'quant-31',
      subject: 'Ratio & Proportion',
      topic: 'Coins Ratio',
      difficulty: 'Moderate',
      questionEn:
        'A bag contains ₹1, 50-paise, and 25-paise coins in the ratio 5 : 6 : 8. If the total value is ₹240, how many 50-paise coins are in the bag?',
      questionHi:
        'एक थैले में ₹1, 50 पैसे और 25 पैसे के सिक्के 5 : 6 : 8 के अनुपात में हैं। यदि कुल मूल्य ₹240 है, तो 50 पैसे के कितने सिक्के हैं?',
      optionsEn: ['120', '144', '160', '192'],
      optionsHi: ['120', '144', '160', '192'],
      correctIndex: 1,
      shortcutTrick: 'Value parts = 5 + 3 + 2 = 10 = ₹240 → k = 24 → 50p coins = 6 × 24 = 144.',
      standardSolution:
        'Let coin counts be 5k, 6k, 8k.\nTotal value = 5k(1) + 6k(0.5) + 8k(0.25) = 5k + 3k + 2k = 10k.\n10k = 240 ⇒ k = 24.\nNumber of 50-paise coins = 6 × 24 = 144.',
    },
    {
      id: 'quant-32',
      subject: 'Ratio & Proportion',
      topic: 'Partnership',
      difficulty: 'Moderate',
      questionEn:
        'A, B, and C start a business: A invests ₹40,000 for 12 months, B invests ₹60,000 for 8 months, and C invests ₹80,000 for 9 months. Out of a total profit of ₹1,12,000, find C’s share.',
      questionHi:
        'A, B और C एक व्यवसाय शुरू करते हैं: A ₹40,000 बारह महीने के लिए, B ₹60,000 आठ महीने के लिए और C ₹80,000 नौ महीने के लिए निवेश करता है। ₹1,12,000 के कुल लाभ में C का हिस्सा ज्ञात कीजिए।',
      optionsEn: ['₹48,000', '₹32,000', '₹42,000', '₹44,000'],
      optionsHi: ['₹48,000', '₹32,000', '₹42,000', '₹44,000'],
      correctIndex: 0,
      shortcutTrick: 'Drop 4 zeros → 4×12 : 6×8 : 8×9 = 48:48:72 = 2:2:3 → C = (3/7)×1,12,000 = ₹48,000.',
      standardSolution:
        'Profit ratio = (40,000×12) : (60,000×8) : (80,000×9)\n= 48 : 48 : 72 = 2 : 2 : 3.\nSum of parts = 7.\nC’s share = (3 / 7) × 1,12,000 = 3 × 16,000 = ₹48,000.',
    },
    {
      id: 'quant-33',
      subject: 'Ratio & Proportion',
      topic: 'Mixture Replacement',
      difficulty: 'Hard',
      questionEn:
        'A container holds 80 litres of pure milk. 8 litres of milk is drawn out and replaced with water. This operation is repeated once more. How much milk remains in the container?',
      questionHi:
        'एक बर्तन में 80 लीटर शुद्ध दूध है। इसमें से 8 लीटर दूध निकालकर उतना ही पानी मिला दिया जाता है। यह प्रक्रिया एक बार और दोहराई जाती है। बर्तन में कितना दूध शेष है?',
      optionsEn: ['64 L', '65.6 L', '66.2 L', '64.8 L'],
      optionsHi: ['64 लीटर', '65.6 लीटर', '66.2 लीटर', '64.8 लीटर'],
      correctIndex: 3,
      shortcutTrick: '10% removed twice → 80 × 0.81 = 64.8 L (never do 80 − 16 = 64!).',
      standardSolution:
        'Remaining milk = Initial × (1 − Replaced/Total)ⁿ\n= 80 × (1 − 8/80)² = 80 × (9/10)²\n= 80 × 81/100 = 64.8 litres.',
    },
    {
      id: 'quant-34',
      subject: 'Ratio & Proportion',
      topic: 'Alligation',
      difficulty: 'Moderate',
      questionEn:
        'In what ratio must wheat costing ₹42/kg be mixed with wheat costing ₹54/kg so that the resulting mixture costs ₹49/kg?',
      questionHi:
        '₹42/किग्रा वाले गेहूँ को ₹54/किग्रा वाले गेहूँ के साथ किस अनुपात में मिलाया जाए कि मिश्रण का मूल्य ₹49/किग्रा हो जाए?',
      optionsEn: ['7 : 5', '5 : 7', '3 : 5', '4 : 7'],
      optionsHi: ['7 : 5', '5 : 7', '3 : 5', '4 : 7'],
      correctIndex: 1,
      shortcutTrick: 'Cross-subtract: (54 − 49) : (49 − 42) = 5 : 7.',
      standardSolution:
        'By the rule of alligation:\nQuantity of cheaper : Quantity of dearer\n= (Dearer − Mean) : (Mean − Cheaper)\n= (54 − 49) : (49 − 42) = 5 : 7.',
    },
    {
      id: 'quant-35',
      subject: 'Ratio & Proportion',
      topic: 'Income & Expenditure',
      difficulty: 'Hard',
      questionEn:
        'The monthly incomes of X and Y are in the ratio 5 : 4 and their expenditures are in the ratio 3 : 2. If each saves ₹8,000 per month, find X’s monthly income.',
      questionHi:
        'X और Y की मासिक आय का अनुपात 5 : 4 है और उनके व्यय का अनुपात 3 : 2 है। यदि प्रत्येक ₹8,000 मासिक बचाता है, तो X की मासिक आय ज्ञात कीजिए।',
      optionsEn: ['₹16,000', '₹18,000', '₹20,000', '₹24,000'],
      optionsHi: ['₹16,000', '₹18,000', '₹20,000', '₹24,000'],
      correctIndex: 2,
      shortcutTrick: 'Income − Exp = 2 parts for both! 2 parts = ₹8,000 → 1 part = ₹4,000 → X = ₹20,000.',
      standardSolution:
        'Let incomes be 5x, 4x and expenditures be 3y, 2y.\n5x − 3y = 8,000 and 4x − 2y = 8,000.\nSubtracting: x − y = 0 ⇒ x = y.\nSo 2x = 8,000 ⇒ x = 4,000.\nX’s income = 5 × 4,000 = ₹20,000.',
    },

    // --- Simple & Compound Interest (8) ---
    {
      id: 'quant-36',
      subject: 'Simple & Compound Interest',
      topic: '2-Year CI − SI Difference',
      difficulty: 'Easy',
      questionEn:
        'Find the difference between compound interest and simple interest on ₹8,000 at 5% per annum for 2 years.',
      questionHi:
        '₹8,000 पर 5% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर ज्ञात कीजिए।',
      optionsEn: ['₹20', '₹15', '₹25', '₹40'],
      optionsHi: ['₹20', '₹15', '₹25', '₹40'],
      correctIndex: 0,
      shortcutTrick: '5% of 8,000 = 400; 5% of 400 = ₹20 (interest on 1st year interest).',
      standardSolution:
        'For 2 years, CI − SI = P × (r / 100)²\n= 8,000 × (5 / 100)² = 8,000 × (1 / 400) = ₹20.',
    },
    {
      id: 'quant-37',
      subject: 'Simple & Compound Interest',
      topic: '3-Year CI − SI Difference',
      difficulty: 'Hard',
      questionEn:
        'What is the difference between compound interest and simple interest on ₹10,000 at 10% per annum for 3 years?',
      questionHi:
        '₹10,000 पर 10% वार्षिक दर से 3 वर्षों के चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर कितना है?',
      optionsEn: ['₹300', '₹305', '₹331', '₹310'],
      optionsHi: ['₹300', '₹305', '₹331', '₹310'],
      correctIndex: 3,
      shortcutTrick: '3-yr CI rate = 33.1%, SI rate = 30% → diff 3.1% of ₹10,000 = ₹310.',
      standardSolution:
        'For 3 years, CI − SI = P × (r/100)² × (3 + r/100)\n= 10,000 × (10/100)² × (3 + 0.1)\n= 10,000 × 0.01 × 3.1 = ₹310.',
    },
    {
      id: 'quant-38',
      subject: 'Simple & Compound Interest',
      topic: 'SI Sum Doubling',
      difficulty: 'Easy',
      questionEn:
        'A sum of money doubles itself at simple interest in 8 years. In how many years will it become 4 times itself at the same rate?',
      questionHi:
        'कोई धनराशि साधारण ब्याज की दर से 8 वर्षों में दोगुनी हो जाती है। उसी दर पर वह कितने वर्षों में स्वयं की 4 गुनी हो जाएगी?',
      optionsEn: ['16 years', '24 years', '20 years', '32 years'],
      optionsHi: ['16 वर्ष', '24 वर्ष', '20 वर्ष', '32 वर्ष'],
      correctIndex: 1,
      shortcutTrick: 'SI time ∝ (n − 1): (4 − 1)/(2 − 1) × 8 = 3 × 8 = 24 years.',
      standardSolution:
        'To double (100% interest) takes 8 years.\nRate = 100% / 8 = 12.5% p.a.\nTo become 4 times needs 300% interest.\nTime = 300 / 12.5 = 24 years.',
    },
    {
      id: 'quant-39',
      subject: 'Simple & Compound Interest',
      topic: 'CI Sum Tripling',
      difficulty: 'Easy',
      questionEn:
        'A sum of money placed at compound interest triples itself in 5 years. In how many years will it amount to 27 times itself?',
      questionHi:
        'चक्रवृद्धि ब्याज पर रखी गई कोई धनराशि 5 वर्षों में 3 गुनी हो जाती है। कितने वर्षों में यह स्वयं की 27 गुनी हो जाएगी?',
      optionsEn: ['12 years', '18 years', '15 years', '20 years'],
      optionsHi: ['12 वर्ष', '18 वर्ष', '15 वर्ष', '20 वर्ष'],
      correctIndex: 2,
      shortcutTrick: '27 = 3³ → multiply time by exponent: 5 × 3 = 15 years.',
      standardSolution:
        'After 5 years: P(1 + r/100)⁵ = 3P ⇒ (1 + r/100)⁵ = 3.\nCube both sides: (1 + r/100)¹⁵ = 3³ = 27.\nHence, it becomes 27 times in 15 years.',
    },
    {
      id: 'quant-40',
      subject: 'Simple & Compound Interest',
      topic: 'Half-Yearly Compounding',
      difficulty: 'Moderate',
      questionEn:
        'Calculate the compound interest on ₹12,000 for 1 year at 10% per annum, compounded half-yearly.',
      questionHi:
        '₹12,000 पर 10% वार्षिक दर से 1 वर्ष का चक्रवृद्धि ब्याज ज्ञात कीजिए, जबकि ब्याज अर्धवार्षिक संयोजित होता है।',
      optionsEn: ['₹1,230', '₹1,200', '₹1,220', '₹1,260'],
      optionsHi: ['₹1,230', '₹1,200', '₹1,220', '₹1,260'],
      correctIndex: 0,
      shortcutTrick: 'Half rate (5%), double terms (2) → eff. rate 10.25% → 1,200 + 30 = ₹1,230.',
      standardSolution:
        'Rate per half-year = 10% / 2 = 5%; Number of half-years = 2.\nAmount = 12,000 × (1.05)² = 12,000 × 1.1025 = ₹13,230.\nCI = 13,230 − 12,000 = ₹1,230.',
    },
    {
      id: 'quant-41',
      subject: 'Simple & Compound Interest',
      topic: 'SI Rate from Two Amounts',
      difficulty: 'Moderate',
      questionEn:
        'A certain sum at simple interest amounts to ₹1,440 in 2 years and ₹1,800 in 5 years. Find the annual rate of interest.',
      questionHi:
        'कोई धनराशि साधारण ब्याज पर 2 वर्षों में ₹1,440 और 5 वर्षों में ₹1,800 हो जाती है। वार्षिक ब्याज दर ज्ञात कीजिए।',
      optionsEn: ['8%', '10%', '9%', '12%'],
      optionsHi: ['8%', '10%', '9%', '12%'],
      correctIndex: 1,
      shortcutTrick: '3 yrs SI = 360 → 1 yr = 120 → P = 1,440 − 240 = 1,200 → r = 120/1,200 = 10%.',
      standardSolution:
        'Interest for (5 − 2) = 3 years = 1,800 − 1,440 = ₹360.\nInterest for 1 year = ₹120; for 2 years = ₹240.\nPrincipal = 1,440 − 240 = ₹1,200.\nRate = (120 × 100) / (1,200 × 1) = 10% p.a.',
    },
    {
      id: 'quant-42',
      subject: 'Simple & Compound Interest',
      topic: 'CI Rate from Consecutive Years',
      difficulty: 'Moderate',
      questionEn:
        'At compound interest, a sum grows to ₹4,410 in 2 years and ₹4,630.50 in 3 years. What is the rate of interest per annum?',
      questionHi:
        'चक्रवृद्धि ब्याज पर कोई धनराशि 2 वर्षों में ₹4,410 और 3 वर्षों में ₹4,630.50 हो जाती है। वार्षिक ब्याज दर क्या है?',
      optionsEn: ['4%', '6%', '8%', '5%'],
      optionsHi: ['4%', '6%', '8%', '5%'],
      correctIndex: 3,
      shortcutTrick: 'Diff = ₹220.50, which is exact half of ₹441 (10%) → 5%.',
      standardSolution:
        'For consecutive years under CI, 3rd-year interest is earned on the 2nd-year amount.\nInterest = 4,630.50 − 4,410 = ₹220.50.\nRate = (220.50 / 4,410) × 100 = 5% p.a.',
    },
    {
      id: 'quant-43',
      subject: 'Simple & Compound Interest',
      topic: 'Equal Annual Installment',
      difficulty: 'Hard',
      questionEn:
        'A loan of ₹2,100 is to be paid back in two equal annual installments at 10% p.a. compound interest. What is the value of each installment?',
      questionHi:
        '₹2,100 का ऋण 10% वार्षिक चक्रवृद्धि ब्याज दर पर दो समान वार्षिक किस्तों में चुकाया जाना है। प्रत्येक किस्त का मान क्या है?',
      optionsEn: ['₹1,155', '₹1,180', '₹1,210', '₹1,260'],
      optionsHi: ['₹1,155', '₹1,180', '₹1,210', '₹1,260'],
      correctIndex: 2,
      shortcutTrick: '10% → 10:11 → scale to 11²=121: (110+100)=210 parts = ₹2,100 → x = 121×10 = ₹1,210.',
      standardSolution:
        'Let each installment be x.\nx / 1.1 + x / (1.1)² = 2,100\n⇒ x × (10/11 + 100/121) = 2,100\n⇒ x × (210/121) = 2,100 ⇒ x = ₹1,210.',
    },

    // --- Percentages (7) ---
    {
      id: 'quant-44',
      subject: 'Percentages',
      topic: 'Price-Consumption Inverse',
      difficulty: 'Easy',
      questionEn:
        'The price of sugar increases by 25%. By what percentage must a household reduce its consumption so that total expenditure stays the same?',
      questionHi:
        'चीनी के मूल्य में 25% की वृद्धि होती है। कुल खर्च समान रखने के लिए एक परिवार को अपनी खपत में कितने प्रतिशत की कमी करनी चाहिए?',
      optionsEn: ['20%', '16⅔%', '22.5%', '25%'],
      optionsHi: ['20%', '16⅔%', '22.5%', '25%'],
      correctIndex: 0,
      shortcutTrick: 'r / (100 + r) × 100 = 25 / 125 × 100 = 20% (fraction +1/4 → −1/5).',
      standardSolution:
        'Let price = ₹100, consumption = 100 units, expenditure = ₹10,000.\nNew price = ₹125. New consumption = 10,000 / 125 = 80 units.\nReduction% = (100 − 80) / 100 × 100 = 20%.',
    },
    {
      id: 'quant-45',
      subject: 'Percentages',
      topic: 'Successive % Change',
      difficulty: 'Easy',
      questionEn:
        'If the length of a rectangle is increased by 20% and its breadth is decreased by 15%, what is the net percentage change in its area?',
      questionHi:
        'यदि किसी आयत की लंबाई 20% बढ़ाई जाती है और चौड़ाई 15% घटाई जाती है, तो इसके क्षेत्रफल में शुद्ध प्रतिशत परिवर्तन क्या है?',
      optionsEn: ['2% decrease', '5% increase', '2% increase', '3% increase'],
      optionsHi: ['2% कमी', '5% वृद्धि', '2% वृद्धि', '3% वृद्धि'],
      correctIndex: 2,
      shortcutTrick: 'a + b + ab/100 = +20 − 15 − (300/100) = +2% (increase).',
      standardSolution:
        'Let original area = 10 × 10 = 100 sq units.\nNew length = 12, new breadth = 8.5.\nNew area = 12 × 8.5 = 102 sq units.\nNet change = +2% (2% increase).',
    },
    {
      id: 'quant-46',
      subject: 'Percentages',
      topic: 'Election Votes',
      difficulty: 'Moderate',
      questionEn:
        'In a two-candidate election, 10% of the votes polled were invalid. The winner secured 60% of the valid votes and won by a majority of 1,440 votes. Find the total votes polled.',
      questionHi:
        'दो उम्मीदवारों के बीच एक चुनाव में 10% डाले गए मत अवैध थे। विजेता को वैध मतों के 60% मत मिले और वह 1,440 मतों से जीता। कुल डाले गए मत ज्ञात कीजिए।',
      optionsEn: ['7,200', '8,000', '7,500', '8,400'],
      optionsHi: ['7,200', '8,000', '7,500', '8,400'],
      correctIndex: 1,
      shortcutTrick: 'Margin = 20% of valid = 1,440 → valid = 7,200 → 7,200 ÷ 0.9 = 8,000.',
      standardSolution:
        'Let total votes polled = V. Valid votes = 0.9V.\nWinner got 60% and loser got 40% of valid votes.\nMajority = (60% − 40%) of 0.9V = 0.2 × 0.9V = 0.18V.\n0.18V = 1,440 ⇒ V = 1,440 / 0.18 = 8,000.',
    },
    {
      id: 'quant-47',
      subject: 'Percentages',
      topic: 'Venn Diagram Pass/Fail',
      difficulty: 'Moderate',
      questionEn:
        'In an examination, 65% of students passed in Maths, 55% passed in English, and 15% failed in both subjects. If 175 students passed in both, find the total number of students.',
      questionHi:
        'एक परीक्षा में 65% छात्र गणित में उत्तीर्ण हुए, 55% अंग्रेजी में उत्तीर्ण हुए और 15% दोनों विषयों में अनुत्तीर्ण रहे। यदि 175 छात्र दोनों विषयों में उत्तीर्ण हुए, तो कुल छात्र कितने हैं?',
      optionsEn: ['500', '450', '480', '550'],
      optionsHi: ['500', '450', '480', '550'],
      correctIndex: 0,
      shortcutTrick: 'Both passed = (65 + 55) − (100 − 15) = 35% = 175 (×5) → 100% = 500.',
      standardSolution:
        'Students passing at least one subject = 100% − 15% = 85%.\nBy inclusion-exclusion:\nn(M ∩ E) = n(M) + n(E) − n(M ∪ E) = 65% + 55% − 85% = 35%.\n35% = 175 ⇒ 1% = 5 ⇒ Total = 100% = 500 students.',
    },
    {
      id: 'quant-48',
      subject: 'Percentages',
      topic: 'Population Growth',
      difficulty: 'Moderate',
      questionEn:
        'The population of a town is 25,000. It increases by 10% in the first year and by 20% in the second year. What will be its population after 2 years?',
      questionHi:
        'एक कस्बे की जनसंख्या 25,000 है। यह पहले वर्ष में 10% और दूसरे वर्ष में 20% बढ़ती है। 2 वर्ष बाद इसकी जनसंख्या क्या होगी?',
      optionsEn: ['32,500', '33,500', '33,000', '34,000'],
      optionsHi: ['32,500', '33,500', '33,000', '34,000'],
      correctIndex: 2,
      shortcutTrick: 'Effective growth = 10 + 20 + 2 = 32%. 25,000 × 1.32 = 33,000 (132 × 250).',
      standardSolution:
        'Population after 1st year = 25,000 × 1.10 = 27,500.\nPopulation after 2nd year = 27,500 × 1.20 = 33,000.',
    },
    {
      id: 'quant-49',
      subject: 'Percentages',
      topic: 'Depreciation',
      difficulty: 'Hard',
      questionEn:
        'The value of a car depreciates by 20% every year. If its current value is ₹5,12,000, what was its value 2 years ago?',
      questionHi:
        'एक कार का मूल्य प्रतिवर्ष 20% घटता है। यदि इसका वर्तमान मूल्य ₹5,12,000 है, तो 2 वर्ष पहले इसका मूल्य क्या था?',
      optionsEn: ['₹7,20,000', '₹7,50,000', '₹7,80,000', '₹8,00,000'],
      optionsHi: ['₹7,20,000', '₹7,50,000', '₹7,80,000', '₹8,00,000'],
      correctIndex: 3,
      shortcutTrick: '80% = 4/5 → go back: × (5/4)² = 25/16. 512 ÷ 16 = 32 → 32 × 25 = 800 → ₹8,00,000.',
      standardSolution:
        'Let value 2 years ago be V.\nV × (1 − 20/100)² = 5,12,000\n⇒ V × 0.64 = 5,12,000\n⇒ V = 5,12,000 / 0.64 = ₹8,00,000.',
    },
    {
      id: 'quant-50',
      subject: 'Percentages',
      topic: 'Price Drop & Extra Quantity',
      difficulty: 'Hard',
      questionEn:
        'Due to a 20% reduction in the price of wheat, a buyer can purchase 5 kg more wheat for ₹400. What is the reduced price per kg?',
      questionHi:
        'गेहूँ के मूल्य में 20% की कमी के कारण एक खरीदार ₹400 में 5 किग्रा अधिक गेहूँ खरीद सकता है। गेहूँ का घटा हुआ मूल्य प्रति किग्रा क्या है?',
      optionsEn: ['₹18/kg', '₹16/kg', '₹20/kg', '₹24/kg'],
      optionsHi: ['₹18/किग्रा', '₹16/किग्रा', '₹20/किग्रा', '₹24/किग्रा'],
      correctIndex: 1,
      shortcutTrick: '20% saving on ₹400 = ₹80 buys the extra 5 kg → new price = 80 ÷ 5 = ₹16/kg.',
      standardSolution:
        'Let original price = ₹P/kg; reduced price = ₹0.8P/kg.\n400 / (0.8P) − 400 / P = 5\n⇒ 500/P − 400/P = 5 ⇒ 100/P = 5 ⇒ P = ₹20/kg.\nReduced price = 0.8 × 20 = ₹16/kg.',
    },
  ],
};
