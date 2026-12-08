export const YOUTUBE_CATEGORIES = [
  { id: 'all', label: 'All Channels' },
  { id: 'kea-kpsc', label: 'KEA, KPSC (FDA / SDA / PDO)' },
  { id: 'railways-ssc', label: 'Railways (RRB) & SSC' },
  { id: 'banking-sbi', label: 'Banking (SBI / IBPS / RBI)' },
  { id: 'upsc-psc', label: 'UPSC, State PSC & GK' },
  { id: 'psu-gate', label: 'PSU / ISRO / GATE / JE' },
  { id: 'coding-beginners', label: 'Coding for Beginners' },
  { id: 'dsa-interviews', label: 'DSA & Tech Interviews' },
  { id: 'sql-system', label: 'SQL & System Design' },
  { id: 'aptitude-placements', label: 'Placement Aptitude' },
];

export const EXAM_PLAYLIST_PACKS = [
  {
    id: 'pack-kea-fda-sda',
    examLabel: 'KEA / KPSC (FDA, SDA, PDO)',
    category: 'kea-kpsc',
    patternBadge: '100 Qs · 90-120 Min · -0.25 Neg',
    practiceSearch: 'KEA FDA SDA',
    recommendedChannelIds: ['yt-sadhanaacademy', 'yt-spardhavijetha', 'yt-nammakpsc', 'yt-igacademy', 'yt-vidyakashi', 'yt-verandakannada'],
    playlists: [
      { label: 'KPSC FDA / SDA Complete Playlist', query: 'KPSC FDA SDA GK Kannada complete classes playlist' },
      { label: 'KEA Group C / VA / PDO Playlist', query: 'KEA PDO Village Accountant KPSC playlist' },
      { label: 'Mental Ability & Reasoning (Kannada)', query: 'Ishwar Giri IG sir mental ability KPSC FDA SDA playlist' },
      { label: 'Karnataka Police PSI / PC & GK', query: 'Sadhana Academy KPSC PSI FDA SDA GK playlist' },
    ],
  },
  {
    id: 'pack-rrb-ntpc',
    examLabel: 'RRB NTPC / Station Master',
    category: 'railways-ssc',
    patternBadge: '100 Qs · 90-120 Min · -1/3 Neg',
    practiceSearch: 'RRB',
    recommendedChannelIds: ['yt-sahilsir', 'yt-mdclasses', 'yt-wifistudy2', 'yt-khansir', 'yt-exampur'],
    playlists: [
      { label: 'Full RRB NTPC Exam Playlist', query: 'RRB NTPC complete syllabus full course playlist' },
      { label: 'RRB Maths / Quant Playlist', query: 'Sahil Sir RRB NTPC maths playlist' },
      { label: 'RRB Reasoning & PYQ Playlist', query: 'RRB NTPC reasoning previous year paper playlist' },
      { label: 'Railway General Science Playlist', query: 'MD Classes RRB NTPC general science playlist' },
    ],
  },
  {
    id: 'pack-rrb-alp',
    examLabel: 'RRB ALP & Group D',
    category: 'railways-ssc',
    patternBadge: '75-100 Qs · CBT 1 & 2 · -1/3 Neg',
    practiceSearch: 'RRB ALP',
    recommendedChannelIds: ['yt-mdclasses', 'yt-sahilsir', 'yt-rojgarwithankit', 'yt-exampur', 'yt-khansir'],
    playlists: [
      { label: 'RRB ALP CBT-1 Complete Playlist', query: 'RRB ALP complete batch classes playlist' },
      { label: 'Basic Science & Engineering', query: 'RRB ALP basic science and engineering playlist' },
      { label: 'RRB Group D Maths & Reasoning', query: 'RRB Group D maths reasoning playlist' },
      { label: 'Previous Year Solved Papers', query: 'RRB ALP Group D previous year question paper video' },
    ],
  },
  {
    id: 'pack-rrb-je',
    examLabel: 'RRB JE / SSC JE Technical',
    category: 'psu-gate',
    patternBadge: 'Technical + Non-Tech · CBT',
    practiceSearch: 'RRB JE',
    recommendedChannelIds: ['yt-engineerswallah', 'yt-gatesmashers', 'yt-sahilsir', 'yt-sscadda247'],
    playlists: [
      { label: 'RRB JE Complete Strategy & Syllabus', query: 'RRB JE full course classes playlist' },
      { label: 'SSC JE / RRB JE Non-Tech', query: 'RRB JE reasoning science GK playlist' },
      { label: 'Technical Branch Core Series', query: 'Engineers Wallah RRB JE SSC JE playlist' },
      { label: 'ISRO / CS Core Subjects', query: 'Gate Smashers DBMS OS Networks full playlist' },
    ],
  },
  {
    id: 'pack-sbi-po',
    examLabel: 'SBI PO / SBI Clerk',
    category: 'banking-sbi',
    patternBadge: '100 Qs · 60 Min (1 Hr) · -0.25 Neg',
    practiceSearch: 'SBI',
    recommendedChannelIds: ['yt-adda247', 'yt-oliveboard', 'yt-yesofficer', 'yt-guidely', 'yt-feelfreetolearn'],
    playlists: [
      { label: 'SBI PO 1-Hour Speed Mock Series', query: 'SBI PO 1 hour full mock test practice playlist' },
      { label: 'SBI Clerk Quant & Simplification', query: 'Adda247 SBI Clerk maths simplification DI playlist' },
      { label: 'Banking Puzzles & Seating Playlist', query: 'SBI IBPS reasoning puzzle seating arrangement playlist' },
      { label: 'Banking English & RC Marathon', query: 'Yes Officer SBI PO IBPS English grammar RC playlist' },
    ],
  },
  {
    id: 'pack-ibps-rbi',
    examLabel: 'IBPS PO / Clerk / RBI Grade B',
    category: 'banking-sbi',
    patternBadge: 'Banking Prelims + Mains',
    practiceSearch: 'IBPS',
    recommendedChannelIds: ['yt-oliveboard', 'yt-adda247', 'yt-anujjindal', 'yt-guidely', 'yt-yesofficer'],
    playlists: [
      { label: 'IBPS PO Prelims & Mains Playlist', query: 'IBPS PO complete preparation playlist' },
      { label: 'Data Interpretation (DI) Mains', query: 'Guidely IBPS SBI PO mains DI playlist' },
      { label: 'RBI Grade B Finance & ESI', query: 'Anuj Jindal RBI Grade B phase 1 phase 2 playlist' },
      { label: 'Monthly Banking Current Affairs', query: 'Oliveboard banking awareness current affairs playlist' },
    ],
  },
  {
    id: 'pack-ssc-cgl',
    examLabel: 'SSC CGL / CHSL / CPO / GD',
    category: 'railways-ssc',
    patternBadge: '100 Qs · 60 Min · -0.50 Neg',
    practiceSearch: 'SSC CGL',
    recommendedChannelIds: ['yt-rankersgurukul', 'yt-gaganpratap', 'yt-sscadda247', 'yt-rbe', 'yt-rojgarwithankit'],
    playlists: [
      { label: 'SSC CGL Maths Foundation Playlist', query: 'Gagan Pratap SSC CGL maths complete playlist' },
      { label: 'Rankers Gurukul Complete 60-Day', query: 'Rankers Gurukul SSC CGL maths reasoning playlist' },
      { label: 'SSC PYQ Chapter-wise Series', query: 'RBE SSC CGL previous year questions playlist' },
      { label: 'SSC Static GK & Current Affairs', query: 'Parcham Classes SSC static GK playlist' },
    ],
  },
  {
    id: 'pack-upsc-psc',
    examLabel: 'UPSC CSE / CSAT & State PSC',
    category: 'upsc-psc',
    patternBadge: 'GS Prelims + CSAT Qualifying',
    practiceSearch: 'UPSC',
    recommendedChannelIds: ['yt-studyiq', 'yt-drishtiias', 'yt-parcham', 'yt-khansir'],
    playlists: [
      { label: 'Indian Polity (M. Laxmikanth) Playlist', query: 'StudyIQ Indian Polity Laxmikanth full playlist' },
      { label: 'UPSC CSAT Maths & Comprehension', query: 'UPSC CSAT complete reasoning comprehension playlist' },
      { label: 'Daily Hindu / Current Affairs', query: 'Drishti IAS daily current affairs UPSC playlist' },
      { label: 'State PSC (BPSC / UPPSC / MPSC)', query: 'BPSC UPPSC state PSC previous year questions playlist' },
    ],
  },
  {
    id: 'pack-coding-zero',
    examLabel: 'Beginner Coding & Languages',
    category: 'coding-beginners',
    patternBadge: 'Python · JS · Java · C++ · C · Go',
    practiceSearch: 'Coding Basics',
    recommendedChannelIds: ['yt-codewithharry', 'yt-brocode', 'yt-apnacollege', 'yt-freecodecamp', 'yt-cs50'],
    playlists: [
      { label: 'Python Zero to Hero Playlist', query: 'CodeWithHarry Python full course playlist' },
      { label: 'Java + Logic Building Playlist', query: 'Apna College Java DSA beginner playlist' },
      { label: 'C / C++ Fundamentals Playlist', query: 'Jenny Lectures C programming data structures playlist' },
      { label: 'JavaScript & Web Logic Playlist', query: 'Chai aur Code JavaScript playlist' },
    ],
  },
  {
    id: 'pack-dsa-tech',
    examLabel: 'Google / Microsoft / US Tech DSA',
    category: 'dsa-interviews',
    patternBadge: 'DSA Patterns + System Design',
    practiceSearch: 'Google',
    recommendedChannelIds: ['yt-striver', 'yt-neetcode', 'yt-kunalkushwaha', 'yt-techtfq', 'yt-bytebytego'],
    playlists: [
      { label: 'Striver A2Z DSA Full Sheet', query: 'takeUforward Striver A2Z DSA sheet playlist' },
      { label: 'NeetCode Blind 75 / 150 Logic', query: 'NeetCode Blind 75 array hashmap two pointers playlist' },
      { label: 'SQL Real Interview Queries', query: 'techTFQ SQL interview questions window functions playlist' },
      { label: 'System Design Explained Visually', query: 'ByteByteGo system design interview fundamentals' },
    ],
  },
];

