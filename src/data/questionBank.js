export const QUESTION_BANK = [
  // =========================================================
  // 1. RAILWAYS, SSC, UPSC & GENERAL AWARENESS / SCIENCE
  // =========================================================
  {
    id: 'rail-1',
    type: 'mcq',
    topic: 'Indian Railways GK',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question:
      'Which zone of Indian Railways operates the longest route length and has its headquarters at Baroda House, New Delhi?',
    options: [
      'Northern Railway',
      'Western Railway',
      'Central Railway',
      'Eastern Railway',
    ],
    correctOptionIndex: 0,
    hint: 'Think of the major railway zone serving Delhi, Punjab, Haryana, Himachal Pradesh, and parts of UP.',
    steps: [
      'Indian Railways is divided into operational zones headquartered across major cities.',
      'Northern Railway (NR), headquartered at Baroda House in New Delhi, covers the largest route network among all zones.',
      'Western Railway and Central Railway are both headquartered in Mumbai; Eastern Railway is headquartered in Kolkata.',
    ],
    proTip:
      'Zone HQ Quick Map: Northern → New Delhi; Eastern & South Eastern → Kolkata; Central & Western → Mumbai; Southern → Chennai.',
  },
  {
    id: 'rail-2',
    type: 'mcq',
    topic: 'Trains & Relative Speed',
    difficulty: 'Medium',
    domains: ['railways', 'quant', 'ssc', 'aptitude', 'placement'],
    question:
      'Two trains of lengths 140 m and 160 m run on parallel tracks in opposite directions at speeds of 60 km/h and 48 km/h respectively. How long will they take to completely cross each other?',
    options: ['8 seconds', '10 seconds', '12 seconds', '15 seconds'],
    correctOptionIndex: 1,
    hint: 'When two trains travel in opposite directions, their relative speed is the SUM of their speeds.',
    steps: [
      'Total distance to cross = 140 m + 160 m = 300 m.',
      'Relative speed (opposite directions) = 60 + 48 = 108 km/h.',
      'Convert km/h to m/s by multiplying by 5/18: 108 × (5/18) = 30 m/s.',
      'Time taken = Distance / Relative Speed = 300 / 30 = 10 seconds.',
    ],
    proTip:
      'Remember 18 km/h = 5 m/s! Since 108 = 18 × 6, 108 km/h immediately equals 5 × 6 = 30 m/s.',
  },
  {
    id: 'rail-3',
    type: 'mcq',
    topic: 'General Science (Physics)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question: 'What is the SI unit of electrical resistance?',
    options: ['Ampere', 'Volt', 'Ohm', 'Watt'],
    correctOptionIndex: 2,
    hint: 'Recall Ohm’s Law: V = I × R, named after German physicist Georg Simon Ohm.',
    steps: [
      'Electrical resistance measures opposition to electric current (R = V / I).',
      'Its SI unit is the Ohm (Ω), equal to 1 Volt per Ampere.',
      'Ampere measures current, Volt measures potential difference, and Watt measures power.',
    ],
    proTip:
      'Associate the famous law directly with its unit: Ohm’s Law → Resistance in Ohms (Ω).',
  },
  {
    id: 'rail-4',
    type: 'mcq',
    topic: 'General Science (Chemistry)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question:
      'Brass, widely used in hardware and railway signaling fittings, is an alloy primarily composed of which two metals?',
    options: [
      'Copper and Tin',
      'Copper and Zinc',
      'Iron and Carbon',
      'Lead and Tin',
    ],
    correctOptionIndex: 1,
    hint: 'Distinguish Brass carefully from Bronze (Copper + Tin).',
    steps: [
      'Brass is a substitutional alloy made primarily of Copper (Cu) and Zinc (Zn).',
      'Bronze is made of Copper and Tin; Solder is commonly Lead and Tin; Steel is Iron with Carbon.',
    ],
    proTip:
      'Mnemonic: "BraZ" has a Z for Zinc (Copper + Zinc), whereas "BronZe" is Copper + Tin (think "Bron-T" no Z-metal!).',
  },
  {
    id: 'rail-5',
    type: 'mcq',
    topic: 'Indian Polity',
    difficulty: 'Medium',
    domains: ['govt-gk', 'railways', 'ssc', 'upsc'],
    question:
      'Which Constitutional Amendment lowered the voting age in India from 21 years to 18 years?',
    options: [
      '42nd Amendment',
      '44th Amendment',
      '61st Amendment',
      '73rd Amendment',
    ],
    correctOptionIndex: 2,
    hint: 'It was enacted in 1988 during Rajiv Gandhi’s tenure and amended Article 326.',
    steps: [
      'The 61st Constitutional Amendment Act, 1988 reduced the minimum voting age for Lok Sabha and State Legislative Assembly elections from 21 to 18 years.',
      '42nd Amendment is known as the "Mini-Constitution"; 44th reversed Emergency excesses; 73rd gave constitutional status to Panchayati Raj.',
    ],
    proTip:
      'Year Trick: 61st Amendment (1988–89) → 18 years voting age. Always asked in RRB NTPC and SSC exams!',
  },
  {
    id: 'rail-6',
    type: 'mcq',
    topic: 'Indian Geography',
    difficulty: 'Medium',
    domains: ['govt-gk', 'railways', 'upsc', 'ssc'],
    question:
      'Which peninsular river originates from the Amarkantak Plateau in Madhya Pradesh and flows westward into the Arabian Sea through a rift valley?',
    options: ['Godavari', 'Mahanadi', 'Narmada', 'Kaveri'],
    correctOptionIndex: 2,
    hint: 'Most peninsular rivers flow east into the Bay of Bengal; only two major ones flow west between Vindhya and Satpura.',
    steps: [
      'The Narmada River rises at Amarkantak in Madhya Pradesh and flows westward through a structural rift valley between the Vindhya and Satpura ranges.',
      'Godavari, Mahanadi, and Kaveri all flow eastward into the Bay of Bengal.',
    ],
    proTip:
      'West-flowing Rift Rivers: "Narmada & Tapi" (both drain into the Arabian Sea forming estuaries, not deltas).',
  },
  {
    id: 'rail-7',
    type: 'mcq',
    topic: 'General Science (Biology)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question:
      'Which human blood group is termed the "universal donor" for red blood cell transfusions?',
    options: [
      'AB Positive (AB+)',
      'O Positive (O+)',
      'O Negative (O-)',
      'A Negative (A-)',
    ],
    correctOptionIndex: 2,
    hint: 'Donor red blood cells must lack A, B, and Rh (D) surface antigens so the recipient’s antibodies do not attack them.',
    steps: [
      'Type O Negative (O-) red blood cells carry neither A/B antigens nor the Rh factor antigen.',
      'Because there are no surface antigens to trigger an immune reaction, O- RBCs can safely be given in emergencies to recipients of any blood group.',
      'Conversely, AB+ is the universal recipient for red blood cells.',
    ],
    proTip:
      'O- = Universal RBC Donor (zero antigens); AB+ = Universal RBC Recipient (zero anti-A/B/Rh antibodies).',
  },
  {
    id: 'rail-8',
    type: 'mcq',
    topic: 'LCM & Signal Timing',
    difficulty: 'Easy',
    domains: ['railways', 'quant', 'aptitude', 'ssc'],
    question:
      'At a railway junction, Signal A turns green every 12 minutes, Signal B every 18 minutes, and Signal C every 24 minutes. If all three turn green together at 08:00 AM, when will they next turn green together?',
    options: ['08:48 AM', '09:00 AM', '09:12 AM', '09:24 AM'],
    correctOptionIndex: 2,
    hint: 'Find the Least Common Multiple (LCM) of 12, 18, and 24 minutes.',
    steps: [
      'Compute LCM(12, 18, 24): 12 = 2²×3, 18 = 2×3², 24 = 2³×3.',
      'LCM = 2³ × 3² = 8 × 9 = 72 minutes.',
      '72 minutes = 1 hour and 12 minutes.',
      '08:00 AM + 1 hour 12 minutes = 09:12 AM.',
    ],
    proTip:
      'Take multiples of the largest number (24): 24 (not div by 18), 48 (not div by 18), 72 (divisible by 12, 18, 24) → 72 mins!',
  },
  {
    id: 'rail-9',
    type: 'mcq',
    topic: 'Banking & RBI Policy',
    difficulty: 'Medium',
    domains: ['banking', 'govt-gk', 'upsc'],
    question:
      'What does the term "CRR" (Cash Reserve Ratio) refer to in Indian banking?',
    options: [
      'Interest rate paid by RBI on government bonds',
      'Percentage of NDTL that banks must hold as cash reserves with the RBI',
      'Maximum loan limit allowed per corporate borrower',
      'Ratio of foreign exchange reserves to total imports',
    ],
    correctOptionIndex: 1,
    hint: 'It is a mandatory reserve requirement held directly with the central bank without earning interest.',
    steps: [
      'Cash Reserve Ratio (CRR) is the fraction of a commercial bank’s Net Demand and Time Liabilities (NDTL) that must be maintained as liquid cash with the Reserve Bank of India.',
      'Unlike SLR (held by banks themselves in gold/G-Secs), CRR stays directly with RBI and earns zero interest.',
    ],
    proTip:
      'CRR = Cash with RBI; SLR = Statutory Liquidity held by Bank itself (Cash/Gold/Approved Securities).',
  },
  {
    id: 'rail-10',
    type: 'mcq',
    topic: 'Indian Railways History',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk'],
    question:
      'In which year did the first passenger train in India run between Bori Bunder (Mumbai) and Thane?',
    options: ['1848', '1853', '1857', '1869'],
    correctOptionIndex: 1,
    hint: 'It ran during Lord Dalhousie’s Governor-Generalship, four years before the 1857 Revolt.',
    steps: [
      'India’s first passenger train operated on April 16, 1853, covering 34 km from Bori Bunder (Mumbai) to Thane.',
      'Three steam locomotives—Sahib, Sindh, and Sultan—pulled 14 carriages.',
    ],
    proTip:
      'Anchor Date: 1853 (First Railway & Telegraph under Lord Dalhousie) — 4 years prior to 1857!',
  },
  {
    id: 'ssc-5',
    type: 'mcq',
    topic: 'Indian Polity',
    difficulty: 'Medium',
    domains: ['govt-gk', 'ssc', 'railways', 'upsc'],
    question:
      'Under which Article of the Indian Constitution can the President of India declare a National Emergency on grounds of war, external aggression, or armed rebellion?',
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
    correctOptionIndex: 0,
    hint: 'Emergency provisions appear in Part XVIII (Articles 352 to 360) of the Constitution.',
    steps: [
      'Article 352 empowers the President to proclaim a National Emergency in case of war, external aggression, or armed rebellion.',
      'Article 356 deals with State Emergency (President’s Rule) due to failure of constitutional machinery in a state.',
      'Article 360 covers Financial Emergency, while Article 368 specifies the power to amend the Constitution.',
    ],
    proTip:
      'Use the "+4 Emergency Rule": 352 (National) → +4 = 356 (State/President’s Rule) → +4 = 360 (Financial).',
  },
  {
    id: 'ssc-6',
    type: 'mcq',
    topic: 'General Science',
    difficulty: 'Easy',
    domains: ['govt-gk', 'ssc', 'railways'],
    question:
      'Which vitamin is water-soluble, essential for collagen synthesis, and causes scurvy upon deficiency?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
    correctOptionIndex: 1,
    hint: 'Citrus fruits are rich in this vitamin, also known as ascorbic acid.',
    steps: [
      'Vitamins are grouped into fat-soluble (A, D, E, K) and water-soluble (B-complex and C).',
      'Vitamin C (ascorbic acid) is water-soluble and vital for tissue repair and collagen synthesis.',
      'Deficiency of Vitamin C leads to scurvy (bleeding gums and slow wound healing).',
    ],
    proTip:
      'Mnemonic "KEDA" is fat-soluble (K, E, D, A). Only B and C are water-soluble—never mix them up in SSC GS!',
  },
  {
    id: 'upsc-1',
    type: 'mcq',
    topic: 'Indian Economy',
    difficulty: 'Hard',
    domains: ['upsc', 'banking', 'govt-gk'],
    question:
      'When the Reserve Bank of India (RBI) increases the Repo Rate to curb inflation, what is the immediate expected impact on market liquidity and borrowing costs?',
    options: [
      'Market liquidity increases and borrowing becomes cheaper',
      'Market liquidity decreases and borrowing becomes costlier',
      'Commercial banks earn higher interest on CRR deposits',
      'Fiscal deficit automatically drops to zero',
    ],
    correctOptionIndex: 1,
    hint: 'Think of the Repo Rate as the wholesale cost of short-term money for commercial banks.',
    steps: [
      'The Repo Rate is the interest rate at which the RBI lends short-term funds to commercial banks against government securities.',
      'When RBI hikes the Repo Rate, borrowing funds becomes more expensive for commercial banks.',
      'Banks pass on this higher cost to consumers and businesses via higher loan rates, which reduces credit demand and absorbs excess liquidity.',
    ],
    proTip:
      'Hawkish RBI = High Repo = Tight Liquidity (fights inflation). Dovish RBI = Low Repo = Easy Liquidity (boosts growth).',
  },
  {
    id: 'upsc-2',
    type: 'mcq',
    topic: 'Environment & Geography',
    difficulty: 'Hard',
    domains: ['upsc', 'govt-gk', 'railways'],
    question:
      'Consider the following pairs of Tiger Reserves and States:\n1. Bandipur — Karnataka\n2. Similipal — Odisha\n3. Sariska — Rajasthan\nWhich of the pairs given above are correctly matched?',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
    correctOptionIndex: 3,
    hint: 'All three are flagship reserves from Project Tiger’s early batches across South, East, and West India.',
    steps: [
      'Bandipur Tiger Reserve is located in Chamarajanagar district of Karnataka (part of the Nilgiri Biosphere Reserve).',
      'Similipal Tiger Reserve is located in Mayurbhanj district of Odisha.',
      'Sariska Tiger Reserve is situated in Alwar district of Rajasthan in the Aravalli hills.',
      'Therefore, all three pairs (1, 2, and 3) are correctly matched.',
    ],
    proTip:
      'Map-link reserves by hill ranges: Bandipur (Nilgiris/Karnataka), Similipal (Eastern Ghats/Odisha), Sariska & Ranthambore (Aravallis/Rajasthan).',
  },
  {
    id: 'upsc-3',
    type: 'mcq',
    topic: 'Modern Indian History',
    difficulty: 'Medium',
    domains: ['upsc', 'govt-gk', 'ssc', 'railways'],
    question:
      'Who among the following founded the "Servants of India Society" in 1905 to train dedicated citizens for national service?',
    options: [
      'Bal Gangadhar Tilak',
      'Gopal Krishna Gokhale',
      'Lala Lajpat Rai',
      'Dadabhai Naoroji',
    ],
    correctOptionIndex: 1,
    hint: 'He was a prominent Moderate leader of the Indian National Congress and political mentor to Mahatma Gandhi.',
    steps: [
      'The Servants of India Society was formed in Pune, Maharashtra on June 12, 1905.',
      'It was founded by Gopal Krishna Gokhale alongside Natesh Appaji Dravid, Gopal Krishna Deodhar, and Anant Patwardhan.',
      'Its mission was to unite and train Indians of different ethnicities and religions in welfare work and constitutional service.',
    ],
    proTip:
      'Remember 1905 Banaras INC Session + Servants of India Society both belong to Gopal Krishna Gokhale!',
  },

  // =========================================================
  // 2. GOOGLE / FAANG ANALYTICAL PUZZLES & COMPANY APTITUDE
  // =========================================================
  {
    id: 'puz-1',
    type: 'mcq',
    topic: 'Analytical Puzzle',
    difficulty: 'Hard',
    domains: ['puzzle', 'google', 'placement', 'reasoning'],
    question:
      'You have 25 horses and a race track with 5 lanes (no stopwatch). What is the minimum number of races required to reliably determine the top 3 fastest horses?',
    options: ['6 races', '7 races', '8 races', '9 races'],
    correctOptionIndex: 1,
    hint: 'First race 5 groups of 5, then race the 5 winners—and think carefully about who can still reach 2nd or 3rd place.',
    steps: [
      'Races 1–5: Divide the 25 horses into 5 groups (A, B, C, D, E) and race each group.',
      'Race 6: Race the 5 group winners (A1, B1, C1, D1, E1). Suppose the order is A1 > B1 > C1 > D1 > E1. A1 is guaranteed overall #1.',
      'All horses from groups D and E, plus B3, B4, B5, C2–C5, and A4–A5 cannot finish in the top 3.',
      'Race 7: Race the remaining 5 candidates for 2nd and 3rd place: A2, A3, B1, B2, C1.',
      'The top 2 horses in Race 7 are the overall 2nd and 3rd fastest. Minimum = 5 + 1 + 1 = 7 races.',
    ],
    proTip:
      'Google Interview Classic: 25 horses / 5 lanes = 7 races! Only 5 horses can challenge A1’s runner-up spots, fitting cleanly in one final 5-lane race.',
  },
  {
    id: 'puz-2',
    type: 'mcq',
    topic: 'Logical Weighing',
    difficulty: 'Medium',
    domains: ['puzzle', 'google', 'placement', 'reasoning', 'aptitude'],
    question:
      'You are given 8 identical-looking marbles where 7 have equal weight and 1 is slightly heavier. Using a two-pan balance scale, what is the minimum number of weighings needed in the worst case to guarantee finding the heavy marble?',
    options: ['2 weighings', '3 weighings', '4 weighings', '5 weighings'],
    correctOptionIndex: 0,
    hint: 'Don’t split 4 vs 4! A balance scale has 3 outcomes: Left heavy, Right heavy, or Equal.',
    steps: [
      'Weighing 1: Place 3 marbles on the left pan and 3 on the right pan (leave 2 aside).',
      'Case A (Equal): The heavy marble is among the 2 set aside → Weighing 2 compares those 2 (1 vs 1) to find it.',
      'Case B (Unequal): The heavy marble is in the heavier group of 3 → Weighing 2 compares any 2 of those 3 (1 vs 1); if balanced, the 3rd is heavy.',
      'In every case, 2 weighings suffice!',
    ],
    proTip:
      'Ternary Search Rule: Each balance weighing divides possibilities by 3. Since 3² = 9 ≥ 8, 2 weighings are mathematically optimal!',
  },
  {
    id: 'puz-3',
    type: 'mcq',
    topic: 'Conditional Probability',
    difficulty: 'Medium',
    domains: ['puzzle', 'google', 'quant', 'placement'],
    question:
      'A fair coin is tossed 3 times. Given that at least one toss results in Heads, what is the probability that all 3 tosses are Heads?',
    options: ['1/8', '1/7', '1/4', '3/8'],
    correctOptionIndex: 1,
    hint: 'Conditioning on "at least one Head" removes exactly one outcome from the 8-element sample space.',
    steps: [
      'A fair coin tossed 3 times has 2³ = 8 equally likely outcomes.',
      'The condition "at least one Head" eliminates only the outcome (T, T, T), leaving 7 valid outcomes.',
      'Out of these 7 valid outcomes, only (H, H, H) has all 3 Heads.',
      'Conditional probability = 1 / 7.',
    ],
    proTip:
      'Watch sample space reduction: "Given at least one H" shrinks denominator from 2ⁿ to (2ⁿ - 1).',
  },
  {
    id: 'puz-4',
    type: 'mcq',
    topic: 'Binary Encoding Puzzle',
    difficulty: 'Hard',
    domains: ['puzzle', 'google', 'placement', 'coding'],
    question:
      'A lab has 1,000 bottles of reagent, exactly 1 of which is contaminated (detected in 24 hours). What is the minimum number of test strips required in a single 24-hour round to pinpoint the exact contaminated bottle?',
    options: ['8', '10', '16', '32'],
    correctOptionIndex: 1,
    hint: 'Think of each test strip as a single binary bit (positive or negative) identifying the bottle index.',
    steps: [
      'Each test strip yields a binary result (contaminated = 1, clean = 0) after 24 hours.',
      'With k strips, we can uniquely encode 2^k different outcomes.',
      'Find the smallest k such that 2^k ≥ 1000: 2^9 = 512 (too small), 2^10 = 1024 ≥ 1000.',
      'Label bottles 1 to 1000 in binary and apply drops from bottle i to each strip where bit j of i is 1. Thus 10 strips identify any bottle!',
    ],
    proTip:
      'Whenever a single-round parallel test gives Yes/No results across N items, minimum testers = ⌈log₂(N)⌉.',
  },
  {
    id: 'puz-5',
    type: 'mcq',
    topic: 'Optimal Search Strategy',
    difficulty: 'Hard',
    domains: ['puzzle', 'google', 'placement', 'coding'],
    question:
      'With 2 identical glass eggs and a 100-story building, what is the minimum number of drops required in the worst case to find the exact highest floor from which an egg does not break?',
    options: ['10 drops', '14 drops', '16 drops', '50 drops'],
    correctOptionIndex: 1,
    hint: 'Choose an initial floor x such that if Egg 1 breaks, Egg 2 tests x - 1 floors; if it survives, step up by x - 1 next.',
    steps: [
      'To keep total worst-case drops constant at k regardless of where Egg 1 breaks, step sizes must decrease by 1 each jump: k + (k - 1) + (k - 2) + ... + 1 ≥ 100.',
      'Sum = k(k + 1) / 2 ≥ 100 → k(k + 1) ≥ 200.',
      'For k = 13: 13 × 14 / 2 = 91 (< 100). For k = 14: 14 × 15 / 2 = 105 (≥ 100).',
      'Start at floor 14, then 27 (+13), 39 (+12), etc. Worst-case drops = 14.',
    ],
    proTip:
      '2-Egg Formula: Smallest integer k where k(k + 1)/2 ≥ N. For 100 floors, k = 14; for 36 floors, k = 8!',
  },
  {
    id: 'puz-6',
    type: 'mcq',
    topic: 'Set Theory & Venn Diagrams',
    difficulty: 'Easy',
    domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'],
    question:
      'In a software team of 40 engineers, 24 know Python, 18 know Go, and 6 know neither language. How many engineers know BOTH Python and Go?',
    options: ['6', '8', '10', '12'],
    correctOptionIndex: 1,
    hint: 'First subtract the 6 who know neither to find how many know at least one language.',
    steps: [
      'Engineers knowing at least one language = 40 - 6 = 34.',
      'Using Inclusion-Exclusion: |Python ∪ Go| = |Python| + |Go| - |Both|.',
      '34 = 24 + 18 - |Both| → 34 = 42 - |Both|.',
      '|Both| = 42 - 34 = 8 engineers.',
    ],
    proTip:
      'Overlap Shortcut: (Sum of sets + Neither) - Total = 24 + 18 + 6 - 40 = 8 directly!',
  },
  {
    id: 'puz-7',
    type: 'mcq',
    topic: 'Combinatorics & Grid Paths',
    difficulty: 'Medium',
    domains: ['quant', 'google', 'placement', 'coding'],
    question:
      'On a 4 × 4 grid, how many distinct shortest paths exist from the bottom-left corner (0, 0) to the top-right corner (4, 4) moving only Right or Up along grid edges?',
    options: ['32', '56', '70', '120'],
    correctOptionIndex: 2,
    hint: 'Every shortest path uses 8 total steps: exactly 4 Right steps and 4 Up steps in some order.',
    steps: [
      'To go from (0, 0) to (4, 4), you must take 4 steps Right (R) and 4 steps Up (U), for a total of 8 steps.',
      'The number of unique sequences of 4 R’s and 4 U’s is C(8, 4).',
      'C(8, 4) = (8 × 7 × 6 × 5) / (4 × 3 × 2 × 1) = 1680 / 24 = 70.',
    ],
    proTip:
      'Grid Paths Formula: From (0,0) to (m,n), shortest paths = C(m + n, m). Here C(8, 4) = 70.',
  },
  {
    id: 'puz-8',
    type: 'mcq',
    topic: 'Logarithms & Equations',
    difficulty: 'Medium',
    domains: ['quant', 'google', 'placement', 'coding'],
    question: 'If log₂(x) + log₂(x - 6) = 4, find the valid value of x.',
    options: ['4', '6', '8', '10'],
    correctOptionIndex: 2,
    hint: 'Combine the logarithms using log(a) + log(b) = log(a · b) and ensure x - 6 > 0.',
    steps: [
      'Domain requires x > 0 and x - 6 > 0, so x > 6.',
      'Combine logs: log₂(x(x - 6)) = 4 → x(x - 6) = 2⁴ = 16.',
      'x² - 6x - 16 = 0 → (x - 8)(x + 2) = 0.',
      'Since x > 6, only x = 8 is valid. Check: log₂(8) + log₂(2) = 3 + 1 = 4.',
    ],
    proTip:
      'In MCQs, plug the options above 6 straight in! Testing x = 8 gives 3 + 1 = 4 in 3 seconds.',
  },
  {
    id: 'puz-9',
    type: 'mcq',
    topic: 'Number Theory & Remainders',
    difficulty: 'Medium',
    domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'],
    question: 'What is the remainder when 7¹⁰⁰ is divided by 6?',
    options: ['1', '2', '4', '5'],
    correctOptionIndex: 0,
    hint: 'Notice how close 7 is to 6: 7 = 6 + 1.',
    steps: [
      'Write 7 as (6 + 1), which leaves remainder 1 when divided by 6: 7 ≡ 1 (mod 6).',
      'Raise both sides to the 100th power: 7¹⁰⁰ ≡ 1¹⁰⁰ ≡ 1 (mod 6).',
      'Therefore, the remainder is 1.',
    ],
    proTip:
      'Remainder Rule: (kn + 1)^m divided by n ALWAYS leaves remainder 1 for any positive integer m!',
  },
  {
    id: 'puz-10',
    type: 'mcq',
    topic: 'Data Sufficiency',
    difficulty: 'Medium',
    domains: ['reasoning', 'google', 'banking', 'placement'],
    question:
      'Question: What is the exact value of integer X?\nStatement I: X² = 16\nStatement II: X > 0\nWhich option accurately describes sufficiency?',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements I and II together are required',
      'Neither statement is sufficient',
    ],
    correctOptionIndex: 2,
    hint: 'Check if X² = 16 gives one unique value or two possible values.',
    steps: [
      'From Statement I alone: X² = 16 implies X = +4 or X = -4 (two possible values, not unique).',
      'From Statement II alone: X > 0 allows any positive integer (1, 2, 3, ...), not unique.',
      'Combining both: X² = 16 AND X > 0 uniquely determines X = 4.',
    ],
    proTip:
      'Data Sufficiency Golden Rule: Always beware of x² = k yielding ±√k—you must confirm sign positivity/negativity before marking sufficient!',
  },

  // =========================================================
  // 3. QUANTITATIVE APTITUDE, REASONING & VERBAL
  // =========================================================
  {
    id: 'ssc-1',
    type: 'mcq',
    topic: 'Profit & Loss',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways', 'aptitude', 'placement'],
    question:
      'A shopkeeper marks an article 40% above its cost price and gives a discount of 25% on the marked price. What is his net profit or loss percentage?',
    options: ['5% Profit', '10% Profit', '15% Profit', '5% Loss'],
    correctOptionIndex: 0,
    hint: 'Assume the Cost Price (CP) is 100, compute the Marked Price, and then apply the 25% discount.',
    steps: [
      'Let the Cost Price (CP) of the article = ₹100.',
      'Marked Price (MP) is 40% above CP: MP = 100 + 40 = ₹140.',
      'Discount = 25% of MP = 0.25 × 140 = ₹35.',
      'Selling Price (SP) = MP - Discount = 140 - 35 = ₹105.',
      'Since SP (105) > CP (100), Profit = ₹5 on ₹100, which is 5% Profit.',
    ],
    proTip:
      'Successive Percentage Formula: Net % = a + b + (a × b)/100 = +40 - 25 + (40 × -25)/100 = 15 - 10 = +5% (positive means profit).',
  },
  {
    id: 'ssc-2',
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways', 'aptitude', 'banking', 'placement'],
    question:
      'A can complete a piece of work in 15 days and B can complete the same work in 20 days. If they work together for 4 days, what fraction of the total work is left?',
    options: ['7/15', '8/15', '1/4', '11/15'],
    correctOptionIndex: 1,
    hint: 'Take the LCM of 15 and 20 as the total units of work to avoid messy fractions initially.',
    steps: [
      'Let Total Work = LCM(15, 20) = 60 units.',
      'A’s 1-day efficiency = 60 / 15 = 4 units/day.',
      'B’s 1-day efficiency = 60 / 20 = 3 units/day.',
      'Combined efficiency of A and B = 4 + 3 = 7 units/day.',
      'Work done in 4 days = 4 × 7 = 28 units. Remaining work = 60 - 28 = 32 units.',
      'Fraction of work left = 32 / 60 = 8/15.',
    ],
    proTip:
      'LCM Method saves 30–40 seconds per Time & Work problem by converting fractional rates into clean integer units.',
  },
  {
    id: 'ssc-3',
    type: 'mcq',
    topic: 'Algebra',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways'],
    question: 'If x + (1 / x) = 5, find the value of x³ + (1 / x³).',
    options: ['110', '125', '140', '115'],
    correctOptionIndex: 0,
    hint: 'Cube both sides of the equation using (a + b)³ = a³ + b³ + 3ab(a + b).',
    steps: [
      'Given: x + (1/x) = 5.',
      'Cube both sides: (x + 1/x)³ = 5³ = 125.',
      'Expand LHS: x³ + 1/x³ + 3 · x · (1/x) · (x + 1/x) = 125.',
      'Substitute x + 1/x = 5: x³ + 1/x³ + 3(1)(5) = 125.',
      'x³ + 1/x³ = 125 - 15 = 110.',
    ],
    proTip:
      'Direct SSC Identity: Whenever x + 1/x = k, then x³ + 1/x³ = k³ - 3k. Here 5³ - 3(5) = 125 - 15 = 110 in 3 seconds!',
  },
  {
    id: 'ssc-4',
    type: 'mcq',
    topic: 'Number Series',
    difficulty: 'Easy',
    domains: ['reasoning', 'ssc', 'railways', 'aptitude', 'placement'],
    question: 'Find the missing number in the series: 7, 13, 25, 49, 97, ?',
    options: ['189', '191', '193', '195'],
    correctOptionIndex: 2,
    hint: 'Check either the difference between consecutive terms or how each term relates to double the previous term.',
    steps: [
      'Observe the pattern between consecutive numbers: 13 - 7 = 6, 25 - 13 = 12, 49 - 25 = 24, 97 - 49 = 48.',
      'Each difference doubles: 6, 12, 24, 48, so the next difference is 48 × 2 = 96.',
      'Add 96 to the last term: 97 + 96 = 193.',
    ],
    proTip:
      'Alternative pattern: Term_next = (Term_prev × 2) - 1. Verify: 97 × 2 - 1 = 194 - 1 = 193. Check unit digit first: 7×2 - 1 ends in 3!',
  },
  {
    id: 'ssc-7',
    type: 'mcq',
    topic: 'English Antonyms',
    difficulty: 'Easy',
    domains: ['verbal', 'ssc', 'banking', 'placement'],
    question: 'Choose the word most nearly OPPOSITE in meaning to "EPHEMERAL":',
    options: ['Transient', 'Fleeting', 'Perpetual', 'Fragile'],
    correctOptionIndex: 2,
    hint: 'Ephemeral describes something that lasts for a very brief period, like a mayfly or a passing trend.',
    steps: [
      '"Ephemeral" means short-lived, temporary, or lasting for only a brief time.',
      '"Transient" and "Fleeting" are synonyms of ephemeral, not antonyms.',
      '"Perpetual" means never-ending or continuing forever, which is the exact opposite of ephemeral.',
    ],
    proTip:
      'Elimination Trick: If two options are near-synonyms of each other ("Transient" and "Fleeting"), neither can be the sole correct answer!',
  },
  {
    id: 'ssc-8',
    type: 'mcq',
    topic: 'Mensuration',
    difficulty: 'Easy',
    domains: ['quant', 'ssc', 'railways', 'aptitude'],
    question:
      'The ratio of the radii of two circles is 3 : 4. What is the ratio of their areas?',
    options: ['3 : 4', '6 : 8', '9 : 16', '27 : 64'],
    correctOptionIndex: 2,
    hint: 'Recall the formula for the area of a circle: A = πr².',
    steps: [
      'Let the radii of the two circles be 3r and 4r.',
      'Area₁ = π(3r)² = 9πr² and Area₂ = π(4r)² = 16πr².',
      'Ratio of areas = 9πr² : 16πr² = 9 : 16.',
    ],
    proTip:
      'Dimension Rule: For similar 2D figures, perimeter scales linearly (a:b), area scales as squares (a²:b²), and 3D volume scales as cubes (a³:b³).',
  },
  {
    id: 'upsc-4',
    type: 'mcq',
    topic: 'Compound Interest',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'],
    question:
      'Find the difference between Compound Interest and Simple Interest on ₹8,000 at 10% per annum for 2 years, compounded annually.',
    options: ['₹64', '₹80', '₹120', '₹160'],
    correctOptionIndex: 1,
    hint: 'CI exceeds SI in the second year only because you earn interest on the first year’s interest.',
    steps: [
      'Simple Interest for 2 years = (8000 × 10 × 2) / 100 = ₹1,600.',
      'Year 1 interest = 10% of 8,000 = ₹800.',
      'Year 2 CI = 10% of 8,000 + 10% of 800 = 800 + 80 = ₹880. Total CI = ₹1,680.',
      'Difference (CI - SI) = 1,680 - 1,600 = ₹80.',
    ],
    proTip:
      '2-Year CI–SI Shortcut: Difference = P × (R / 100)². Here 8000 × (10/100)² = 8000 × 0.01 = ₹80 directly!',
  },
  {
    id: 'upsc-5',
    type: 'mcq',
    topic: 'Boats & Streams',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'],
    question:
      'A boat takes 4 hours to travel 32 km downstream and 8 hours to return the same distance upstream. What is the speed of the stream?',
    options: ['1.5 km/h', '2 km/h', '4 km/h', '6 km/h'],
    correctOptionIndex: 1,
    hint: 'First compute downstream speed (u) and upstream speed (v), then find half their difference.',
    steps: [
      'Downstream speed (u) = Distance / Time = 32 / 4 = 8 km/h.',
      'Upstream speed (v) = Distance / Time = 32 / 8 = 4 km/h.',
      'Speed of the stream = (u - v) / 2 = (8 - 4) / 2 = 2 km/h.',
    ],
    proTip:
      'Golden Pair: Still-water speed = (u + v)/2 = 6 km/h, and Stream speed = (u - v)/2 = 2 km/h. Always verify: 6+2=8, 6-2=4.',
  },
  {
    id: 'upsc-6',
    type: 'mcq',
    topic: 'Syllogisms',
    difficulty: 'Medium',
    domains: ['reasoning', 'banking', 'ssc', 'railways', 'aptitude'],
    question:
      'Statements:\n• All laptops are devices.\n• Some devices are wireless.\nConclusions:\nI. Some laptops are wireless.\nII. All wireless are devices.\nWhich conclusion(s) logically follow?',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows',
    ],
    correctOptionIndex: 3,
    hint: 'Draw a Venn diagram where the "wireless" circle intersects "devices" completely outside "laptops".',
    steps: [
      'All laptops sit inside the "devices" circle.',
      '"Some devices are wireless" allows the wireless circle to overlap only with the non-laptop portion of devices, so "Some laptops are wireless" (I) is not guaranteed.',
      '"Some devices are wireless" only guarantees "Some wireless are devices", never "All wireless are devices" (II).',
      'Hence, neither Conclusion I nor Conclusion II follows.',
    ],
    proTip:
      'In IBPS Syllogisms, a conclusion is valid ONLY if it holds true in every possible Venn diagram—if you can draw one counter-example diagram, eliminate it.',
  },
  {
    id: 'upsc-7',
    type: 'mcq',
    topic: 'Seating Arrangement',
    difficulty: 'Medium',
    domains: ['reasoning', 'banking', 'railways', 'placement', 'google'],
    question:
      'Five friends A, B, C, D, and E sit in a straight row facing North. E sits in the exact middle. A sits to the left of E, and B sits immediately to the right of A. C sits at the extreme right end. Who sits immediately to the left of C?',
    options: ['A', 'B', 'D', 'E'],
    correctOptionIndex: 2,
    hint: 'Number positions 1 to 5 from left to right and lock E at position 3 and C at position 5 first.',
    steps: [
      'Set up 5 positions (1 to 5 left-to-right): _ _ _ _ _.',
      'E is in the exact middle → Position 3 = E.',
      'C is at the extreme right end → Position 5 = C.',
      'A is to the left of E and B is immediately right of A → A and B occupy positions 1 and 2 (A = 1, B = 2).',
      'The only remaining spot is Position 4 for D: A - B - E - D - C.',
      'Therefore, D sits immediately to the left of C.',
    ],
    proTip:
      'Always anchor fixed positions (middle and extreme ends) first before placing relative pairs like "immediate right".',
  },
  {
    id: 'tcs-1',
    type: 'mcq',
    topic: 'Mixtures & Alligation',
    difficulty: 'Medium',
    domains: ['quant', 'placement', 'aptitude', 'ssc'],
    question:
      'A 60-liter mixture of milk and water contains milk and water in the ratio 2 : 1. How many liters of water must be added to make the ratio 1 : 2?',
    options: ['30 liters', '40 liters', '60 liters', '80 liters'],
    correctOptionIndex: 2,
    hint: 'Notice that the quantity of milk does not change when only water is added.',
    steps: [
      'Total mixture = 60 L in ratio 2 : 1 (3 parts total, so 1 part = 20 L).',
      'Initial Milk = 2 × 20 = 40 L; Initial Water = 1 × 20 = 20 L.',
      'We want the new Milk : Water ratio to be 1 : 2 while Milk stays 40 L.',
      'If 1 part = 40 L, then 2 parts (Water) must be 80 L.',
      'Water to add = 80 - 20 = 60 liters.',
    ],
    proTip:
      'Constant Component Trick: Lock the quantity that isn’t being added/removed (Milk = 40 L), scale the new ratio to match it, and take the difference!',
  },
  {
    id: 'tcs-2',
    type: 'mcq',
    topic: 'Probability',
    difficulty: 'Easy',
    domains: ['quant', 'placement', 'aptitude', 'google'],
    question:
      'Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum equal to 9?',
    options: ['1/12', '1/9', '1/6', '5/36'],
    correctOptionIndex: 1,
    hint: 'Count all ordered pairs (d1, d2) where d1 + d2 = 9 out of 36 total outcomes.',
    steps: [
      'Total possible outcomes when rolling 2 dice = 6 × 6 = 36.',
      'Favorable pairs with sum 9: (3, 6), (4, 5), (5, 4), (6, 3) → 4 outcomes.',
      'Probability = 4 / 36 = 1/9.',
    ],
    proTip:
      'Dice Sum Symmetry: Outcomes for sums 2..12 form a pyramid (1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1). Sum 9 is 3 away from 12, so count = 13 - 9 = 4 outcomes!',
  },
  {
    id: 'tcs-3',
    type: 'mcq',
    topic: 'Permutations',
    difficulty: 'Easy',
    domains: ['quant', 'placement', 'aptitude', 'google'],
    question: 'In how many distinct ways can the letters of the word "LEADER" be arranged?',
    options: ['120', '360', '720', '180'],
    correctOptionIndex: 1,
    hint: 'Count the total letters and divide by the factorial of any repeated letter counts.',
    steps: [
      'The word "LEADER" has 6 letters: L, E, A, D, E, R.',
      'The letter E appears 2 times; all other letters appear once.',
      'Total distinct arrangements = 6! / 2! = 720 / 2 = 360.',
    ],
    proTip:
      'Always scan for repeated vowels first (like E in LEADER or A in BANANA) before picking n!—placement tests love putting n! as a trap option (720).',
  },
  {
    id: 'tcs-6',
    type: 'mcq',
    topic: 'Coding-Decoding',
    difficulty: 'Easy',
    domains: ['reasoning', 'placement', 'railways', 'aptitude', 'ssc'],
    question:
      'In a certain code language, MIND is written as NKQH. How is CODE written in that same code language?',
    options: ['DQGI', 'DPFH', 'DQGJ', 'EQHI'],
    correctOptionIndex: 0,
    hint: 'Compare alphabetical positions of M→N, I→K, N→Q, D→H.',
    steps: [
      'Check alphabetical shifts from MIND to NKQH:',
      'M (13) + 1 = N (14), I (9) + 2 = K (11), N (14) + 3 = Q (17), D (4) + 4 = H (8).',
      'Apply the same +1, +2, +3, +4 pattern to CODE:',
      'C (3) + 1 = D, O (15) + 2 = Q, D (4) + 3 = G, E (5) + 4 = I → DQGI.',
    ],
    proTip:
      'Verify just the 1st and last letters first (C+1=D, E+4=I) to narrow options down in under 5 seconds.',
  },
  {
    id: 'tcs-7',
    type: 'mcq',
    topic: 'Verbal Grammar',
    difficulty: 'Easy',
    domains: ['verbal', 'placement', 'banking', 'aptitude'],
    question: 'Select the grammatically correct sentence:',
    options: [
      'Neither the manager nor the employees was aware of the new policy.',
      'Neither the manager nor the employees were aware of the new policy.',
      'Neither the manager or the employees were aware of the new policy.',
      'Neither the manager nor the employees has been aware of the new policy.',
    ],
    correctOptionIndex: 1,
    hint: 'Check two rules: the correlative pair for "neither" and subject-verb agreement with the closer noun.',
    steps: [
      '"Neither" always pairs with "nor" (eliminating option 3 which uses "or").',
      'With "neither...nor", the verb agrees with the subject closer to it ("employees", which is plural).',
      'A plural subject takes the plural verb "were", making option 2 correct.',
    ],
    proTip:
      'Proximity Rule: In "Either/Or" and "Neither/Nor", look strictly at the noun right before the verb to choose singular vs plural.',
  },
  {
    id: 'tcs-8',
    type: 'mcq',
    topic: 'Time, Speed & Distance',
    difficulty: 'Easy',
    domains: ['quant', 'railways', 'placement', 'aptitude', 'ssc'],
    question:
      'A train 150 meters long passes a stationary pole in 15 seconds. How long will it take to cross a bridge 250 meters long at the same speed?',
    options: ['25 seconds', '35 seconds', '40 seconds', '45 seconds'],
    correctOptionIndex: 2,
    hint: 'When crossing a bridge, the train travels its own length PLUS the length of the bridge.',
    steps: [
      'Passing a pole covers only the train’s length: Speed = 150 m / 15 s = 10 m/s.',
      'To cross a 250 m bridge completely, total distance = 150 + 250 = 400 m.',
      'Time required = 400 / 10 = 40 seconds.',
    ],
    proTip:
      'Ratio Shortcut: 150 m takes 15 s (0.1 s per meter). Total distance = 400 m → 400 × 0.1 = 40 seconds!',
  },
  {
    id: 'apt-1',
    type: 'mcq',
    topic: 'Percentages',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways', 'placement'],
    question:
      'If the price of petrol increases by 25%, by what percentage must a family reduce its consumption so that total expenditure remains unchanged?',
    options: ['15%', '20%', '25%', '30%'],
    correctOptionIndex: 1,
    hint: 'Think in fractions: +25% means price goes from 4 parts to 5 parts.',
    steps: [
      'Suppose initial price = ₹100 and consumption = 100 units (Expenditure = ₹10,000).',
      'New price = ₹125. To keep expenditure ₹10,000, new consumption = 10,000 / 125 = 80 units.',
      'Reduction required = 100 - 80 = 20 units out of 100, i.e., 20%.',
    ],
    proTip:
      'Fraction Trick: +25% = +1/4. To neutralize, decrease by 1/(4+1) = 1/5 = 20% instantly!',
  },
  {
    id: 'apt-2',
    type: 'mcq',
    topic: 'Averages',
    difficulty: 'Medium',
    domains: ['quant', 'aptitude', 'banking', 'placement', 'ssc'],
    question:
      'The average age of 5 members of a family is 24 years. If the youngest member is 8 years old, what was the average age of the remaining 4 members at the time of the youngest member’s birth?',
    options: ['16 years', '18 years', '20 years', '22 years'],
    correctOptionIndex: 2,
    hint: 'Subtract 8 years from EVERY family member to rewind time to the youngest child’s birth.',
    steps: [
      'Present total age of all 5 members = 5 × 24 = 120 years.',
      'Present sum of the other 4 members = 120 - 8 = 112 years.',
      '8 years ago (at the youngest’s birth), each of those 4 members was 8 years younger: 112 - (4 × 8) = 112 - 32 = 80 years.',
      'Average of those 4 members then = 80 / 4 = 20 years.',
    ],
    proTip:
      'Rewind Shortcut: Total age of all 5 members 8 years ago = 120 - 5×8 = 80 (since the baby was 0). Divide 80 by 4 remaining members = 20!',
  },
  {
    id: 'apt-3',
    type: 'mcq',
    topic: 'Partnership & Ratios',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'banking', 'ssc'],
    question:
      'A starts a business with ₹40,000. After 4 months, B joins him with ₹60,000. At the end of the year, in what ratio should they share the profit?',
    options: ['2 : 3', '3 : 2', '1 : 1', '4 : 3'],
    correctOptionIndex: 2,
    hint: 'Profit share is proportional to (Investment × Duration in months).',
    steps: [
      'A stays for the full 12 months → A’s effective capital = 40,000 × 12 = 480,000.',
      'B joins after 4 months, so B stays for 12 - 4 = 8 months → B’s effective capital = 60,000 × 8 = 480,000.',
      'Profit ratio = 480,000 : 480,000 = 1 : 1.',
    ],
    proTip:
      'Cancel zeros and common factors before multiplying: (4 × 12) : (6 × 8) = 48 : 48 = 1 : 1.',
  },
  {
    id: 'apt-4',
    type: 'mcq',
    topic: 'Clocks',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'placement'],
    question:
      'What is the smaller angle between the hour hand and the minute hand of a clock at 3:30?',
    options: ['60°', '75°', '90°', '105°'],
    correctOptionIndex: 1,
    hint: 'Remember the hour hand moves 0.5° every minute, so at 3:30 it is halfway between 3 and 4.',
    steps: [
      'At 3:30, the minute hand points directly at 6 (6 × 30° = 180° from 12).',
      'The hour hand is halfway between 3 and 4: 3 × 30° + 30 × 0.5° = 90° + 15° = 105° from 12.',
      'Angle between them = |180° - 105°| = 75°.',
    ],
    proTip:
      'Universal Clock Formula: θ = |30H - 5.5M|. Plug H = 3, M = 30 → |90 - 165| = 75°.',
  },
  {
    id: 'apt-5',
    type: 'mcq',
    topic: 'Blood Relations',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'banking', 'placement'],
    question:
      'Pointing to a man in a photograph, a woman named Priya said, "His mother’s only daughter is my mother." How is Priya related to that man?',
    options: ['Sister', 'Daughter', 'Niece', 'Cousin'],
    correctOptionIndex: 2,
    hint: 'Resolve the inner phrase first: who is "his mother’s only daughter" relative to the man?',
    steps: [
      'The man’s mother’s only daughter must be the man’s sister (since the man is male).',
      'Priya states that this sister is Priya’s mother.',
      'Thus, the man is Priya’s mother’s brother (maternal uncle), making Priya the man’s niece.',
    ],
    proTip:
      'Always read "How is X related to Y?" carefully so you answer X’s role (Priya = Niece), not Y’s role (Uncle)!',
  },
  {
    id: 'apt-6',
    type: 'mcq',
    topic: 'Direction Sense',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'],
    question:
      'Rahul walks 10 km North, turns right and walks 6 km, then turns right again and walks 10 km. How far and in which direction is he from his starting point?',
    options: ['6 km East', '6 km West', '10 km East', '16 km South'],
    correctOptionIndex: 0,
    hint: 'Track North–South and East–West displacements independently.',
    steps: [
      'Start at origin (0, 0). Walk 10 km North → (0, +10).',
      'Turn right from North (faces East) and walk 6 km → (+6, +10).',
      'Turn right from East (faces South) and walk 10 km → (+6, 0).',
      'Net displacement from (0, 0) to (+6, 0) is 6 km East.',
    ],
    proTip:
      '10 km North and 10 km South cancel out completely, leaving only 6 km East!',
  },
  {
    id: 'apt-7',
    type: 'mcq',
    topic: 'Verbal Analogies',
    difficulty: 'Easy',
    domains: ['verbal', 'aptitude', 'railways', 'ssc'],
    question: 'OXYGEN : BURN :: CARBON DIOXIDE : ?',
    options: ['Freeze', 'Extinguish', 'Expand', 'Conduct'],
    correctOptionIndex: 1,
    hint: 'Identify the functional relationship of Oxygen with fire.',
    steps: [
      'Oxygen is the gas that supports and sustains burning (combustion).',
      'Carbon dioxide performs the opposite role in fire safety: it cuts off oxygen to extinguish fire.',
      'Hence, "Extinguish" completes the analogy.',
    ],
    proTip:
      'State the relationship as a crisp verb sentence ("X is used to ___ fire") before checking options.',
  },
  {
    id: 'apt-8',
    type: 'mcq',
    topic: 'Calendars',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'],
    question:
      'If January 1, 2024 was a Monday, what day of the week was January 1, 2025?',
    options: ['Tuesday', 'Wednesday', 'Thursday', 'Monday'],
    correctOptionIndex: 1,
    hint: 'Check whether 2024 is a leap year (including February 29, 2024).',
    steps: [
      '2024 is divisible by 4 (and not a century year), so 2024 is a leap year with 366 days.',
      '366 days = 52 full weeks + 2 odd days.',
      'Advance 2 days from Monday: Monday → Tuesday → Wednesday.',
    ],
    proTip:
      'Ordinary year adds +1 day to the same date next year; a year crossing Feb 29 adds +2 days.',
  },
  {
    id: 'quant-ex-1',
    type: 'mcq',
    topic: 'Pipes & Cisterns',
    difficulty: 'Medium',
    domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking'],
    question:
      'Pipe A fills a tank in 12 hours and Pipe B empties the full tank in 18 hours. If both pipes are opened together in an empty tank, in how many hours will the tank be full?',
    options: ['24 hours', '30 hours', '36 hours', '42 hours'],
    correctOptionIndex: 2,
    hint: 'Take LCM(12, 18) = 36 liters and subtract Pipe B’s emptying rate from Pipe A’s filling rate.',
    steps: [
      'Let tank capacity = LCM(12, 18) = 36 units.',
      'Pipe A fills +3 units/hour; Pipe B empties -2 units/hour.',
      'Net filling rate when both are open = 3 - 2 = +1 unit/hour.',
      'Total time to fill 36 units = 36 / 1 = 36 hours.',
    ],
    proTip:
      'Two-Pipe Net Time Formula: (A × B) / (B - A) = (12 × 18) / (18 - 12) = 216 / 6 = 36 hours.',
  },
  {
    id: 'quant-ex-2',
    type: 'mcq',
    topic: 'Simple Interest',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways'],
    question:
      'A sum of money doubles itself in 8 years at Simple Interest. In how many years will it become 4 times itself at the same rate?',
    options: ['16 years', '20 years', '24 years', '32 years'],
    correctOptionIndex: 2,
    hint: 'In Simple Interest, focus on how much INTEREST (not total amount) is earned.',
    steps: [
      'Doubling means Principal P grows to 2P, so Interest earned = P in 8 years.',
      'Becoming 4 times means P grows to 4P, requiring total Interest = 3P.',
      'Since SI grows linearly, earning 3P interest takes 3 × 8 = 24 years.',
    ],
    proTip:
      'SI Multiples Formula: (n₂ - 1) / (n₁ - 1) × T₁ = (4 - 1) / (2 - 1) × 8 = 3 × 8 = 24 years!',
  },
  {
    id: 'quant-ex-3',
    type: 'mcq',
    topic: 'Ages & Ratios',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'banking', 'placement'],
    question:
      'The present ages of Ananya and Kabir are in the ratio 4 : 5. After 6 years, the ratio of their ages will become 5 : 6. What is Ananya’s present age?',
    options: ['18 years', '24 years', '30 years', '32 years'],
    correctOptionIndex: 1,
    hint: 'Notice both ratio terms increase by exactly 1 unit after 6 years.',
    steps: [
      'Present ratio = 4 : 5; ratio after 6 years = 5 : 6.',
      'Each person’s ratio unit rises by 5 - 4 = 1 unit over 6 years.',
      'Thus 1 unit = 6 years → Ananya’s present age = 4 × 6 = 24 years.',
    ],
    proTip:
      'Unit-Gap Shortcut: Whenever both parts of a ratio jump by the same gap Δ over T years, 1 unit = T / Δ directly!',
  },
  {
    id: 'quant-ex-4',
    type: 'mcq',
    topic: 'Work & Wages',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'placement'],
    question:
      'A can do a job in 10 days and B in 15 days. Working together, they finish the job and earn ₹3,000 in total. What is A’s share of the wage?',
    options: ['₹1,200', '₹1,500', '₹1,800', '₹2,000'],
    correctOptionIndex: 2,
    hint: 'When working together for the same duration, wages split in the ratio of daily efficiencies (inverse of days).',
    steps: [
      'Total work = LCM(10, 15) = 30 units.',
      'A’s efficiency = 3 units/day; B’s efficiency = 2 units/day.',
      'Wage ratio A : B = 3 : 2 (total 5 parts).',
      'A’s share = (3 / 5) × ₹3,000 = ₹1,800.',
    ],
    proTip:
      'Never split wages directly by days! Split by work done (efficiency ratio: 15 : 10 = 3 : 2).',
  },
  {
    id: 'reas-ex-1',
    type: 'mcq',
    topic: 'Odd One Out',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'ssc', 'railways'],
    question: 'Identify the odd number out in the group: 16, 25, 36, 48, 64.',
    options: ['16', '25', '48', '64'],
    correctOptionIndex: 2,
    hint: 'Check which numbers are perfect squares.',
    steps: [
      '16 = 4², 25 = 5², 36 = 6², and 64 = 8² are all perfect squares.',
      '48 is not a perfect square, making it the odd one out.',
    ],
    proTip:
      'Check squares and cubes first in any 4–5 number odd-one-out question.',
  },
  {
    id: 'reas-ex-2',
    type: 'mcq',
    topic: 'Letter Series',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'placement'],
    question: 'Complete the alphabetical pair series: AZ, BY, CX, DW, ?',
    options: ['ET', 'EU', 'EV', 'FU'],
    correctOptionIndex: 2,
    hint: 'These are opposite-letter pairs (A↔Z, B↔Y, C↔X...).',
    steps: [
      'First letters move forward: A, B, C, D → next is E.',
      'Second letters move backward: Z, Y, X, W → next is V.',
      'Putting them together yields EV.',
    ],
    proTip:
      'In every opposite alphabet pair, positions add to 27: E(5) + V(22) = 27!',
  },
  {
    id: 'verb-ex-1',
    type: 'mcq',
    topic: 'Idioms & Phrases',
    difficulty: 'Easy',
    domains: ['verbal', 'aptitude', 'ssc', 'placement'],
    question: 'What does the idiom "to burn the midnight oil" mean?',
    options: [
      'To waste valuable resources',
      'To work or study late into the night',
      'To start an unexpected argument',
      'To take an unnecessary financial risk',
    ],
    correctOptionIndex: 1,
    hint: 'Think of someone reading by an oil lamp past midnight.',
    steps: [
      '"Burn the midnight oil" comes from staying awake late using oil lamps to read or work.',
      'It means working or studying industriously late into the night.',
    ],
    proTip:
      'Visualize the literal historical image (lamp oil burning at midnight) to recall idiom meanings instantly.',
  },
  {
    id: 'verb-ex-2',
    type: 'mcq',
    topic: 'Verbal Synonyms',
    difficulty: 'Medium',
    domains: ['verbal', 'aptitude', 'placement', 'banking'],
    question: 'Choose the word closest in meaning to "UBIQUITOUS":',
    options: ['Scarce', 'Omnipresent', 'Ambiguous', 'Temporary'],
    correctOptionIndex: 1,
    hint: 'Smartphones and cloud APIs are often described as ubiquitous in modern tech.',
    steps: [
      '"Ubiquitous" means seeming to be everywhere at the same time.',
      '"Omnipresent" shares this exact meaning (present everywhere).',
    ],
    proTip:
      'Root clue: "Omni" = all (omnipresent = present everywhere, omniscient = all-knowing).',
  },
  {
    id: 'quant-ex-5',
    type: 'mcq',
    topic: 'Data Interpretation',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'placement', 'aptitude', 'google'],
    question:
      'A company’s revenue grew from ₹200 crore in 2023 to ₹260 crore in 2024, while expenses rose from ₹150 crore to ₹180 crore. What was the percentage growth in profit (Revenue − Expenses) from 2023 to 2024?',
    options: ['30%', '45%', '60%', '75%'],
    correctOptionIndex: 2,
    hint: 'Calculate profit separately for 2023 and 2024 before computing percentage change.',
    steps: [
      'Profit in 2023 = 200 - 150 = ₹50 crore.',
      'Profit in 2024 = 260 - 180 = ₹80 crore.',
      'Profit increase = 80 - 50 = ₹30 crore.',
      'Percentage growth = (30 / 50) × 100 = 60%.',
    ],
    proTip:
      'Never subtract revenue % growth and expense % growth directly—always compute absolute profits first!',
  },
  {
    id: 'quant-ex-6',
    type: 'mcq',
    topic: 'HCF & LCM',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways'],
    question:
      'The HCF and LCM of two numbers are 12 and 144 respectively. If one of the numbers is 36, find the other number.',
    options: ['24', '36', '48', '72'],
    correctOptionIndex: 2,
    hint: 'Use the fundamental property: First Number × Second Number = HCF × LCM.',
    steps: [
      'Product of two numbers = HCF × LCM.',
      '36 × Second Number = 12 × 144.',
      'Second Number = (12 × 144) / 36 = 144 / 3 = 48.',
    ],
    proTip:
      'Simplify before multiplying: 12/36 = 1/3, so simply divide 144 by 3 = 48!',
  },

  // =========================================================
  // 4. CODING, DSA, SQL, OS & PRODUCT-BASED OA QUESTIONS
  // =========================================================
  {
    id: 'tcs-4',
    type: 'code',
    topic: 'C++ Pointers',
    difficulty: 'Medium',
    domains: ['coding', 'placement'],
    question: 'What is the output of the following C++ program?',
    codeSnippet: {
      language: 'cpp',
      code: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 10;
    int *p = &a;
    *p = *p + b;
    b = *p - a;
    cout << a << " " << b;
    return 0;
}`,
    },
    options: ['15 10', '15 0', '5 10', '15 5'],
    correctOptionIndex: 1,
    hint: 'Pointer p stores the memory address of variable a, so *p and a are aliases to the exact same value.',
    steps: [
      'Initially a = 5 and b = 10.',
      'int *p = &a; makes p point to a, so *p refers to a.',
      '*p = *p + b; updates a to 5 + 10 = 15.',
      'b = *p - a; evaluates 15 - 15 because both *p and a equal 15! Thus b becomes 0.',
      'cout prints "15 0".',
    ],
    proTip:
      'Whenever a pointer points to variable X, mentally replace *p with X everywhere after that line so you never miss aliasing updates.',
  },
  {
    id: 'tcs-5',
    type: 'code',
    topic: 'Python Semantics',
    difficulty: 'Medium',
    domains: ['coding', 'placement'],
    question: 'What will the following Python snippet print on the two print lines?',
    codeSnippet: {
      language: 'python',
      code: `def transform(arr, target=[]):
    target.append(len(arr))
    return target

print(transform([10, 20]))
print(transform([30]))`,
    },
    options: ['[2] and [1]', '[2] and [2, 1]', '[20] and [30]', 'TypeError at runtime'],
    correctOptionIndex: 1,
    hint: 'In Python, default mutable arguments like [] are evaluated once when def executes, not on each function call.',
    steps: [
      'Default argument target=[] is created once when transform is defined.',
      'First call transform([10, 20]): len(arr) is 2, appended to target → prints [2].',
      'Second call transform([30]): len(arr) is 1, appended to the SAME persistent target list → prints [2, 1].',
    ],
    proTip:
      'Python Gotcha: Never use mutable defaults like [] or {} in production—always use target=None and initialize inside the function.',
  },
  {
    id: 'oa-1',
    type: 'code',
    topic: 'Sliding Window',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question: 'What integer value is printed by the following sliding window function?',
    codeSnippet: {
      language: 'python',
      code: `def max_window_sum(nums, k):
    curr = sum(nums[:k])
    best = curr
    for i in range(k, len(nums)):
        curr += nums[i] - nums[i - k]
        best = max(best, curr)
    return best

print(max_window_sum([2, -1, 5, 1, 3, -2], 3))`,
      testCase: 'Input: nums = [2, -1, 5, 1, 3, -2], k = 3',
    },
    options: ['6', '8', '9', '10'],
    correctOptionIndex: 2,
    hint: 'Slide a window of length 3 across the array and compute each contiguous 3-element sum.',
    steps: [
      'Initial window [2, -1, 5]: curr = 6, best = 6.',
      'i = 3: curr = 6 + 1 - 2 = 5 (window [-1, 5, 1]), best = 6.',
      'i = 4: curr = 5 + 3 - (-1) = 9 (window [5, 1, 3]), best = 9.',
      'i = 5: curr = 9 + (-2) - 5 = 2 (window [1, 3, -2]), best = 9.',
      'Returns 9.',
    ],
    proTip:
      'You don’t need to trace curr updates manually—simply scan every window of size 3 in the array and take the maximum sum: [5, 1, 3] = 9.',
  },
  {
    id: 'oa-2',
    type: 'mcq',
    topic: 'Graph Algorithms',
    difficulty: 'Hard',
    domains: ['coding', 'google', 'placement', 'gate'],
    question:
      'What is the worst-case time complexity of Dijkstra’s Shortest Path Algorithm on a connected graph with V vertices and E edges using an adjacency list and a binary min-heap?',
    options: ['O(V²)', 'O((V + E) log V)', 'O(V · E)', 'O(V + E)'],
    correctOptionIndex: 1,
    hint: 'Count heap operations across all vertices and edge relaxations.',
    steps: [
      'Each of the V vertices is popped from the binary min-heap at most once in O(log V) time → O(V log V).',
      'Across all adjacency lists, E edges are examined and may trigger a heap insertion/decrease-key costing O(log V) → O(E log V).',
      'Combining both gives O((V + E) log V), often simplified to O(E log V) for connected graphs.',
    ],
    proTip:
      'Contrast Graph Complexities: BFS/DFS = O(V + E); Binary-Heap Dijkstra = O((V + E) log V); Bellman-Ford = O(V · E).',
  },
  {
    id: 'oa-3',
    type: 'code',
    topic: 'Dynamic Programming',
    difficulty: 'Hard',
    domains: ['coding', 'google', 'placement'],
    question: 'What does the following Coin Change DP script log to the console?',
    codeSnippet: {
      language: 'javascript',
      code: `function solve(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const c of coins) {
      if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i - c] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
console.log(solve([1, 3, 4], 6));`,
      testCase: 'Input: coins = [1, 3, 4], amount = 6',
    },
    options: ['2', '3', '4', '-1'],
    correctOptionIndex: 0,
    hint: 'Beware of the greedy trap (4 + 1 + 1 = 3 coins); DP evaluates ALL valid combinations.',
    steps: [
      'dp[0] = 0, dp[1] = 1 (1), dp[2] = 2 (1+1), dp[3] = 1 (3), dp[4] = 1 (4).',
      'dp[5] = min(dp[4]+1, dp[2]+1, dp[1]+1) = 2 (4 + 1).',
      'dp[6] = min(dp[5]+1, dp[3]+1, dp[2]+1) = min(3, 2, 3) = 2 (using 3 + 3).',
      'Hence it logs 2.',
    ],
    proTip:
      'Classic DP insight: Greedy coin selection fails on non-canonical denominations like [1, 3, 4] for target 6 (3+3 beats 4+1+1).',
  },
  {
    id: 'oa-4',
    type: 'code',
    topic: 'Bit Manipulation',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question: 'What output does this Java program produce?',
    codeSnippet: {
      language: 'java',
      code: `public class Main {
    public static void main(String[] args) {
        int[] nums = {4, 1, 2, 1, 2};
        int res = 0;
        for (int n : nums) {
            res ^= n;
        }
        System.out.println(res);
    }
}`,
    },
    options: ['1', '2', '4', '10'],
    correctOptionIndex: 2,
    hint: 'Recall the XOR properties: x ^ x = 0 and x ^ 0 = x, plus XOR is commutative and associative.',
    steps: [
      'XOR cancels out identical pairs because a ^ a = 0.',
      'Rearranging: 0 ^ (1 ^ 1) ^ (2 ^ 2) ^ 4 = 0 ^ 0 ^ 0 ^ 4.',
      'Therefore res equals 4.',
    ],
    proTip:
      'Whenever an array has every element appearing twice except one unique value, XOR solves it in O(n) time and O(1) space!',
  },
  {
    id: 'oa-5',
    type: 'mcq',
    topic: 'Operating Systems',
    difficulty: 'Medium',
    domains: ['coding', 'placement', 'gate'],
    question:
      'Which of the following is NOT one of the four Coffman conditions required simultaneously for a deadlock to occur?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Circular Wait',
      'Preemptive Scheduling',
    ],
    correctOptionIndex: 3,
    hint: 'Think about whether deadlocks require preemption or the ABSENCE of preemption.',
    steps: [
      'The 4 Coffman deadlock conditions are: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait.',
      '"Preemptive Scheduling" actually opposes the "No Preemption" requirement and is not a Coffman condition.',
    ],
    proTip:
      'Remember "No Preemption" (resources cannot be forcibly taken away)—if preemption is allowed, circular deadlocks can be broken.',
  },
  {
    id: 'oa-6',
    type: 'mcq',
    topic: 'System Design',
    difficulty: 'Hard',
    domains: ['coding', 'google', 'placement'],
    question:
      'In Consistent Hashing with K total keys distributed across N server nodes, approximately how many keys must be remapped on average when one new server node is added?',
    options: ['All K keys', 'K / 2 keys', 'K / N keys', 'log₂(K) keys'],
    correctOptionIndex: 2,
    hint: 'Compare consistent hashing against naive hash(key) % N.',
    steps: [
      'With standard modulo hashing (hash(key) % N), changing N to N+1 shifts nearly all K keys.',
      'In Consistent Hashing, nodes sit on a hash ring, so inserting 1 node only takes over keys from its clockwise neighbor’s arc.',
      'On average, that arc owns K / (N + 1) ≈ K / N keys, minimizing cache misses during scaling.',
    ],
    proTip:
      'Key System Design Metric: Consistent hashing bounds key movement to O(K/N) and uses virtual nodes (vnodes) to keep ring shards balanced.',
  },
  {
    id: 'oa-7',
    type: 'code',
    topic: 'Binary Trees',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement', 'gate'],
    question:
      'For a completely balanced (perfect) binary tree containing exactly 15 nodes, what value does mystery(root) return?',
    codeSnippet: {
      language: 'python',
      code: `class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def mystery(root):
    if not root:
        return 0
    return 1 + max(mystery(root.left), mystery(root.right))`,
      testCase: 'Input: Perfect binary tree with 15 nodes',
    },
    options: ['3', '4', '5', '15'],
    correctOptionIndex: 1,
    hint: 'Notice that each non-null node adds 1 plus the max value of its left and right subtrees.',
    steps: [
      'mystery(root) calculates the maximum depth (number of nodes along the longest root-to-leaf path).',
      'A perfect binary tree of height h (counted in nodes) has 2^h - 1 nodes.',
      'Solve 2^h - 1 = 15 → 2^h = 16 → h = 4.',
    ],
    proTip:
      'Power-of-Two Shortcut: 15 + 1 = 16 = 2⁴ → 4 levels! Similarly 7 nodes → 3 levels, 31 nodes → 5 levels.',
  },
  {
    id: 'code-1',
    type: 'code',
    topic: 'JavaScript Event Loop',
    difficulty: 'Medium',
    domains: ['coding', 'web', 'placement'],
    question: 'What is the exact console output order of this JavaScript snippet?',
    codeSnippet: {
      language: 'javascript',
      code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
    },
    options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '1, 3, 4, 2'],
    correctOptionIndex: 2,
    hint: 'Microtasks (Promises) always drain before the next Macrotask (setTimeout) runs.',
    steps: [
      'Synchronous code executes first on the call stack: logs "1", schedules setTimeout in the Macrotask queue, queues Promise.then in the Microtask queue, then logs "4".',
      'Once the call stack empties, the Event Loop flushes all Microtasks first → logs "3".',
      'Finally, the Event Loop picks the next Macrotask → logs "2".',
      'Exact order: 1, 4, 3, 2.',
    ],
    proTip:
      'Priority Rule: Call Stack (Sync) → Microtask Queue (Promises, queueMicrotask) → Macrotask Queue (setTimeout, setInterval).',
  },
  {
    id: 'code-2',
    type: 'code',
    topic: 'SQL Query Lifecycle',
    difficulty: 'Medium',
    domains: ['coding', 'sql', 'placement'],
    question:
      'In which logical order does an SQL engine evaluate the clauses in the following query?',
    codeSnippet: {
      language: 'sql',
      code: `SELECT department, COUNT(*) AS emp_count
FROM employees
WHERE salary > 50000
GROUP BY department
HAVING COUNT(*) >= 3
ORDER BY emp_count DESC;`,
    },
    options: [
      'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
      'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
      'FROM → GROUP BY → WHERE → HAVING → SELECT → ORDER BY',
      'WHERE → FROM → HAVING → GROUP BY → SELECT → ORDER BY',
    ],
    correctOptionIndex: 1,
    hint: 'Notice why you can use the alias emp_count inside ORDER BY, whereas you cannot use it inside WHERE.',
    steps: [
      '1. FROM loads the employees table.',
      '2. WHERE filters individual rows (salary > 50000) before grouping.',
      '3. GROUP BY aggregates remaining rows by department.',
      '4. HAVING filters those aggregated groups (COUNT(*) >= 3).',
      '5. SELECT projects columns and defines aliases like emp_count.',
      '6. ORDER BY sorts the final output using emp_count.',
    ],
    proTip:
      'Mnemonic: "For Work, Good Habits Show Outcomes" → FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.',
  },
  {
    id: 'code-3',
    type: 'code',
    topic: 'Python References',
    difficulty: 'Easy',
    domains: ['coding', 'placement'],
    question: 'What will be printed when this Python code executes?',
    codeSnippet: {
      language: 'python',
      code: `a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
c[0] = 99
print(a, c)`,
    },
    options: [
      '[1, 2, 3] [99, 2, 3]',
      '[1, 2, 3, 4] [99, 2, 3]',
      '[99, 2, 3, 4] [99, 2, 3]',
      '[1, 2, 3, 4] [99, 2, 3, 4]',
    ],
    correctOptionIndex: 1,
    hint: 'Distinguish between variable assignment (b = a) and slice copying (c = a[:]).',
    steps: [
      'a creates a list [1, 2, 3].',
      'b = a binds b to the EXACT same list object as a.',
      'c = a[:] creates a new shallow copy [1, 2, 3] in memory.',
      'b.append(4) mutates the shared list → both a and b become [1, 2, 3, 4].',
      'c[0] = 99 modifies only c → c becomes [99, 2, 3].',
      'Prints: [1, 2, 3, 4] [99, 2, 3].',
    ],
    proTip:
      'In Python, "=" assigns a reference, whereas slicing "[:]" or ".copy()" creates an independent top-level list.',
  },
  {
    id: 'code-4',
    type: 'code',
    topic: 'Java String Pool',
    difficulty: 'Medium',
    domains: ['coding', 'java', 'placement'],
    question: 'What does this Java snippet output?',
    codeSnippet: {
      language: 'java',
      code: `String s1 = "MindBench";
String s2 = "Mind" + "Bench";
String s3 = new String("MindBench");
System.out.println((s1 == s2) + " " + (s1 == s3));`,
    },
    options: ['true true', 'true false', 'false true', 'false false'],
    correctOptionIndex: 1,
    hint: 'In Java, == compares object references (memory addresses), while constant concatenation happens at compile time.',
    steps: [
      's1 is stored in the String Constant Pool.',
      '"Mind" + "Bench" consists of two compile-time literals, so the compiler folds it into "MindBench" pointing to the same String Pool entry → s1 == s2 is true.',
      'new String("MindBench") explicitly allocates a brand-new String object on the heap → s1 == s3 is false.',
      'Output is "true false".',
    ],
    proTip:
      'Always use .equals() for String value comparison in Java; == only checks whether two references point to the exact same object.',
  },
  {
    id: 'code-5',
    type: 'mcq',
    topic: 'Stacks & Expressions',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'placement', 'gate'],
    question:
      'Evaluate the following postfix (Reverse Polish) expression: 6 2 3 + - 3 8 2 / + *',
    options: ['5', '7', '9', '11'],
    correctOptionIndex: 1,
    hint: 'Scan left to right, pushing operands onto a stack and popping the top two whenever you hit an operator.',
    steps: [
      'Push 6, 2, 3 → Stack: [6, 2, 3].',
      'Hit +: pop 3 and 2, push 2 + 3 = 5 → Stack: [6, 5].',
      'Hit -: pop 5 and 6, push 6 - 5 = 1 → Stack: [1].',
      'Push 3, 8, 2 → Stack: [1, 3, 8, 2].',
      'Hit /: pop 2 and 8, push 8 / 2 = 4 → Stack: [1, 3, 4].',
      'Hit +: pop 4 and 3, push 3 + 4 = 7 → Stack: [1, 7].',
      'Hit *: pop 7 and 1, push 1 * 7 = 7 → Final result: 7.',
    ],
    proTip:
      'Watch subtraction/division order! When popping B then A from the stack for "-", always compute A - B (second-popped minus top-of-stack).',
  },
  {
    id: 'code-6',
    type: 'code',
    topic: 'SQL Window Functions',
    difficulty: 'Medium',
    domains: ['coding', 'sql', 'placement'],
    question:
      'Given exam scores [100, 90, 90, 80] ordered descending, what values do RANK() and DENSE_RANK() produce?',
    codeSnippet: {
      language: 'sql',
      code: `SELECT score,
       RANK() OVER (ORDER BY score DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY score DESC) AS dense_rnk
FROM results;`,
      testCase: 'Scores: [100, 90, 90, 80]',
    },
    options: [
      'RANK: 1, 2, 2, 3 | DENSE_RANK: 1, 2, 2, 4',
      'RANK: 1, 2, 2, 4 | DENSE_RANK: 1, 2, 2, 3',
      'RANK: 1, 2, 3, 4 | DENSE_RANK: 1, 2, 2, 3',
      'RANK: 1, 2, 2, 4 | DENSE_RANK: 1, 2, 3, 4',
    ],
    correctOptionIndex: 1,
    hint: 'One function leaves gaps after ties (like Olympic medals), while the other is "dense" with no gaps.',
    steps: [
      'Row 1 (100): both RANK and DENSE_RANK assign 1.',
      'Rows 2 & 3 (90, 90): tied, so both receive rank 2.',
      'Row 4 (80): RANK() skips rank 3 (because 3 rows preceded or tied above) and assigns 4; DENSE_RANK() does not skip numbers and assigns 3.',
    ],
    proTip:
      'Interview Staple: For "Find the Nth highest salary", use DENSE_RANK() so tied salaries don’t cause missing rank numbers!',
  },
  {
    id: 'code-7',
    type: 'mcq',
    topic: 'React & Web Dev',
    difficulty: 'Medium',
    domains: ['coding', 'web', 'placement'],
    question:
      'In React, if a component calls a state setter inside useEffect(() => { setCount(c => c + 1); }) without providing a dependency array, what happens?',
    options: [
      'It runs only once on initial mount',
      'It runs only when props change',
      'It triggers an infinite re-render loop',
      'React automatically ignores state updates inside useEffect',
    ],
    correctOptionIndex: 2,
    hint: 'Ask yourself: when does useEffect execute if the second argument (dependency array) is omitted?',
    steps: [
      'Omitting the dependency array tells React to run the effect after EVERY completed render.',
      'Inside the effect, calling setCount schedules a state update and triggers a new render.',
      'That new render runs the effect again, which calls setCount again—creating an infinite re-render loop.',
    ],
    proTip:
      'Three useEffect Modes: No array = every render; [] = mount only; [a, b] = mount + whenever a or b changes.',
  },
  {
    id: 'code-8',
    type: 'code',
    topic: 'Binary Search',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question: 'What index does this binary search variant print?',
    codeSnippet: {
      language: 'python',
      code: `def lower_bound(arr, target):
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

print(lower_bound([2, 4, 4, 4, 7, 9], 4))`,
      testCase: 'Input: arr = [2, 4, 4, 4, 7, 9], target = 4',
    },
    options: ['0', '1', '2', '3'],
    correctOptionIndex: 1,
    hint: 'Trace lo and hi when arr[mid] == 4: notice hi moves left to mid instead of returning immediately.',
    steps: [
      'Start: lo = 0, hi = 6 (length of arr).',
      'Iteration 1: mid = (0 + 6) // 2 = 3. arr[3] = 4 (not < 4) → hi = 3.',
      'Iteration 2: mid = (0 + 3) // 2 = 1. arr[1] = 4 (not < 4) → hi = 1.',
      'Iteration 3: mid = (0 + 1) // 2 = 0. arr[0] = 2 (< 4) → lo = 1.',
      'Now lo == hi == 1, loop terminates and returns 1 (the first occurrence of 4).',
    ],
    proTip:
      'Pattern Recognition: "if arr[mid] < target: lo = mid + 1 else: hi = mid" is the textbook lower_bound template (first index >= target).',
  },
  {
    id: 'code-ex-1',
    type: 'code',
    topic: 'Python Dictionaries',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'placement'],
    question: 'What does this Python frequency counter print?',
    codeSnippet: {
      language: 'python',
      code: `nums = [1, 2, 2, 3, 4, 4, 4]
freq = {}
for x in nums:
    freq[x] = freq.get(x, 0) + 1
print(len(freq), freq[4])`,
    },
    options: ['7 3', '4 3', '4 4', '3 3'],
    correctOptionIndex: 1,
    hint: 'len(freq) counts unique dictionary keys, not total elements in nums.',
    steps: [
      'nums has 4 distinct numbers: 1, 2, 3, and 4 → len(freq) = 4.',
      'The value 4 appears 3 times → freq[4] = 3.',
      'Output is "4 3".',
    ],
    proTip:
      'dict.get(key, 0) avoids KeyError cleanly and achieves O(N) frequency counting.',
  },
  {
    id: 'code-ex-2',
    type: 'code',
    topic: 'JavaScript Closures',
    difficulty: 'Easy',
    domains: ['coding', 'web', 'placement'],
    question: 'What values are logged to the console by this closure example?',
    codeSnippet: {
      language: 'javascript',
      code: `function makeCounter(start) {
  let count = start;
  return () => ++count;
}
const next = makeCounter(10);
console.log(next(), next());`,
    },
    options: ['10 11', '11 11', '11 12', '10 10'],
    correctOptionIndex: 2,
    hint: 'Notice prefix increment (++count) returns the value AFTER incrementing.',
    steps: [
      'makeCounter(10) creates a lexical scope with count = 10.',
      'First next() increments count from 10 to 11 and returns 11.',
      'Second next() increments the same closed-over count from 11 to 12 and returns 12.',
    ],
    proTip:
      'Prefix ++x increments first then returns; postfix x++ returns first then increments.',
  },
  {
    id: 'code-ex-3',
    type: 'mcq',
    topic: 'Hashing & Two Sum',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'placement'],
    question:
      'What is the optimal average time and auxiliary space complexity to check whether any two elements in an unsorted array of size N sum to a target value using a hash set?',
    options: [
      'O(N²) time, O(1) space',
      'O(N log N) time, O(1) space',
      'O(N) time, O(N) space',
      'O(1) time, O(N) space',
    ],
    correctOptionIndex: 2,
    hint: 'In one scan, check if (target - num) already exists in the hash set in O(1) average time.',
    steps: [
      'Iterate over the N elements once.',
      'For each element x, look up (target - x) in the hash set in O(1) average time, then insert x.',
      'Total time across N elements is O(N) and storing up to N elements requires O(N) auxiliary space.',
    ],
    proTip:
      'Space-Time Tradeoff: Sorting takes O(N log N) time & O(1) space; HashSet trades O(N) space for O(N) linear time.',
  },
  {
    id: 'code-ex-4',
    type: 'mcq',
    topic: 'SQL Joins',
    difficulty: 'Medium',
    domains: ['coding', 'sql', 'placement'],
    question:
      'If Table Users has 5 distinct users, where 2 users placed 3 orders in total (User A placed 2, User B placed 1) and the other 3 users placed 0 orders, how many rows does SELECT * FROM Users LEFT JOIN Orders ON Users.id = Orders.user_id return?',
    options: ['3 rows', '5 rows', '6 rows', '8 rows'],
    correctOptionIndex: 2,
    hint: 'LEFT JOIN keeps every matching row PLUS one NULL-padded row for each unmatched user on the left.',
    steps: [
      'User A matches 2 orders → 2 rows.',
      'User B matches 1 order → 1 row.',
      'The 3 remaining users have no orders, so LEFT JOIN retains each once with NULL order fields → 3 rows.',
      'Total rows returned = 2 + 1 + 3 = 6 rows.',
    ],
    proTip:
      'Remember: A LEFT JOIN can return MORE rows than the left table when one-to-many matches exist (like User A with 2 orders)!',
  },
  {
    id: 'code-ex-5',
    type: 'mcq',
    topic: 'Linked Lists',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question:
      'Which algorithm detects a cycle in a singly linked list using O(N) time and O(1) extra space?',
    options: [
      'Breadth-First Search with visited set',
      'Floyd’s Tortoise and Hare (two pointers)',
      'Binary Search on node values',
      'Depth-First Search with recursion stack',
    ],
    correctOptionIndex: 1,
    hint: 'One pointer advances 1 node per step while the second advances 2 nodes per step.',
    steps: [
      'Floyd’s cycle-finding algorithm maintains a slow pointer (+1 step) and a fast pointer (+2 steps).',
      'If a cycle exists, the fast pointer laps the slow pointer inside the loop in O(N) steps.',
      'Only two pointer variables are allocated, achieving O(1) auxiliary space.',
    ],
    proTip:
      'Follow-up Interview Fact: Once slow and fast collide, resetting slow to head and stepping both by 1 finds the exact cycle entry node!',
  },
  {
    id: 'code-ex-6',
    type: 'mcq',
    topic: 'Virtual Memory (OS)',
    difficulty: 'Medium',
    domains: ['coding', 'placement', 'gate'],
    question: 'What causes "Thrashing" in a virtual memory operating system?',
    options: [
      'Too many CPU registers allocated to one thread',
      'Excessive paging activity reducing CPU utilization drastically',
      'Deadlock between two disk I/O queues',
      'L1 cache lines exceeding main memory size',
    ],
    correctOptionIndex: 1,
    hint: 'It happens when active processes collectively demand more RAM frames than physical memory provides.',
    steps: [
      'When working sets exceed physical frames, processes continuously trigger page faults.',
      'The OS spends more time swapping pages between RAM and disk than executing useful instructions—known as thrashing.',
    ],
    proTip:
      'Working-Set Model or lowering degree of multiprogramming prevents thrashing.',
  },
  {
    id: 'code-ex-7',
    type: 'mcq',
    topic: 'HTTP & APIs',
    difficulty: 'Easy',
    domains: ['coding', 'web', 'placement'],
    question:
      'Which HTTP status code specifically indicates that a client has exceeded an API rate limit?',
    options: [
      '401 Unauthorized',
      '403 Forbidden',
      '429 Too Many Requests',
      '503 Service Unavailable',
    ],
    correctOptionIndex: 2,
    hint: 'It is a 4xx client error code paired with a Retry-After header.',
    steps: [
      '429 Too Many Requests signals rate-limiting / quota exhaustion by the client.',
      '401 means missing/invalid authentication; 403 means authenticated but lacking permission; 503 means temporary server overload.',
    ],
    proTip:
      'Rate-limiting interview checklist: Return 429 + Retry-After header + Token Bucket or Sliding Window counter.',
  },
  {
    id: 'code-ex-8',
    type: 'mcq',
    topic: 'Heaps & Priority Queues',
    difficulty: 'Hard',
    domains: ['coding', 'google', 'placement', 'gate'],
    question:
      'What is the tight worst-case time complexity of building a binary heap from an unsorted array of N elements using bottom-up heapify?',
    options: ['O(log N)', 'O(N)', 'O(N log N)', 'O(N²)'],
    correctOptionIndex: 1,
    hint: 'Half the nodes are leaves (height 0) and do zero sift-down work.',
    steps: [
      'Bottom-up buildHeap runs siftDown from index ⌊N/2⌋ - 1 down to 0.',
      'At least N/2 nodes are leaves requiring 0 swaps, N/4 nodes move at most 1 level, N/8 move at most 2 levels, and so on.',
      'Summing the geometric series Σ (h / 2^(h+1)) converges to a constant ≤ 2, yielding O(N) total time!',
    ],
    proTip:
      'Interview Trap: Inserting N items one-by-one into an empty heap takes O(N log N), whereas bottom-up heapify takes O(N)!',
  },
  {
    id: 'code-ex-9',
    type: 'code',
    topic: 'Java Polymorphism',
    difficulty: 'Easy',
    domains: ['coding', 'java', 'placement'],
    question: 'What does the following Java program print?',
    codeSnippet: {
      language: 'java',
      code: `class Animal {
    void sound() { System.out.print("Base "); }
}
class Dog extends Animal {
    void sound() { System.out.print("Bark"); }
}
public class Test {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
    },
    options: ['Base ', 'Bark', 'Base Bark', 'Compilation Error'],
    correctOptionIndex: 1,
    hint: 'Instance methods in Java use runtime polymorphism based on the actual object type (new Dog()).',
    steps: [
      'Reference type is Animal, while the actual runtime object created on the heap is Dog.',
      'Because sound() is an overridden non-static instance method, Java uses dynamic method dispatch and invokes Dog.sound().',
      'Output is "Bark".',
    ],
    proTip:
      'Contrast: Instance methods resolve by runtime object (Dog); static methods and fields resolve by compile-time reference type (Animal).',
  },
  {
    id: 'code-ex-10',
    type: 'mcq',
    topic: 'Computer Networks',
    difficulty: 'Easy',
    domains: ['coding', 'placement', 'gate'],
    question:
      'Which protocol operates at the Transport Layer to guarantee reliable, ordered, connection-oriented byte-stream delivery?',
    options: ['UDP', 'HTTP', 'TCP', 'ARP'],
    correctOptionIndex: 2,
    hint: 'It uses a 3-way handshake (SYN, SYN-ACK, ACK) and sequence numbers.',
    steps: [
      'TCP (Transmission Control Protocol) provides reliable, ordered delivery with acknowledgments, retransmissions, and flow/congestion control.',
      'UDP is connectionless and unreliable; HTTP sits at the Application Layer; ARP resolves IP to MAC addresses.',
    ],
    proTip:
      'TCP = Reliability & Order (Web, DB, SSH); UDP = Low Latency (Video calls, Gaming, DNS lookups).',
  },
  // =========================================================
  // 5. ADDITIONAL VERIFIED GK, BANKING, RAILWAYS, VERBAL & CS
  // =========================================================
  {
    id: 'gk-ex-11',
    type: 'mcq',
    topic: 'Indian Polity',
    difficulty: 'Easy',
    domains: ['govt-gk', 'upsc', 'ssc', 'railways'],
    question:
      'Which Article of the Indian Constitution abolishes "Untouchability" and forbids its practice in any form?',
    options: ['Article 14', 'Article 17', 'Article 19', 'Article 21'],
    correctOptionIndex: 1,
    hint: 'It falls under the Right to Equality (Articles 14–18).',
    steps: [
      'Article 17 of Part III (Fundamental Rights) declares that "Untouchability" is abolished and its practice in any form is forbidden.',
      'Article 14 covers Equality before Law, Article 19 covers Six Freedoms, and Article 21 covers Protection of Life and Personal Liberty.',
    ],
    proTip: 'Remember: Article 17 = Untouchability Abolition; Article 18 = Abolition of Titles.',
  },
  {
    id: 'gk-ex-12',
    type: 'mcq',
    topic: 'Indian Polity',
    difficulty: 'Easy',
    domains: ['govt-gk', 'upsc', 'ssc', 'railways'],
    question: 'Who acts as the ex-officio Chairman of the Rajya Sabha (Council of States) in India?',
    options: [
      'Speaker of the Lok Sabha',
      'Prime Minister of India',
      'Vice President of India',
      'Chief Justice of India',
    ],
    correctOptionIndex: 2,
    hint: 'This constitutional authority is specified under Article 64.',
    steps: [
      'Under Article 64 of the Constitution, the Vice President of India is the ex-officio Chairman of the Rajya Sabha.',
      'The Speaker presides over the Lok Sabha, not the Rajya Sabha.',
    ],
    proTip: 'Article 63 creates the Vice President; Article 64 makes them Rajya Sabha Chairman.',
  },
  {
    id: 'gk-ex-13',
    type: 'mcq',
    topic: 'Indian Polity',
    difficulty: 'Medium',
    domains: ['govt-gk', 'upsc', 'banking', 'ssc'],
    question:
      'Which Schedule of the Indian Constitution contains provisions relating to disqualification on grounds of defection (Anti-Defection Law)?',
    options: ['Eighth Schedule', 'Ninth Schedule', 'Tenth Schedule', 'Eleventh Schedule'],
    correctOptionIndex: 2,
    hint: 'It was added by the 52nd Constitutional Amendment Act of 1985.',
    steps: [
      'The Tenth Schedule, inserted by the 52nd Amendment (1985), lays down rules for disqualifying MPs and MLAs on grounds of political defection.',
      'Eighth = Official Languages; Ninth = Protected Land Reforms/Laws; Eleventh = Panchayati Raj.',
    ],
    proTip: 'Memory hook: "10th = Turncoat/Defection" (52nd Amendment, 1985).',
  },
  {
    id: 'gk-ex-14',
    type: 'mcq',
    topic: 'Modern Indian History',
    difficulty: 'Easy',
    domains: ['govt-gk', 'upsc', 'ssc', 'railways'],
    question:
      'In which year was the decisive Battle of Plassey fought, marking the start of British East India Company rule in Bengal?',
    options: ['1757', '1761', '1764', '1857'],
    correctOptionIndex: 0,
    hint: 'It occurred exactly 100 years before the Revolt of 1857.',
    steps: [
      'The Battle of Plassey was fought on June 23, 1757 between Robert Clive’s Company forces and Nawab Siraj-ud-Daulah.',
      '1761 was the Third Battle of Panipat; 1764 was the Battle of Buxar.',
    ],
    proTip: 'Century Rule: Plassey (1757) + 100 years = Revolt of 1857!',
  },
  {
    id: 'gk-ex-15',
    type: 'mcq',
    topic: 'Indian Freedom Movement',
    difficulty: 'Easy',
    domains: ['govt-gk', 'railways', 'ssc', 'upsc'],
    question: 'Who popularized the famous slogan "Swaraj is my birthright and I shall have it"?',
    options: [
      'Mahatma Gandhi',
      'Subhas Chandra Bose',
      'Bal Gangadhar Tilak',
      'Lala Lajpat Rai',
    ],
    correctOptionIndex: 2,
    hint: 'He was known as Lokmanya and part of the Lal-Bal-Pal trio.',
    steps: [
      'Lokmanya Bal Gangadhar Tilak declared "Swaraj is my birthright and I shall have it" in 1916 during the Home Rule Movement.',
    ],
    proTip: 'Tilak = "Swaraj is my birthright"; Bose = "Give me blood, and I will give you freedom".',
  },
  {
    id: 'gk-ex-16',
    type: 'mcq',
    topic: 'Indian Geography',
    difficulty: 'Medium',
    domains: ['govt-gk', 'upsc', 'railways', 'ssc'],
    question: 'Which Himalayan mountain pass connects Srinagar in the Kashmir Valley with Leh in Ladakh?',
    options: ['Nathu La', 'Zoji La', 'Rohtang Pass', 'Lipulekh Pass'],
    correctOptionIndex: 1,
    hint: 'It lies along National Highway 1 (NH-1) between Dras and Sonamarg.',
    steps: [
      'Zoji La connects Srinagar to Leh across the western Himalayas.',
      'Nathu La is in Sikkim; Rohtang is in Himachal Pradesh; Lipulekh is in Uttarakhand.',
    ],
    proTip: 'Srinagar–Leh = Zoji La; Manali–Leh = Rohtang / Baralacha La.',
  },
  {
    id: 'gk-ex-17',
    type: 'mcq',
    topic: 'Indian Geography',
    difficulty: 'Easy',
    domains: ['govt-gk', 'railways', 'ssc'],
    question: 'Which is the largest brackish water lagoon in India, located in the state of Odisha?',
    options: ['Pulicat Lake', 'Chilika Lake', 'Vembanad Lake', 'Wular Lake'],
    correctOptionIndex: 1,
    hint: 'It sits at the mouth of the Daya River flowing into the Bay of Bengal.',
    steps: [
      'Chilika Lake in Odisha is India’s largest brackish water lagoon and Asia’s largest brackish lagoon.',
      'Pulicat borders Andhra/TN, Vembanad is in Kerala, and Wular (J&K) is India’s largest freshwater lake.',
    ],
    proTip: 'Chilika (Odisha) = Largest Brackish Lagoon; Wular (J&K) = Largest Freshwater Lake.',
  },
  {
    id: 'rail-ex-11',
    type: 'mcq',
    topic: 'Indian Railways GK',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk'],
    question: 'Where is the Integral Coach Factory (ICF), a premier passenger coach producer of Indian Railways, located?',
    options: ['Kapurthala', 'Raebareli', 'Chennai (Perambur)', 'Varanasi'],
    correctOptionIndex: 2,
    hint: 'It was established in 1955 in Tamil Nadu and built India’s Vande Bharat trainsets.',
    steps: [
      'The Integral Coach Factory (ICF) is located at Perambur in Chennai, Tamil Nadu.',
      'RCF is in Kapurthala, MCF is in Raebareli, and BLW is in Varanasi.',
    ],
    proTip: 'Coach Factories: ICF = Chennai; RCF = Kapurthala; MCF = Raebareli.',
  },
  {
    id: 'rail-ex-12',
    type: 'mcq',
    topic: 'Indian Railways Technical',
    difficulty: 'Medium',
    domains: ['railways', 'govt-gk'],
    question: 'What is the standard Broad Gauge track width used across Indian Railways’ primary network?',
    options: ['1,000 mm', '1,435 mm', '1,676 mm', '762 mm'],
    correctOptionIndex: 2,
    hint: 'Indian Broad Gauge (5 ft 6 in) is wider than the 1,435 mm International Standard Gauge used by metros.',
    steps: [
      'Indian Railways Broad Gauge measures 1,676 mm (5 ft 6 in) between inner rail faces.',
      '1,000 mm is Metre Gauge; 1,435 mm is Standard Gauge; 762 mm is Narrow Gauge.',
    ],
    proTip: '1,676 mm = Broad Gauge; 1,000 mm = Metre Gauge.',
  },
  {
    id: 'rail-ex-13',
    type: 'mcq',
    topic: 'Indian Railways GK',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk'],
    question: 'Which semi-high-speed indigenous EMU trainset of Indian Railways was originally developed under the project name "Train 18"?',
    options: [
      'Tejas Express',
      'Gatimaan Express',
      'Vande Bharat Express',
      'Humsafar Express',
    ],
    correctOptionIndex: 2,
    hint: 'First flagged off in February 2019 between New Delhi and Varanasi.',
    steps: [
      'Built by ICF Chennai in 2018 as "Train 18", it was officially named Vande Bharat Express.',
    ],
    proTip: 'Train 18 = Vande Bharat Express (first route: New Delhi – Varanasi).',
  },
  {
    id: 'sci-ex-1',
    type: 'mcq',
    topic: 'General Science (Physics)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question: 'Which scientific instrument is used to measure atmospheric pressure?',
    options: ['Hygrometer', 'Barometer', 'Anemometer', 'Ammeter'],
    correctOptionIndex: 1,
    hint: 'Recall Torricelli’s mercury-column experiment.',
    steps: [
      'A Barometer measures atmospheric pressure.',
      'Hygrometer measures humidity, Anemometer measures wind speed, and Ammeter measures electric current.',
    ],
    proTip: '"Bar" is a unit of pressure → Barometer measures pressure!',
  },
  {
    id: 'sci-ex-2',
    type: 'mcq',
    topic: 'General Science (Chemistry)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question: 'What is the chemical formula of Baking Soda (Sodium Bicarbonate)?',
    options: ['Na₂CO₃', 'NaHCO₃', 'CaOCl₂', 'NaOH'],
    correctOptionIndex: 1,
    hint: 'It contains Hydrogen ("bi-" / hydrogen carbonate) along with Sodium, Carbon, and Oxygen.',
    steps: [
      'Baking soda is Sodium Hydrogen Carbonate (Sodium Bicarbonate): NaHCO₃.',
      'Na₂CO₃ (decahydrate) is Washing Soda; CaOCl₂ is Bleaching Powder; NaOH is Caustic Soda.',
    ],
    proTip: 'Baking has "H" for Hydrogen → NaHCO₃; Washing Soda = Na₂CO₃·10H₂O.',
  },
  {
    id: 'sci-ex-3',
    type: 'mcq',
    topic: 'General Science (Biology)',
    difficulty: 'Medium',
    domains: ['railways', 'govt-gk', 'ssc'],
    question:
      'Which region of the human brain primarily regulates balance, posture, and smooth coordination of voluntary movement?',
    options: ['Medulla Oblongata', 'Cerebellum', 'Hypothalamus', 'Olfactory Lobe'],
    correctOptionIndex: 1,
    hint: 'Located beneath the cerebrum at the back of the skull (known as the "little brain").',
    steps: [
      'The Cerebellum coordinates balance, posture, and precision of muscle movements.',
      'Medulla handles involuntary breathing/heart rate; Hypothalamus regulates hunger and body temperature.',
    ],
    proTip: 'Cerebellum = Balance & Coordination; Medulla = Involuntary vital reflexes.',
  },
  {
    id: 'sci-ex-4',
    type: 'mcq',
    topic: 'General Science (Optics)',
    difficulty: 'Easy',
    domains: ['railways', 'govt-gk', 'ssc'],
    question:
      'The splitting of white light into its seven constituent colors when passing through a glass prism is called:',
    options: ['Diffraction', 'Polarization', 'Dispersion', 'Total Internal Reflection'],
    correctOptionIndex: 2,
    hint: 'Different wavelengths refract by different angles inside glass, producing VIBGYOR.',
    steps: [
      'Dispersion occurs because glass has a slightly different refractive index for each wavelength (violet bends most, red bends least).',
    ],
    proTip: 'Prism splitting = Dispersion; Sky blue = Rayleigh Scattering; Mirage/Optical fiber = TIR.',
  },
  {
    id: 'bank-ex-1',
    type: 'mcq',
    topic: 'Indian Financial Markets',
    difficulty: 'Easy',
    domains: ['banking', 'govt-gk', 'upsc'],
    question: 'Which statutory body regulates India’s securities and capital markets?',
    options: ['RBI', 'SEBI', 'IRDAI', 'NABARD'],
    correctOptionIndex: 1,
    hint: 'Established in 1988 and given statutory powers in 1992 to protect stock market investors.',
    steps: [
      'SEBI (Securities and Exchange Board of India) regulates stock exchanges, mutual funds, and capital markets.',
      'RBI regulates banks/monetary policy, IRDAI regulates insurance, and NABARD oversees rural/agricultural refinance.',
    ],
    proTip: 'Regulator Map: Banks = RBI; Stock Market = SEBI; Insurance = IRDAI; Pensions = PFRDA.',
  },
  {
    id: 'bank-ex-2',
    type: 'mcq',
    topic: 'Banking Terminology',
    difficulty: 'Easy',
    domains: ['banking', 'govt-gk'],
    question: 'In Indian digital banking systems, what does "NEFT" stand for?',
    options: [
      'National Electronic Funds Transfer',
      'Net Easy Financial Transaction',
      'National Express Fiscal Transfer',
      'Networked Electronic Fund Terminal',
    ],
    correctOptionIndex: 0,
    hint: 'It is RBI’s nation-wide electronic interbank transfer system operating 24×7 in half-hourly batches.',
    steps: [
      'NEFT stands for National Electronic Funds Transfer, maintained by the Reserve Bank of India.',
    ],
    proTip: 'NEFT = National Electronic Funds Transfer; RTGS = Real Time Gross Settlement.',
  },
  {
    id: 'bank-ex-3',
    type: 'mcq',
    topic: 'Monetary Policy',
    difficulty: 'Medium',
    domains: ['banking', 'govt-gk', 'upsc'],
    question: 'In central banking terminology, what does "Repo" in Repo Rate stand for?',
    options: [
      'Reserve Position',
      'Repurchase Option',
      'Retail Policy',
      'Revenue Portfolio',
    ],
    correctOptionIndex: 1,
    hint: 'Commercial banks sell government securities to RBI with a simultaneous agreement to buy them back.',
    steps: [
      'Repo stands for Repurchase Option (or Repurchase Agreement): banks borrow from RBI by selling eligible securities and agreeing to repurchase them at a predetermined rate and date.',
    ],
    proTip: 'Repo = Repurchase (RBI lends to banks); Reverse Repo = RBI absorbs funds from banks.',
  },
  {
    id: 'verb-ex-3',
    type: 'mcq',
    topic: 'Spelling & Vocabulary',
    difficulty: 'Easy',
    domains: ['verbal', 'banking', 'ssc', 'placement'],
    question: 'Identify the correctly spelled English word:',
    options: ['Acommodate', 'Accomodate', 'Accommodate', 'Acommadate'],
    correctOptionIndex: 2,
    hint: 'It contains BOTH a double "c" and a double "m".',
    steps: [
      'The correct spelling is "Accommodate" (two c’s and two m’s).',
    ],
    proTip: 'Double Rule: "Accommodate" is generous enough to hold two C’s and two M’s!',
  },
  {
    id: 'verb-ex-4',
    type: 'mcq',
    topic: 'One-Word Substitution',
    difficulty: 'Easy',
    domains: ['verbal', 'ssc', 'banking', 'placement'],
    question: 'Select the one-word substitution for: "A person who always looks at the bright side of things."',
    options: ['Pessimist', 'Optimist', 'Altruist', 'Cynic'],
    correctOptionIndex: 1,
    hint: 'Its antonym is Pessimist.',
    steps: [
      'An Optimist expects favorable outcomes and looks on the bright side; a Pessimist looks on the dark side.',
      'An Altruist is selflessly concerned for others.',
    ],
    proTip: 'Root "Optimum" (best) → Optimist!',
  },
  {
    id: 'verb-ex-5',
    type: 'mcq',
    topic: 'Prepositions & Grammar',
    difficulty: 'Easy',
    domains: ['verbal', 'ssc', 'placement', 'banking'],
    question: 'Fill in the blank with the most appropriate preposition: "She has been preparing for the exam _____ 2023."',
    options: ['from', 'for', 'since', 'by'],
    correctOptionIndex: 2,
    hint: 'Use "since" with a specific starting point in time and "for" with a duration.',
    steps: [
      'With perfect continuous tenses ("has been preparing"), a specific starting point ("2023") takes "since".',
      'Duration (e.g., "3 years") would take "for".',
    ],
    proTip: 'Since = Point in time (2023, Monday, 9 AM); For = Duration (2 years, 3 hours).',
  },
  {
    id: 'sql-ex-5',
    type: 'mcq',
    topic: 'SQL Constraints',
    difficulty: 'Easy',
    domains: ['coding', 'sql', 'placement'],
    question: 'Which SQL constraint uniquely identifies every record in a table and strictly disallows NULL values?',
    options: ['UNIQUE', 'FOREIGN KEY', 'PRIMARY KEY', 'CHECK'],
    correctOptionIndex: 2,
    hint: 'Unlike UNIQUE (which typically permits NULL), this constraint enforces both uniqueness and NOT NULL.',
    steps: [
      'PRIMARY KEY enforces both uniqueness and NOT NULL across its column(s), uniquely identifying each row.',
    ],
    proTip: 'A table can have multiple UNIQUE constraints, but only ONE PRIMARY KEY.',
  },
  {
    id: 'sql-ex-6',
    type: 'mcq',
    topic: 'SQL DML vs DDL',
    difficulty: 'Medium',
    domains: ['coding', 'sql', 'placement'],
    question: 'Which statement accurately contrasts DELETE and TRUNCATE in SQL?',
    options: [
      'DELETE removes the table schema permanently, while TRUNCATE keeps rows intact',
      'DELETE can filter rows using WHERE and logs row deletions (DML), whereas TRUNCATE removes all rows quickly as a DDL command',
      'TRUNCATE fires row-level BEFORE DELETE triggers, whereas DELETE does not',
      'Both commands cannot be used on tables with any indexes',
    ],
    correctOptionIndex: 1,
    hint: 'Think about DML vs DDL, WHERE clause support, and transaction logging.',
    steps: [
      'DELETE is a DML command that supports a WHERE clause, logs each deleted row, and activates row-level delete triggers.',
      'TRUNCATE is a DDL operation that deallocates data pages to clear all rows rapidly without a WHERE clause.',
    ],
    proTip: 'DROP deletes schema + data; TRUNCATE deletes all data (keeps schema); DELETE deletes filtered rows.',
  },
  {
    id: 'dsa-ex-1',
    type: 'mcq',
    topic: 'Graph Traversal',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'gate', 'placement'],
    question: 'Which data structure does Breadth-First Search (BFS) use internally to visit vertices level by level?',
    options: ['Stack (LIFO)', 'Queue (FIFO)', 'Min-Heap', 'Disjoint Set'],
    correctOptionIndex: 1,
    hint: 'To explore all neighbors at distance d before distance d+1, nodes must be processed in arrival order.',
    steps: [
      'BFS uses a First-In, First-Out (FIFO) Queue so vertices discovered first (closer levels) are expanded first.',
      'DFS uses a Stack (or call-stack recursion); Dijkstra uses a Priority Queue / Min-Heap.',
    ],
    proTip: 'BFS = Queue (Shortest unweighted path); DFS = Stack (Backtracking/Topological sort).',
  },
  {
    id: 'dsa-ex-2',
    type: 'mcq',
    topic: 'Balanced BST Complexity',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'gate', 'placement'],
    question:
      'What is the worst-case time complexity of searching for a key in a height-balanced Binary Search Tree (such as an AVL or Red-Black Tree) with N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctOptionIndex: 1,
    hint: 'Self-balancing trees keep their height bounded by O(log N).',
    steps: [
      'AVL and Red-Black trees enforce rotations so tree height never exceeds O(log N).',
      'Searching compares one node per level from root to leaf, taking O(log N) worst-case time.',
    ],
    proTip: 'Unbalanced BST worst-case (skewed chain) = O(N); AVL/Red-Black worst-case = O(log N).',
  },
  {
    id: 'dsa-ex-3',
    type: 'mcq',
    topic: 'Sorting Algorithms',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'gate', 'placement'],
    question:
      'Which sorting algorithm guarantees O(N log N) worst-case time complexity AND is stable (preserves the relative order of equal elements)?',
    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
    correctOptionIndex: 2,
    hint: 'Quick Sort is O(N²) worst-case; Heap Sort is O(N log N) worst-case but NOT stable.',
    steps: [
      'Merge Sort always splits the array in half and merges in linear time, guaranteeing O(N log N) worst-case time.',
      'When merging equal elements by taking from the left subarray first, Merge Sort preserves relative order (stable).',
    ],
    proTip: 'Quick Sort = fast average, O(N²) worst, unstable; Heap Sort = O(N log N) worst, unstable; Merge Sort = O(N log N) worst + stable!',
  },
  {
    id: 'os-ex-2',
    type: 'mcq',
    topic: 'CPU Scheduling',
    difficulty: 'Medium',
    domains: ['coding', 'gate', 'placement'],
    question:
      'Which CPU scheduling algorithm minimizes average waiting time for a fixed set of processes, yet can starve long jobs if short jobs keep arriving?',
    options: [
      'First-Come, First-Served (FCFS)',
      'Round Robin (RR)',
      'Shortest Job First (SJF)',
      'Multilevel Round Robin with Aging',
    ],
    correctOptionIndex: 2,
    hint: 'Priority is given strictly to jobs with the smallest CPU burst time.',
    steps: [
      'Shortest Job First (SJF) is provably optimal for minimizing average waiting time.',
      'However, a continuous stream of short jobs causes indefinite postponement (starvation) of long CPU-bound jobs.',
    ],
    proTip: 'Fix starvation with "Aging" (gradually boosting priority of waiting processes).',
  },
  {
    id: 'net-ex-2',
    type: 'mcq',
    topic: 'Networking & Ports',
    difficulty: 'Easy',
    domains: ['coding', 'gate', 'web', 'placement'],
    question: 'Which well-known TCP port number is used by default for encrypted HTTPS traffic?',
    options: ['22', '53', '80', '443'],
    correctOptionIndex: 3,
    hint: 'Unencrypted HTTP uses 80; TLS-encrypted HTTP uses a 3-digit port in the 400s.',
    steps: [
      'HTTPS defaults to TCP port 443.',
      'Port 22 = SSH, Port 53 = DNS, Port 80 = HTTP.',
    ],
    proTip: 'Essential Ports: 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 5432 (PostgreSQL).',
  },
  {
    id: 'sys-ex-2',
    type: 'mcq',
    topic: 'Distributed Systems (CAP)',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question:
      'According to the CAP theorem, when a network partition (P) occurs in a distributed data store, what trade-off must the system choose between?',
    options: [
      'Latency vs Throughput',
      'Consistency (C) vs Availability (A)',
      'Encryption vs Compression',
      'Vertical vs Horizontal Scaling',
    ],
    correctOptionIndex: 1,
    hint: 'Partitions happen in real networks, forcing nodes either to reject writes/reads or risk serving stale data.',
    steps: [
      'Because network partitions (P) cannot be prevented in distributed systems, during a partition a system must choose either Consistency (CP: reject/block unsafe requests) or Availability (AP: respond with possibly stale state).',
    ],
    proTip: 'CP = ZooKeeper, etcd, HBase; AP = DynamoDB (default), Cassandra.',
  },
  {
    id: 'web-ex-3',
    type: 'mcq',
    topic: 'REST & HTTP Semantics',
    difficulty: 'Medium',
    domains: ['coding', 'web', 'placement'],
    question: 'Which HTTP method is defined by the HTTP specification as BOTH safe (read-only) and idempotent?',
    options: ['POST', 'PUT', 'GET', 'PATCH'],
    correctOptionIndex: 2,
    hint: 'Safe means it should not modify server state; idempotent means repeating it has the same effect as running it once.',
    steps: [
      'GET is both safe (read-only) and idempotent.',
      'PUT and DELETE are idempotent (not safe because they modify state). POST is neither safe nor idempotent.',
    ],
    proTip: 'Safe + Idempotent = GET, HEAD, OPTIONS; Idempotent only = PUT, DELETE; Neither = POST.',
  },
];