export const CURATED_YOUTUBE_CHANNELS = [
  // ================= RAILWAYS (RRB) & SSC =================
  {
    id: 'yt-sahilsir',
    name: 'Quick Tricks By Sahil Sir',
    handle: '@QuickTricksBySahilSir',
    url: 'https://www.youtube.com/@QuickTricksBySahilSir',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi + English',
    level: 'Exam Pattern Focused',
    bestFor: 'Famous dedicated Railway RRB NTPC, ALP, Group D, RPF & SSC Quant playlists with fast speed methods.',
    topics: ['RRB NTPC Maths Playlist', 'RRB ALP Complete Quant', 'Catch The Math Mock', 'SSC CGL Arithmetic'],
    practiceSearch: 'RRB',
    accent: 'from-rose-600 to-orange-600',
  },
  {
    id: 'yt-mdclasses',
    name: 'MD Classes',
    handle: '@mdclasses',
    url: 'https://www.youtube.com/@mdclasses',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi',
    level: 'Railway & State Exams',
    bestFor: 'Dedicated RRB ALP, Technician, NTPC, Group D Science, Reasoning & previous year paper series.',
    topics: ['RRB ALP Science Playlist', 'RRB NTPC Practice Set', 'Group D Reasoning PYQ', 'Railway GK GS'],
    practiceSearch: 'RRB ALP',
    accent: 'from-amber-600 to-red-600',
  },
  {
    id: 'yt-wifistudy2',
    name: 'wifistudy 2.0',
    handle: '@wifistudy2',
    url: 'https://www.youtube.com/@wifistudy2',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi',
    level: 'Exam Pattern Focused',
    bestFor: 'RRB NTPC, Station Master, Group D reasoning, general science & static GK daily classes.',
    topics: ['RRB NTPC Science', 'Railway Reasoning PYQ', 'Current Affairs Practice', 'Static GK'],
    practiceSearch: 'RRB',
    accent: 'from-orange-600 to-amber-600',
  },
  {
    id: 'yt-sscadda247',
    name: 'SSC Adda247',
    handle: '@SSCAdda247',
    url: 'https://www.youtube.com/@SSCAdda247',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi + English',
    level: 'All SSC & RRB Exams',
    bestFor: 'SSC CGL, CHSL, MTS, GD, CPO & Railway RRB live classes, 1-shot marathons & mock discussions.',
    topics: ['SSC CGL Marathon', 'RRB NTPC Live Class', 'SSC MTS GK GS', 'Reasoning Speed Test'],
    practiceSearch: 'SSC',
    accent: 'from-red-600 to-rose-700',
  },
  {
    id: 'yt-rankersgurukul',
    name: "Rankers' Gurukul",
    handle: '@rankersgurukullive',
    url: 'https://www.youtube.com/@rankersgurukullive',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi',
    level: 'Exam Pattern Focused',
    bestFor: '60-day SSC CGL/CHSL Quant, Reasoning & English speed batches built for timed exams.',
    topics: ['SSC CGL Maths Complete', 'Geometry & Trigonometry', 'SSC Reasoning Marathon', 'Speed Practice'],
    practiceSearch: 'SSC CGL',
    accent: 'from-indigo-600 to-purple-700',
  },
  {
    id: 'yt-gaganpratap',
    name: 'Gagan Pratap Maths',
    handle: '@GaganPratapMaths',
    url: 'https://www.youtube.com/@GaganPratapMaths',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi + English',
    level: 'Quant Deep-Dive',
    bestFor: 'Full chapter-wise Arithmetic + Advance Maths playlists for SSC CGL Tier 1/2, CHSL & CDS.',
    topics: ['Percentage & Profit Loss', 'Advance Maths Geometry', 'SSC CGL Tier 2 Practice', 'Calculation Speed'],
    practiceSearch: 'SSC CGL',
    accent: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'yt-rbe',
    name: 'RBE (Revolution By Education)',
    handle: '@RBERevolutionByEducation',
    url: 'https://www.youtube.com/@RBERevolutionByEducation',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi + English',
    level: 'PYQ & Strategy',
    bestFor: 'Exact SSC CGL/CHSL previous year question compilations, computerized cutoff data & chapter playlists.',
    topics: ['SSC CGL PYQ Series', 'One-Word & Idioms', 'Advance Maths Revision', 'GK Crash Course'],
    practiceSearch: 'SSC',
    accent: 'from-slate-700 to-indigo-700',
  },
  {
    id: 'yt-rojgarwithankit',
    name: 'Rojgar with Ankit',
    handle: '@RojgarwithAnkit',
    url: 'https://www.youtube.com/@RojgarwithAnkit',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi',
    level: 'Police, GD & Railway',
    bestFor: 'SSC GD, Constable, UP Police, Railway Group D / RPF & Hindi/Reasoning daily practice sets.',
    topics: ['SSC GD Practice Set', 'Railway Group D Mock', 'UP Police Reasoning', 'General Hindi Grammar'],
    practiceSearch: 'SSC GD',
    accent: 'from-emerald-600 to-green-700',
  },
  {
    id: 'yt-exampur',
    name: 'Exampur',
    handle: '@Exampur__Official',
    url: 'https://www.youtube.com/@Exampur__Official',
    category: 'railways-ssc',
    categoryLabel: 'Railways (RRB) & SSC',
    language: 'Hindi',
    level: 'RRB, SSC & State',
    bestFor: 'Daily live marathons covering Railway RRB NTPC/ALP, SSC, Teaching, & State Police exams.',
    topics: ['RRB NTPC GK GS', 'Railway Science Marathon', 'UP SI / Constable Mock', 'Reasoning Top Questions'],
    practiceSearch: 'RRB',
    accent: 'from-red-600 to-amber-600',
  },

  // ================= BANKING & INSURANCE (SBI / IBPS / RBI) =================
  {
    id: 'yt-adda247',
    name: 'Adda247',
    handle: '@adda247',
    url: 'https://www.youtube.com/@adda247',
    category: 'banking-sbi',
    categoryLabel: 'Banking (SBI / IBPS / RBI)',
    language: 'Hindi + English',
    level: '1-Hour Exam Pattern',
    bestFor: 'SBI PO/Clerk 1-hour (-0.25) speed mock marathons, IBPS PO/RRB, & daily Quant/Reasoning drills.',
    topics: ['SBI Clerk 1 Hour Mock', 'IBPS PO Reasoning', 'Simplification & DI', 'Current Affairs Show'],
    practiceSearch: 'SBI',
    accent: 'from-red-600 to-rose-700',
  },
  {
    id: 'yt-oliveboard',
    name: 'Oliveboard',
    handle: '@Oliveboard',
    url: 'https://www.youtube.com/@Oliveboard',
    category: 'banking-sbi',
    categoryLabel: 'Banking (SBI / IBPS / RBI)',
    language: 'English + Hindi',
    level: 'Prelims -> Mains',
    bestFor: 'High-accuracy SBI PO, IBPS PO/Clerk, RRB Scale 1 & Banking Awareness mock analysis.',
    topics: ['SBI PO Prelims Strategy', 'IBPS Mains Puzzles', 'Banking Awareness Capsule', 'Arithmetic DI'],
    practiceSearch: 'SBI PO',
    accent: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'yt-yesofficer',
    name: 'Yes Officer',
    handle: '@YesOfficerBankExams',
    url: 'https://www.youtube.com/@YesOfficerBankExams',
    category: 'banking-sbi',
    categoryLabel: 'Banking (SBI / IBPS / RBI)',
    language: 'Hindi + English',
    level: 'SBI & IBPS Dedicated',
    bestFor: 'Structured SBI/IBPS playlists covering Banking Maths speed tricks, Reasoning puzzles & English RC.',
    topics: ['SBI PO Maths Checklist', 'Bank Reasoning Puzzles', 'Editorial & English Grammar', 'IBPS RRB Mock'],
    practiceSearch: 'SBI',
    accent: 'from-blue-600 to-sky-600',
  },
  {
    id: 'yt-guidely',
    name: 'Guidely',
    handle: '@GuidelyLearn',
    url: 'https://www.youtube.com/@GuidelyLearn',
    category: 'banking-sbi',
    categoryLabel: 'Banking (SBI / IBPS / RBI)',
    language: 'English + Hindi',
    level: 'Prelims & Tough Mains',
    bestFor: 'Solved Mains-level Seating Arrangement, Puzzles, Caselet DI & 1-hour speed mock papers.',
    topics: ['SBI Clerk Speed Math', 'IBPS Mains Puzzles', 'Caselet DI Playlist', 'English Para Jumbles'],
    practiceSearch: 'IBPS',
    accent: 'from-indigo-600 to-violet-600',
  },
  {
    id: 'yt-anujjindal',
    name: 'Anuj Jindal',
    handle: '@AnujJindal',
    url: 'https://www.youtube.com/@AnujJindal',
    category: 'banking-sbi',
    categoryLabel: 'Banking (SBI / IBPS / RBI)',
    language: 'English + Hindi',
    level: 'Regulatory Bodies',
    bestFor: 'RBI Grade B, SEBI Grade A, & NABARD Grade A Economic & Social Issues, Finance & Spotlight.',
    topics: ['RBI Grade B Finance', 'ESI Current Affairs', 'NABARD ARD Playlist', 'SEBI Paper 2'],
    practiceSearch: 'RBI Grade B',
    accent: 'from-slate-800 to-indigo-800',
  },

  // ================= UPSC, STATE PSC & GENERAL STUDIES =================
  {
    id: 'yt-studyiq',
    name: 'StudyIQ IAS',
    handle: '@StudyIQEducationLtd',
    url: 'https://www.youtube.com/@StudyIQEducationLtd',
    category: 'upsc-psc',
    categoryLabel: 'UPSC, State PSC & GK',
    language: 'Hindi + English',
    level: 'Civil Services & State PSC',
    bestFor: 'UPSC Prelims/Mains, Indian Polity, Economy, Geography & State PSC (BPSC/UPPSC) analysis.',
    topics: ['UPSC Current Affairs', 'Indian Polity Laxmikanth', 'Indian Economy Basics', 'CSAT Reasoning'],
    practiceSearch: 'UPSC',
    accent: 'from-slate-700 to-blue-800',
  },
  {
    id: 'yt-drishtiias',
    name: 'Drishti IAS',
    handle: '@DrishtiIAS',
    url: 'https://www.youtube.com/@DrishtiIAS',
    category: 'upsc-psc',
    categoryLabel: 'UPSC, State PSC & GK',
    language: 'Hindi',
    level: 'UPSC & PCS Complete',
    bestFor: 'In-Depth current affairs editorials, To The Point prelims facts, UPPCS, BPSC & RAS playlists.',
    topics: ['To The Point UPSC', 'Daily News Analysis', 'BPSC UPPSC Strategy', 'CSAT Practice'],
    practiceSearch: 'UPSC',
    accent: 'from-rose-700 to-amber-700',
  },
  {
    id: 'yt-parcham',
    name: 'Parcham Classes',
    handle: '@ParchamClasses',
    url: 'https://www.youtube.com/@ParchamClasses',
    category: 'upsc-psc',
    categoryLabel: 'UPSC, State PSC & GK',
    language: 'English + Hindi',
    level: 'GK & Current Affairs',
    bestFor: 'Visual memory tricks for Static GK, Indian Geography maps, Constitution & Monthly Current Affairs.',
    topics: ['Monthly Current Affairs', 'Indian Geography Maps', 'Constitutional Articles', 'Static GK One-Shot'],
    practiceSearch: 'GK',
    accent: 'from-teal-600 to-sky-700',
  },
  {
    id: 'yt-khansir',
    name: 'Khan GS Research Centre',
    handle: '@khangsresearchcentre1685',
    url: 'https://www.youtube.com/@khangsresearchcentre1685',
    category: 'upsc-psc',
    categoryLabel: 'UPSC, State PSC & GK',
    language: 'Hindi',
    level: 'Railway, BPSC & General Science',
    bestFor: 'Crystal-clear everyday explanations of Biology, Physics, Geography Maps, History & Polity.',
    topics: ['World & India Map Series', 'Biology Complete Basic', 'Indian Constitution', 'Railway GS Revision'],
    practiceSearch: 'BPSC',
    accent: 'from-orange-600 to-red-700',
  },

  // ================= KEA, KPSC (FDA / SDA / PDO / KAS / PSI) =================
  {
    id: 'yt-sadhanaacademy',
    name: 'Sadhana Academy',
    handle: '@SadhanaAcademy',
    url: 'https://www.youtube.com/@SadhanaAcademy',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada',
    level: 'KPSC & KEA Dedicated',
    bestFor: 'Karnataka KPSC FDA, SDA, PDO, PSI, PC, KEA Group C & KARTET model question series.',
    topics: ['KPSC FDA SDA GK', 'KEA PDO Classes', 'PSI PC Complete GS', 'KARTET & History'],
    practiceSearch: 'KPSC FDA',
    accent: 'from-amber-600 to-rose-600',
  },
  {
    id: 'yt-spardhavijetha',
    name: 'Spardha Vijetha (Dr. K.M. Suresh)',
    handle: '@spardhavijethadr.k.m.sures207',
    url: 'https://www.youtube.com/@spardhavijethadr.k.m.sures207',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada',
    level: 'FDA, SDA, KAS & PSI',
    bestFor: 'Famous Karnataka GK, Current Affairs, General Studies & FDA/SDA/KAS exam guidance.',
    topics: ['FDA SDA Current Affairs', 'Karnataka GK Series', 'PSI PC PYQ Analysis', 'Constitution Basics'],
    practiceSearch: 'KEA FDA SDA',
    accent: 'from-rose-600 to-orange-600',
  },
  {
    id: 'yt-nammakpsc',
    name: 'NammaKPSC Academy',
    handle: '@nammaKPSCacademy',
    url: 'https://www.youtube.com/@nammaKPSCacademy',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada + English',
    level: 'KAS, KPSC & KEA',
    bestFor: 'KPSC KAS Prelims/Mains, KEA PDO, Group C, Economy, Karnataka History & Budget.',
    topics: ['KPSC KAS Prelims', 'Karnataka Budget & Economy', 'KPSC FDA SDA Strategy', 'Polity & Geography'],
    practiceSearch: 'KPSC KAS',
    accent: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'yt-igacademy',
    name: 'Ishwar Giri Pathashale (IG Sir)',
    handle: '@IshwargiriPathashale',
    url: 'https://www.youtube.com/@IshwargiriPathashale',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada',
    level: 'Mental Ability & Aptitude',
    bestFor: 'Popular Mental Ability, Reasoning, Quantitative Aptitude & KEA FDA/SDA/PDO maths tricks.',
    topics: ['FDA SDA Mental Ability', 'KEA Village Accountant Maths', 'Police PSI Aptitude', 'Time & Work Kannada'],
    practiceSearch: 'KEA',
    accent: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'yt-vidyakashi',
    name: 'Vidyakashi Career Academy',
    handle: '@vidyakashicareeracademydha5755',
    url: 'https://www.youtube.com/@vidyakashicareeracademydha5755',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada',
    level: 'Dharwad KPSC Hub',
    bestFor: 'KPSC FDA, SDA, Village Accountant, Police Constable & KEA Group C live revision classes.',
    topics: ['Village Accountant KEA', 'FDA SDA Science', 'Karnataka History', 'Daily Current Affairs'],
    practiceSearch: 'KEA Village Accountant',
    accent: 'from-violet-600 to-purple-700',
  },
  {
    id: 'yt-verandakannada',
    name: 'Veranda Race Kannada',
    handle: '@verandarace_kannada',
    url: 'https://www.youtube.com/@verandarace_kannada',
    category: 'kea-kpsc',
    categoryLabel: 'KEA, KPSC (FDA / SDA / PDO)',
    language: 'Kannada + English',
    level: 'KEA, Banking & SSC Kannada',
    bestFor: 'Karnataka KEA PDO, FDA/SDA, KPTCL, RRB & Banking exam preparation in Kannada.',
    topics: ['KPSC PDO Paper 1 & 2', 'KEA SDA General Paper', 'SBI & RRB Kannada', 'Karnataka GK Quiz'],
    practiceSearch: 'KPSC PDO',
    accent: 'from-emerald-600 to-green-700',
  },

  // ================= PSU / ISRO / GATE / JE =================
  {
    id: 'yt-engineerswallah',
    name: 'Engineers Wallah',
    handle: '@engineerswallah',
    url: 'https://www.youtube.com/@engineerswallah',
    category: 'psu-gate',
    categoryLabel: 'PSU / ISRO / GATE / JE',
    language: 'Hindi + English',
    level: 'RRB JE / SSC JE / AE',
    bestFor: 'Full playlists for RRB JE, SSC JE & State AE technical engineering branches + non-tech sections.',
    topics: ['RRB JE CBT 1 & 2', 'SSC JE Civil Mechanical EE', 'Technical PYQ Marathon', 'Engineering Basics'],
    practiceSearch: 'RRB JE',
    accent: 'from-indigo-600 to-blue-700',
  },
  {
    id: 'yt-gatesmashers',
    name: 'Gate Smashers',
    handle: '@GateSmashers',
    url: 'https://www.youtube.com/@GateSmashers',
    category: 'psu-gate',
    categoryLabel: 'PSU / ISRO / GATE / JE',
    language: 'Hindi + English',
    level: 'CS PSU, ISRO & GATE',
    bestFor: 'Complete playlists on DBMS, SQL, OS, Computer Networks & TOC for ISRO, NIC, BARC, GATE & placements.',
    topics: ['DBMS & Normalization', 'Operating Systems Playlist', 'Computer Networks', 'ISRO CS PYQ'],
    practiceSearch: 'ISRO',
    accent: 'from-orange-600 to-red-600',
  },

  // ================= CODING FOR BEGINNERS =================
  {
    id: 'yt-codewithharry',
    name: 'CodeWithHarry',
    handle: '@CodeWithHarry',
    url: 'https://www.youtube.com/@CodeWithHarry',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'Hindi',
    level: 'Beginner Friendly',
    bestFor: 'Starting Python, C, C++, Java, JavaScript & Web Dev step-by-step from zero.',
    topics: ['Python Full Course', 'C Language Basics', 'JavaScript Beginner', 'Java OOPs'],
    practiceSearch: 'Coding Basics',
    accent: 'from-rose-600 to-red-600',
  },
  {
    id: 'yt-brocode',
    name: 'Bro Code',
    handle: '@BroCodez',
    url: 'https://www.youtube.com/@BroCodez',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner Friendly',
    bestFor: 'Fast, clear single-video beginner courses in Python, Java, C++, C, C#, JS, Go & SQL.',
    topics: ['Python for Beginners', 'Java Full Course', 'C++ Basics', 'C# & SQL'],
    practiceSearch: 'Coding Basics',
    accent: 'from-indigo-600 to-blue-600',
  },
  {
    id: 'yt-freecodecamp',
    name: 'freeCodeCamp.org',
    handle: '@freecodecamp',
    url: 'https://www.youtube.com/@freecodecamp',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner -> Advanced',
    bestFor: 'Free structured multi-hour courses across Python, JS, TypeScript, Go, SQL & DSA.',
    topics: ['Learn Python', 'JavaScript DOM', 'SQL Full Course', 'Go Programming'],
    practiceSearch: 'Algorithms',
    accent: 'from-slate-800 to-slate-900',
  },
  {
    id: 'yt-apnacollege',
    name: 'Apna College',
    handle: '@ApnaCollegeOfficial',
    url: 'https://www.youtube.com/@ApnaCollegeOfficial',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'Hindi + English',
    level: 'Beginner Friendly',
    bestFor: 'C++, Java, Python logic building, dry-run explanations & campus placement prep.',
    topics: ['Java & DSA Basics', 'C++ Placement Series', 'Pattern Questions', 'SQL One Shot'],
    practiceSearch: 'TCS',
    accent: 'from-violet-600 to-indigo-600',
  },
  {
    id: 'yt-mosh',
    name: 'Programming with Mosh',
    handle: '@programmingwithmosh',
    url: 'https://www.youtube.com/@programmingwithmosh',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner Friendly',
    bestFor: 'Clean visual explanations of Python, JavaScript, TypeScript, Java, C# & Git.',
    topics: ['Python Tutorial', 'TypeScript Basics', 'C# Fundamentals', 'SQL Mastery'],
    practiceSearch: 'Software Engineer',
    accent: 'from-purple-600 to-fuchsia-600',
  },
  {
    id: 'yt-cs50',
    name: 'CS50 (Harvard)',
    handle: '@cs50',
    url: 'https://www.youtube.com/@cs50',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner -> Strong Logic',
    bestFor: 'Building real algorithmic thinking: C memory, Python, SQL, & why programming logic works.',
    topics: ['CS50 C Loops & Memory', 'CS50 Algorithms', 'CS50 Python', 'CS50 SQL'],
    practiceSearch: 'Google',
    accent: 'from-red-700 to-rose-700',
  },
  {
    id: 'yt-chaiaurcode',
    name: 'Chai aur Code',
    handle: '@chaiaurcode',
    url: 'https://www.youtube.com/@chaiaurcode',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'Hindi + English',
    level: 'Beginner -> Intermediate',
    bestFor: 'Deep intuition on JavaScript, Python, C++ and backend engineering in conversational Hindi.',
    topics: ['Chai aur Python', 'Chai aur JavaScript', 'Chai aur C++', 'Backend Logic'],
    practiceSearch: 'Web Developer',
    accent: 'from-amber-600 to-orange-600',
  },
  {
    id: 'yt-coreyschafer',
    name: 'Corey Schafer',
    handle: '@coreyms',
    url: 'https://www.youtube.com/@coreyms',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner -> Intermediate',
    bestFor: 'Crystal-clear Python syntax, functions, dictionaries, OOP & real-world scripts.',
    topics: ['Python Dictionaries', 'Python Functions', 'Python OOP Classes', 'SQL & Python'],
    practiceSearch: 'Python',
    accent: 'from-sky-600 to-blue-700',
  },
  {
    id: 'yt-jennyslectures',
    name: "Jenny's Lectures CS IT",
    handle: '@JennyslecturesCSIT',
    url: 'https://www.youtube.com/@JennyslecturesCSIT',
    category: 'coding-beginners',
    categoryLabel: 'Coding for Beginners',
    language: 'English',
    level: 'Beginner Friendly',
    bestFor: 'Slow, whiteboard dry-runs of C, C++, Arrays, Linked Lists, Stacks & Sorting.',
    topics: ['C Programming Complete', 'Data Structures & Arrays', 'DBMS Basics', 'Sorting Dry Runs'],
    practiceSearch: 'DSA',
    accent: 'from-emerald-600 to-teal-600',
  },

  // ================= DSA & TECH INTERVIEWS =================
  {
    id: 'yt-striver',
    name: 'take U forward (Striver)',
    handle: '@takeUforward',
    url: 'https://www.youtube.com/@takeUforward',
    category: 'dsa-interviews',
    categoryLabel: 'DSA & Tech Interviews',
    language: 'English',
    level: 'Beginner -> Advanced',
    bestFor: 'Striver A2Z DSA sheet: brute-force -> better -> optimal logic & dry runs.',
    topics: ['Arrays & Two Pointers', 'Binary Search Series', 'Recursion & Backtracking', 'Dynamic Programming'],
    practiceSearch: 'Microsoft',
    accent: 'from-rose-600 to-orange-600',
  },
  {
    id: 'yt-neetcode',
    name: 'NeetCode',
    handle: '@NeetCode',
    url: 'https://www.youtube.com/@NeetCode',
    category: 'dsa-interviews',
    categoryLabel: 'DSA & Tech Interviews',
    language: 'English',
    level: 'Intermediate',
    bestFor: 'Visualizing why Two Pointers, Sliding Window, Hash Maps & Trees work in coding rounds.',
    topics: ['Two Sum & Hashing', 'Sliding Window Pattern', 'Binary Search Visual', 'NeetCode 150'],
    practiceSearch: 'Google',
    accent: 'from-cyan-600 to-blue-700',
  },
  {
    id: 'yt-kunalkushwaha',
    name: 'Kunal Kushwaha',
    handle: '@KunalKushwaha',
    url: 'https://www.youtube.com/@KunalKushwaha',
    category: 'dsa-interviews',
    categoryLabel: 'DSA & Tech Interviews',
    language: 'English',
    level: 'Beginner -> Interview',
    bestFor: 'Java + DSA bootcamp focusing heavily on thinking process, Binary Search & Recursion.',
    topics: ['Java Conditional & Loops', 'Binary Search Intuition', 'Recursion Patterns', 'Time Complexity'],
    practiceSearch: 'Java',
    accent: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'yt-telusko',
    name: 'Telusko',
    handle: '@Telusko',
    url: 'https://www.youtube.com/@Telusko',
    category: 'dsa-interviews',
    categoryLabel: 'DSA & Tech Interviews',
    language: 'English',
    level: 'Beginner -> Intermediate',
    bestFor: 'Intuitive Java, Python, Spring Boot & OOP design concepts explained clearly.',
    topics: ['Java for Beginners', 'Python Tutorial', 'OOP Concepts', 'Collections Framework'],
    practiceSearch: 'Java',
    accent: 'from-teal-600 to-emerald-700',
  },
  {
    id: 'yt-webdevsimplified',
    name: 'Web Dev Simplified',
    handle: '@WebDevSimplified',
    url: 'https://www.youtube.com/@WebDevSimplified',
    category: 'dsa-interviews',
    categoryLabel: 'DSA & Tech Interviews',
    language: 'English',
    level: 'Beginner -> Intermediate',
    bestFor: 'Making JavaScript arrays, closures, async/await, TypeScript & React easy to understand.',
    topics: ['JavaScript Array Methods', 'Async Await Explained', 'TypeScript Basics', 'React Hooks'],
    practiceSearch: 'JavaScript',
    accent: 'from-sky-600 to-cyan-600',
  },

  // ================= SQL & SYSTEM DESIGN =================
  {
    id: 'yt-techtfq',
    name: 'techTFQ',
    handle: '@techTFQ',
    url: 'https://www.youtube.com/@techTFQ',
    category: 'sql-system',
    categoryLabel: 'SQL & System Design',
    language: 'English',
    level: 'Beginner -> Interview',
    bestFor: 'Real SQL interview queries, Joins, GROUP BY, Window Functions & Subqueries solved step by step.',
    topics: ['SQL Basics & Joins', 'Window Functions SQL', 'Subqueries & CTE', 'SQL Interview Questions'],
    practiceSearch: 'SQL',
    accent: 'from-indigo-600 to-violet-700',
  },
  {
    id: 'yt-bytebytego',
    name: 'ByteByteGo',
    handle: '@ByteByteGo',
    url: 'https://www.youtube.com/@ByteByteGo',
    category: 'sql-system',
    categoryLabel: 'SQL & System Design',
    language: 'English',
    level: 'Intermediate',
    bestFor: 'Animated diagrams for APIs, caching, databases, load balancers & distributed systems.',
    topics: ['REST vs GraphQL vs gRPC', 'SQL vs NoSQL', 'Caching Strategies', 'System Design Basics'],
    practiceSearch: 'System Design',
    accent: 'from-emerald-600 to-cyan-700',
  },

  // ================= PLACEMENT APTITUDE =================
  {
    id: 'yt-feelfreetolearn',
    name: 'Feel Free to Learn',
    handle: '@FeelFreetoLearn',
    url: 'https://www.youtube.com/@FeelFreetoLearn',
    category: 'aptitude-placements',
    categoryLabel: 'Placement Aptitude',
    language: 'English',
    level: 'Beginner -> Exam Ready',
    bestFor: 'Clean quantitative aptitude & logical reasoning shortcuts for Banking, RRB & Campus Placements.',
    topics: ['Time and Work Tricks', 'Percentages & Ratios', 'Time Speed Distance', 'Syllogism & Seating'],
    practiceSearch: 'Aptitude',
    accent: 'from-teal-600 to-emerald-600',
  },
  {
    id: 'yt-careerride',
    name: 'CareerRide',
    handle: '@CareerRideOfficial',
    url: 'https://www.youtube.com/@CareerRideOfficial',
    category: 'aptitude-placements',
    categoryLabel: 'Placement Aptitude',
    language: 'English',
    level: 'Beginner Friendly',
    bestFor: 'Campus placement aptitude, TCS/Infosys/Wipro NQT reasoning & interview guidance.',
    topics: ['Aptitude Shortcuts', 'Number Series Logic', 'Probability & Permutations', 'TCS Placement Prep'],
    practiceSearch: 'TCS',
    accent: 'from-blue-600 to-sky-600',
  },
  {
    id: 'yt-dearsir',
    name: 'Dear Sir',
    handle: '@DearSir',
    url: 'https://www.youtube.com/@DearSir',
    category: 'aptitude-placements',
    categoryLabel: 'Placement Aptitude',
    language: 'Hindi',
    level: 'Beginner Friendly',
    bestFor: 'Fast calculation tricks, basic arithmetic foundations, reasoning & English grammar.',
    topics: ['Fast Calculation Tricks', 'Percentage Short Tricks', 'Coding Decoding Reasoning', 'English Tenses'],
    practiceSearch: 'SSC',
    accent: 'from-amber-600 to-yellow-600',
  },
];

export const VIDEO_PRACTICE_TRACKS = [
  {
    id: 'track-rrb-railways',
    title: 'RRB NTPC / ALP / Group D Prep',
    subtitle: 'Sahil Sir Quant, MD Classes Science & wifistudy 2.0 Reasoning playlists.',
    searchQuery: 'RRB NTPC ALP complete syllabus maths science reasoning playlist',
    targetExamSearch: 'RRB',
    badge: 'Railways (2 Hr)',
  },
  {
    id: 'track-sbi-banking',
    title: 'SBI PO/Clerk & IBPS 1-Hr Speed',
    subtitle: 'Adda247, Oliveboard, Yes Officer & Feel Free to Learn mock walkthroughs.',
    searchQuery: 'SBI PO Clerk IBPS 1 hour full mock reasoning quant playlist',
    targetExamSearch: 'SBI PO',
    badge: 'Banking (1 Hr)',
  },
  {
    id: 'track-ssc-upsc',
    title: 'SSC CGL, GD, UPSC & State PSC',
    subtitle: 'Rankers Gurukul, Gagan Pratap, StudyIQ IAS & Drishti IAS full playlists.',
    searchQuery: 'SSC CGL UPSC prelims complete syllabus playlist',
    targetExamSearch: 'SSC CGL',
    badge: 'SSC & UPSC',
  },
  {
    id: 'track-zero-coding',
    title: 'Beginner Coding -> HackerRank Lab',
    subtitle: 'Watch Python/Java/C++/JS basics then solve challenges in Coding Guide.',
    searchQuery: 'CodeWithHarry Bro Code Apna College Python Java beginner playlist',
    targetTab: 'coding',
    badge: 'Coding Lab',
  },
];

export function buildYouTubeTopicSearchUrl(channelName, topic) {
  const q = encodeURIComponent(`${channelName} ${topic}`.trim());
  return `https://www.youtube.com/results?search_query=${q}`;
}

export function buildDirectYouTubeSearchUrl(query, playlistMode = false) {
  const cleaned = (query || '').trim();
  if (!cleaned) return 'https://www.youtube.com/';
  const finalQuery = playlistMode && !/playlist/i.test(cleaned)
    ? `${cleaned} playlist`
    : cleaned;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(finalQuery)}`;
}

/**
 * Safely parse user-entered YouTube URLs, video links, playlist links, or @handles.
 * Returns normalized metadata without trusting non-HTTP(S) schemes.
 */
export function parseYouTubeInput(rawInput) {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return { valid: false, error: 'Please paste a YouTube channel, playlist, or video URL.' };

  let normalizedUrl = trimmed;
  if (trimmed.startsWith('@')) {
    normalizedUrl = `https://www.youtube.com/${trimmed}`;
  } else if (!/^https?:\/\//i.test(trimmed)) {
    normalizedUrl = `https://${trimmed}`;
  }

  let parsed;
  try {
    parsed = new URL(normalizedUrl);
  } catch {
    return { valid: false, error: 'That does not look like a valid URL or @handle.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, error: 'Only http:// or https:// URLs are allowed.' };
  }

  const host = parsed.hostname.toLowerCase();
  const isYouTube =
    host === 'youtube.com' ||
    host === 'www.youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'youtu.be';

  if (!isYouTube) {
    return { valid: false, error: 'Please enter a valid YouTube link (youtube.com or youtu.be).' };
  }

  let videoId = null;
  let playlistId = null;

  if (host === 'youtu.be') {
    const seg = parsed.pathname.replace(/^\/+/, '').split('/')[0];
    if (/^[A-Za-z0-9_-]{6,20}$/.test(seg)) videoId = seg;
  } else {
    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[A-Za-z0-9_-]{6,20}$/.test(vParam)) {
      videoId = vParam;
    } else if (parsed.pathname.startsWith('/shorts/')) {
      const seg = parsed.pathname.replace('/shorts/', '').split('/')[0];
      if (/^[A-Za-z0-9_-]{6,20}$/.test(seg)) videoId = seg;
    }

    const listParam = parsed.searchParams.get('list');
    if (listParam && /^[A-Za-z0-9_-]{10,48}$/.test(listParam)) {
      playlistId = listParam;
    }
  }

  let embedUrl = null;
  let resourceType = 'Channel';
  if (videoId) {
    embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;
    resourceType = 'Video';
  } else if (playlistId) {
    embedUrl = `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`;
    resourceType = 'Playlist';
  }

  const handleMatch = parsed.pathname.match(/\/(@[A-Za-z0-9._-]+)/);
  const handle = handleMatch ? handleMatch[1] : resourceType;

  return {
    valid: true,
    url: parsed.toString(),
    handle,
    resourceType,
    embedUrl,
  };
}
