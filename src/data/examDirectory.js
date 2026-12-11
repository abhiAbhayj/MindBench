export const COMPANY_LIST = [
  // USA Big Tech / Product / Cloud / AI / Gaming (+4 / -1)
  ...['Google', 'Amazon', 'Microsoft', 'Meta', 'Apple', 'Netflix', 'NVIDIA', 'Uber', 'Airbnb', 'Stripe', 'Databricks', 'Snowflake', 'Atlassian', 'Adobe', 'Salesforce', 'Oracle', 'SAP', 'VMware', 'Cisco', 'Intel', 'Qualcomm', 'AMD', 'IBM', 'Intuit', 'ServiceNow', 'Workday', 'Shopify', 'LinkedIn', 'Palantir', 'OpenAI', 'Anthropic', 'Cloudflare', 'Twilio', 'GitHub', 'GitLab', 'Figma', 'Notion', 'Dropbox', 'Spotify', 'Pinterest', 'Snap', 'Tesla', 'SpaceX', 'Hewlett Packard Enterprise', 'HP Inc.', 'Dell Technologies', 'Palo Alto Networks', 'CrowdStrike', 'Fortinet', 'Zscaler', 'Okta', 'Splunk', 'MongoDB', 'Elastic', 'Confluent', 'HashiCorp', 'Red Hat', 'Unity Technologies', 'Epic Games', 'Roblox', 'Electronic Arts', 'Zoom', 'DocuSign', 'HubSpot', 'Asana', 'Box', 'Block (Square)', 'DoorDash', 'Instacart', 'Lyft', 'Waymo', 'Rivian', 'Flipkart', 'Swiggy', 'Zomato', 'Razorpay', 'PhonePe', 'CRED', 'Paytm', 'Meesho', 'Zerodha', 'Groww', 'Freshworks', 'Zoho', 'Postman', 'BrowserStack', 'Chargebee', 'MakeMyTrip', 'Dream11', 'Myntra', 'Nykaa', 'Ola', 'Delhivery', 'Lenskart', 'Walmart Global Tech', 'Expedia', 'Booking.com', 'Grab', 'Canva', 'Sea Group (Shopee)'].map(
    (name) => ({ name, tier: 'faang' })
  ),
  // IT Services, Product Engineering, BPO & Global Consulting (+1 / 0)
  ...['Robosoft Technologies', 'Winman Software', 'DesiCrew', 'TCS', 'Infosys', 'Wipro', 'HCLTech', 'Tech Mahindra', 'Cognizant', 'Accenture', 'Capgemini', 'LTIMindtree', 'Mphasis', 'Persistent Systems', 'Birlasoft', 'Hexaware', 'Coforge', 'Cyient', 'KPIT', 'Tata Elxsi', 'Virtusa', 'EPAM', 'Publicis Sapient', 'Nagarro', 'GlobalLogic', 'Deloitte', 'EY', 'PwC', 'KPMG', 'McKinsey', 'BCG', 'Bain', 'DXC Technology', 'Mindtree', 'Mu Sigma', 'Fractal Analytics', 'Genpact', 'EXL Service', 'WNS', 'Infosys BPM', 'Oracle Financial', 'Sonata Software', 'Zensar'].map(
    (name) => ({ name, tier: 'service' })
  ),
  // USA & Global Quant, FinTech & Investment Banks (+4 / -1)
  ...['Goldman Sachs', 'JPMorgan Chase', 'Morgan Stanley', 'Jane Street', 'Citadel', 'Two Sigma', 'DE Shaw', 'Tower Research', 'Barclays', 'Citi', 'HSBC', 'Deutsche Bank', 'Wells Fargo', 'American Express', 'Visa', 'Mastercard', 'PayPal', 'BlackRock', 'Bloomberg', 'Fidelity', 'Robinhood', 'Coinbase', 'SoFi', 'Adyen', 'Revolut', 'Monzo', 'Wise', 'Klarna', 'UBS', 'BNP Paribas', 'Société Générale', 'RBC', 'Macquarie Group', 'Bajaj Finserv', 'HDFC Tech', 'ICICI Tech', 'Kotak Tech', 'NatWest'].map(
    (name) => ({ name, tier: 'quantfin' })
  ),
  // USA, European, Japanese, Korean & Global Multinational Core / AgriTech / Aerospace / Pharma (+2 / -0.5)
  ...['Cargill', 'Boeing', 'Lockheed Martin', 'Northrop Grumman', 'RTX (Raytheon)', 'General Motors', 'Ford Motor', 'Caterpillar', 'John Deere', '3M', 'Procter & Gamble', 'Johnson & Johnson', 'Pfizer', 'Moderna', 'Medtronic', 'Walmart', 'Target', 'Costco', 'Nike', 'PepsiCo', 'Coca-Cola', 'Samsung', 'Sony', 'LG', 'Bosch', 'Siemens', 'Schneider Electric', 'Honeywell', 'GE', 'ABB', 'L&T', 'Tata Motors', 'Mahindra', 'Maruti Suzuki', 'Reliance Jio', 'Airtel', 'Texas Instruments', 'Broadcom', 'Micron', 'Arm Holdings', 'MediaTek', 'NXP', 'Ericsson', 'Nokia', 'ASML', 'Philips', 'AstraZeneca', 'Unilever', 'GSK', 'BAE Systems', 'Mercedes-Benz Tech', 'BMW Group', 'Volkswagen Group', 'Adidas', 'Allianz', 'Dassault Systèmes', 'Thales', 'Roche', 'Novartis', 'Toyota', 'Honda', 'Rakuten', 'Fujitsu', 'NEC', 'Hitachi', 'Panasonic', 'Nintendo', 'Hyundai', 'SK Hynix', 'TSMC', 'ASUS', 'Thomson Reuters', 'Ashok Leyland', 'Bharat Forge'].map(
    (name) => ({ name, tier: 'core' })
  ),
];

const COMPANY_TIERS = {
  faang: {
    patternLabel: 'Product Tech Pattern',
    difficulty: 'Hard',
    marksPerQuestion: 4,
    negativeMarks: 1,
    baseWeights: { google: 5, puzzle: 4, coding: 4, placement: 4, quant: 2 },
  },
  service: {
    patternLabel: 'Campus Placement (No Negative)',
    difficulty: 'Medium',
    marksPerQuestion: 1,
    negativeMarks: 0,
    baseWeights: { placement: 5, quant: 4, reasoning: 4, verbal: 3, coding: 3 },
  },
  quantfin: {
    patternLabel: 'Quant & FinTech Pattern',
    difficulty: 'Hard',
    marksPerQuestion: 4,
    negativeMarks: 1,
    baseWeights: { puzzle: 5, quant: 5, google: 4, coding: 3, reasoning: 3 },
  },
  core: {
    patternLabel: 'Core Tech & Aptitude Pattern',
    difficulty: 'Medium',
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    baseWeights: { placement: 4, quant: 4, reasoning: 4, coding: 4 },
  },
};

// Job-role specific question count & duration overrides for companies
const COMPANY_TRACKS = [
  {
    key: 'aptitude',
    label: 'Company Aptitude Exam',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 45, quantfin: 45, service: 60, core: 50 },
    timeByTier: { faang: 60, quantfin: 60, service: 60, core: 60 },
    weights: { quant: 5, puzzle: 5, reasoning: 4, placement: 3 },
  },
  {
    key: 'oa',
    label: 'Online Assessment (OA)',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 30, quantfin: 30, service: 45, core: 40 },
    timeByTier: { faang: 60, quantfin: 60, service: 60, core: 60 },
    weights: { coding: 5, google: 4, puzzle: 3, placement: 4 },
  },
  {
    key: 'sde',
    label: 'SDE-1 Hiring Test',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 30, quantfin: 30, service: 45, core: 40 },
    timeByTier: { faang: 60, quantfin: 60, service: 60, core: 60 },
    weights: { coding: 6, google: 4, gate: 2, placement: 3 },
  },
  {
    key: 'intern',
    label: 'Internship Screening Test',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 25, quantfin: 25, service: 40, core: 35 },
    timeByTier: { faang: 45, quantfin: 45, service: 45, core: 45 },
    weights: { coding: 4, quant: 4, puzzle: 4, placement: 4 },
  },
  {
    key: 'logical',
    label: 'Logical & Analytical Reasoning',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 30, quantfin: 30, service: 35, core: 30 },
    timeByTier: { faang: 45, quantfin: 45, service: 40, core: 40 },
    weights: { reasoning: 6, puzzle: 5, aptitude: 3 },
  },
  {
    key: 'quant',
    label: 'Quantitative Aptitude Round',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 30, quantfin: 35, service: 35, core: 30 },
    timeByTier: { faang: 45, quantfin: 45, service: 40, core: 40 },
    weights: { quant: 7, aptitude: 4, puzzle: 2 },
  },
  {
    key: 'dsa',
    label: 'Coding & DSA MCQ',
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    questionCountByTier: { faang: 30, quantfin: 30, service: 30, core: 30 },
    timeByTier: { faang: 45, quantfin: 45, service: 45, core: 45 },
    weights: { coding: 7, google: 4, gate: 3 },
  },
  {
    key: 'sql',
    label: 'SQL & Database Assessment',
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    questionCountByTier: { faang: 30, quantfin: 30, service: 30, core: 30 },
    timeByTier: { faang: 45, quantfin: 45, service: 40, core: 40 },
    weights: { sql: 7, coding: 5, gate: 2 },
  },
  {
    key: 'fullstack',
    label: 'Full-Stack / Web Tech Round',
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    questionCountByTier: { faang: 30, quantfin: 30, service: 30, core: 30 },
    timeByTier: { faang: 45, quantfin: 45, service: 45, core: 45 },
    weights: { web: 7, coding: 5, java: 3 },
  },
  {
    key: 'fullmock',
    label: 'Campus Placement Full Mock',
    category: 'placement',
    categoryLabel: 'Company Placement Tests',
    questionCountByTier: { faang: 50, quantfin: 50, service: 65, core: 60 },
    timeByTier: { faang: 60, quantfin: 60, service: 75, core: 60 },
    weights: { placement: 5, quant: 4, reasoning: 3, verbal: 3, coding: 3 },
  },
];

// Govt job roles with explicit role-based question count, duration & negative marking
const GOVT_POSTS = [
  // Railways (16) -> 100 Qs · 120 mins (2 hours) · +1 / -0.25
  ...['RRB Station Master (ASM)', 'RRB NTPC Graduate', 'RRB NTPC Undergraduate', 'RRB ALP (Loco Pilot)', 'RRB Technician Grade-I', 'RRB Technician Grade-III', 'RRB Group D', 'RRB Junior Engineer (JE)', 'RRB RPF Sub-Inspector', 'RRB RPF Constable', 'RRB Goods Guard', 'RRB Traffic Apprentice', 'RRB Senior Clerk', 'DMRC Station Controller', 'Mumbai Metro Maintainer', 'BMRC Station Operator'].map(
    (name) => ({ name, group: 'railways' })
  ),
  // SSC Graduate & Tier-I (9) -> 100 Qs · 60 mins (1 hour) · +2 / -0.50
  ...['SSC CGL Tier-I', 'SSC CGL Tier-II', 'SSC CHSL Tier-I', 'SSC MTS', 'SSC GD Constable', 'SSC Junior Engineer', 'SSC Stenographer', 'SSC Selection Post', 'Delhi Police Head Constable'].map(
    (name) => ({ name, group: 'ssc' })
  ),
  // SSC / Police SI (2) -> 100 Qs · 120 mins (2 hours) · +1 / -0.25
  ...['SSC CPO SI', 'Delhi Police Constable'].map((name) => ({
    name,
    group: 'ssc-si',
  })),
  // Banking Prelims (11) -> 100 Qs · 60 mins (1 hour) · +1 / -0.25
  ...['SBI PO Prelims', 'SBI Clerk Prelims', 'IBPS PO Prelims', 'IBPS Clerk Prelims', 'IBPS RRB PO Prelims', 'IBPS RRB Clerk', 'RBI Assistant Prelims', 'LIC AAO Prelims', 'LIC ADO', 'NIACL AO', 'IDBI Executive'].map(
    (name) => ({ name, group: 'banking-prelims' })
  ),
  // Banking / Regulatory Mains & Officers (8) -> 100 Qs · 120 mins (2 hours) · +1 / -0.25
  ...['SBI PO Mains', 'SBI CBO', 'IBPS PO Mains', 'IBPS SO IT Officer', 'RBI Grade B Phase-I', 'NABARD Grade A', 'SEBI Grade A', 'IRDAI Assistant Manager'].map(
    (name) => ({ name, group: 'banking-mains' })
  ),
  // UPSC & Defence (11) -> 100 Qs · 120 mins (2 hours) · +2 / -0.66
  ...['UPSC CSE Prelims GS-I', 'UPSC CSAT Paper-II', 'UPSC CDS (IMA/OTA)', 'UPSC NDA GAT', 'UPSC CAPF AC', 'UPSC EPFO EO/AO', 'UPSC IES General Studies', 'AFCAT', 'Indian Coast Guard Navik', 'Agniveer General Duty', 'Territorial Army Officer'].map(
    (name) => ({ name, group: 'upsc' })
  ),
  // GATE / Technical PSUs (14) -> GATE 65 Qs / 180 mins, PSU Scientist 80 Qs / 90 mins
  ...['GATE CS & IT', 'GATE Data Science & AI'].map((name) => ({
    name,
    group: 'gate',
  })),
  ...['ISRO Scientist/Engineer SC', 'DRDO CEPTAM STA-B', 'BARC OCES', 'NIC Scientist-B', 'NIELIT Scientific Assistant', 'AAI Junior Executive ATC', 'BEL Probationary Engineer', 'ONGC Graduate Trainee', 'IOCL Graduate Engineer', 'NTPC Executive Trainee', 'BHEL Engineer Trainee', 'SAIL Management Trainee'].map(
    (name) => ({ name, group: 'psu' })
  ),
  // State PSC, KEA, KPSC, Police & Teaching (42) -> 100 Qs · 120 mins (2 hours) · +1 / -0.25
  ...[
    'KPSC FDA (First Division Assistant)',
    'KPSC SDA (Second Division Assistant)',
    'KEA Village Accountant (VA)',
    'KPSC PDO (Panchayat Dev Officer)',
    'KEA Group C Non-Technical',
    'KPTCL AE / JE Recruitment',
    'Karnataka Police PSI / PC',
    'KARTET Paper-I & II',
    'KPSC KAS',
    'BPSC Combined Prelims', 'Bihar Daroga (SI)', 'Bihar SSC Inter Level', 'UPPSC PCS Prelims', 'UP Police SI', 'UPSSSC PET', 'UP Lekhpal', 'MPSC Rajyaseva', 'Maharashtra Talathi', 'RPSC RAS Prelims', 'Rajasthan Patwari', 'Rajasthan REET', 'WBCS Prelims', 'TNPSC Group 1', 'TNPSC Group 2', 'TNPSC Group 4', 'APPSC Group 1', 'TSPSC Group 2', 'GPSC Class 1-2', 'OPSC OAS', 'HPSC HCS', 'Haryana CET', 'UKPSC Prelims', 'JPSC Prelims', 'CGPSC Prelims', 'PPSC PCS', 'JKPSC KAS', 'Assam APSC', 'Kerala PSC Degree Level', 'CTET Paper-I', 'KVS PRT/TGT', 'NVS PGT', 'DSSSB General Paper',
  ].map((name) => ({ name, group: 'state' })),
];

const GOVT_GROUPS = {
  railways: {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'RRB Role Pattern (2 hrs · 100 Qs · -0.25)',
    difficulty: 'Medium',
    questionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    baseWeights: { railways: 6, 'govt-gk': 4, quant: 4, reasoning: 4 },
  },
  ssc: {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'SSC Tier-I Pattern (1 hr · 100 Qs · -0.50)',
    difficulty: 'Medium',
    questionCount: 100,
    timeLimitMinutes: 60,
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    baseWeights: { ssc: 6, quant: 4, reasoning: 4, 'govt-gk': 4, verbal: 2 },
  },
  'ssc-si': {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'Police / SI Pattern (2 hrs · 100 Qs · -0.25)',
    difficulty: 'Medium',
    questionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    baseWeights: { ssc: 5, quant: 4, reasoning: 4, 'govt-gk': 4 },
  },
  'banking-prelims': {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'SBI / IBPS Prelims (1 hr · 100 Qs · -0.25)',
    difficulty: 'Medium',
    questionCount: 100,
    timeLimitMinutes: 60,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    baseWeights: { banking: 6, quant: 4, reasoning: 4, verbal: 2 },
  },
  'banking-mains': {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'Banking Officer Mains (2 hrs · 100 Qs · -0.25)',
    difficulty: 'Hard',
    questionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    baseWeights: { banking: 6, quant: 5, reasoning: 5, 'govt-gk': 3 },
  },
  upsc: {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'UPSC / Defence Pattern (2 hrs · 100 Qs · -0.66)',
    difficulty: 'Hard',
    questionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 2,
    negativeMarks: 0.66,
    baseWeights: { upsc: 6, 'govt-gk': 6, railways: 2, quant: 2 },
  },
  gate: {
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    patternLabel: 'GATE Pattern (3 hrs · 65 Qs · -0.66)',
    difficulty: 'Hard',
    questionCount: 65,
    timeLimitMinutes: 180,
    marksPerQuestion: 2,
    negativeMarks: 0.66,
    baseWeights: { gate: 6, coding: 6, puzzle: 2, quant: 2 },
  },
  psu: {
    category: 'coding',
    categoryLabel: 'Coding & Technical MCQs',
    patternLabel: 'PSU Scientist / Engg (90 min · 80 Qs · -0.33)',
    difficulty: 'Hard',
    questionCount: 80,
    timeLimitMinutes: 90,
    marksPerQuestion: 1,
    negativeMarks: 0.33,
    baseWeights: { gate: 6, coding: 6, quant: 3, reasoning: 2 },
  },
  state: {
    category: 'govt',
    categoryLabel: 'Government Exams',
    patternLabel: 'State PSC & Govt (2 hrs · 100 Qs · -0.25)',
    difficulty: 'Medium',
    questionCount: 100,
    timeLimitMinutes: 120,
    marksPerQuestion: 1,
    negativeMarks: 0.25,
    baseWeights: { 'govt-gk': 5, ssc: 3, quant: 4, reasoning: 4, railways: 3 },
  },
};

const GOVT_TRACKS = [
  { key: 'cbt', label: 'Full Mock Exam', isFullRole: true, weights: {} },
  { key: 'shift1', label: 'Shift-1 Practice Paper', isFullRole: true, weights: {} },
  { key: 'shift2', label: 'Shift-2 Practice Paper', isFullRole: true, weights: {} },
  { key: 'prev', label: 'Previous Pattern Full Paper', isFullRole: true, weights: {} },
  { key: 'rev', label: 'High-Yield Full Revision Test', isFullRole: true, weights: {} },
  { key: 'quant', label: 'Quantitative & Speed Math Sectional', isFullRole: false, count: 35, mins: 30, weights: { quant: 6, aptitude: 4 } },
  { key: 'reason', label: 'Reasoning Ability Sectional', isFullRole: false, count: 35, mins: 30, weights: { reasoning: 6, aptitude: 3 } },
  { key: 'gk', label: 'General Awareness & GK Sectional', isFullRole: false, count: 40, mins: 25, weights: { 'govt-gk': 6, railways: 3, upsc: 3 } },
  { key: 'science', label: 'General Science & Polity Sectional', isFullRole: false, count: 30, mins: 25, weights: { 'govt-gk': 6, ssc: 3 } },
  { key: 'speed', label: '25-Min Speed Accuracy Booster', isFullRole: false, count: 25, mins: 25, weights: { quant: 3, reasoning: 3 } },
];

const SKILL_TOPICS = [
  { name: 'Percentages & Profit Loss', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 6, aptitude: 5 } },
  { name: 'Time, Work & Cisterns', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 6, aptitude: 5 } },
  { name: 'Trains, Boats & Speed Math', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 6, railways: 3, aptitude: 4 } },
  { name: 'Compound & Simple Interest', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 6, banking: 3, aptitude: 4 } },
  { name: 'Probability & Combinatorics', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 5, puzzle: 4, google: 3 } },
  { name: 'Number & Letter Series', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { reasoning: 6, aptitude: 5 } },
  { name: 'Syllogisms & Seating Logic', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { reasoning: 6, banking: 4 } },
  { name: 'Clocks, Calendars & Directions', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { reasoning: 6, aptitude: 5 } },
  { name: 'Blood Relations & Coding-Decoding', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { reasoning: 6, aptitude: 5 } },
  { name: 'Verbal Grammar & Vocabulary', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { verbal: 7, aptitude: 4 } },
  { name: 'Data Sufficiency & DI', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 5, banking: 4, puzzle: 3 } },
  { name: 'Analytical Brainteasers', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { puzzle: 7, google: 5, reasoning: 3 } },
  { name: 'Python & Output Tracing', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { coding: 7, google: 3 } },
  { name: 'JavaScript & Async Event Loop', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { web: 7, coding: 5 } },
  { name: 'Java OOP & String Pool', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { java: 7, coding: 5 } },
  { name: 'C++ Pointers & Memory', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { coding: 7, placement: 4 } },
  { name: 'SQL Queries & Window Functions', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { sql: 7, coding: 5 } },
  { name: 'DSA: Trees, Graphs & DP', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { coding: 7, google: 5, gate: 4 } },
  { name: 'Stacks, Heaps & Hashing', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { coding: 6, google: 4, gate: 4 } },
  { name: 'Operating Systems & Concurrency', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { gate: 6, coding: 5 } },
  { name: 'Computer Networks & HTTP', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { gate: 6, web: 4, coding: 4 } },
  { name: 'System Design & Consistent Hashing', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { google: 6, coding: 6 } },
  { name: 'React & Modern Frontend', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { web: 7, coding: 5 } },
  { name: 'Binary Search & Sliding Window', category: 'coding', categoryLabel: 'Coding & Technical MCQs', weights: { coding: 6, google: 5 } },
  { name: 'Number Theory & Remainders', category: 'aptitude', categoryLabel: 'Aptitude & Reasoning', weights: { quant: 6, google: 4, ssc: 3 } },
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function mergeWeights(base, extra) {
  const out = { ...base };
  Object.entries(extra).forEach(([k, v]) => {
    out[k] = (out[k] || 0) + v;
  });
  return out;
}

function buildExamDirectory() {
  const list = [];

  // 1. 160 Companies x 10 Job Tracks x 4 Sets = 6,400 Company & Coding Exams
  for (const company of COMPANY_LIST) {
    const tierCfg = COMPANY_TIERS[company.tier];
    const orgSlug = slugify(company.name);

    for (const track of COMPANY_TRACKS) {
      const weights = mergeWeights(tierCfg.baseWeights, track.weights);
      const qCount = track.questionCountByTier[company.tier];
      const mins = track.timeByTier[company.tier];

      for (let setNum = 1; setNum <= 4; setNum += 1) {
        const title = `${company.name} — ${track.label} (Set ${setNum})`;
        const tags = [
          company.name,
          track.label.split(' ')[0],
          tierCfg.negativeMarks > 0
            ? `+${tierCfg.marksPerQuestion} / -${tierCfg.negativeMarks}`
            : 'No Negative',
        ];
        list.push({
          id: `dir-co-${orgSlug}-${track.key}-s${setNum}`,
          isDirectoryExam: true,
          org: company.name,
          title,
          category: track.category,
          categoryLabel: track.categoryLabel,
          patternLabel: `${company.name} · ${tierCfg.patternLabel}`,
          difficulty: tierCfg.difficulty,
          questionCount: qCount,
          timeLimitMinutes: mins,
          marksPerQuestion: tierCfg.marksPerQuestion,
          negativeMarks: tierCfg.negativeMarks,
          tags,
          domainWeights: weights,
          description: `${company.name} ${track.label} (Set ${setNum}) calibrated with ${qCount} questions, ${mins} minutes, and ${
            tierCfg.negativeMarks > 0
              ? `+${tierCfg.marksPerQuestion} / -${tierCfg.negativeMarks}`
              : `+${tierCfg.marksPerQuestion} / 0`
          } marking.`,
          searchText: `${company.name} ${track.label} set ${setNum} ${track.categoryLabel} ${tierCfg.patternLabel}`.toLowerCase(),
        });
      }
    }
  }

  // 2. 105 Govt Job Roles x 10 Tracks x 5 Shifts = 5,250 Govt & PSU Exams
  for (const post of GOVT_POSTS) {
    const grp = GOVT_GROUPS[post.group];
    const postSlug = slugify(post.name);

    for (const track of GOVT_TRACKS) {
      const weights = mergeWeights(grp.baseWeights, track.weights);
      const qCount = track.isFullRole ? grp.questionCount : track.count;
      const mins = track.isFullRole ? grp.timeLimitMinutes : track.mins;

      for (let edition = 1; edition <= 5; edition += 1) {
        const title = `${post.name} — ${track.label} #${edition}`;
        const tags = [
          post.name.split(' ')[0],
          grp.negativeMarks > 0
            ? `+${grp.marksPerQuestion} / -${grp.negativeMarks}`
            : 'No Negative',
          `${mins}m · ${qCount}Q`,
        ];
        list.push({
          id: `dir-gov-${postSlug}-${track.key}-e${edition}`,
          isDirectoryExam: true,
          org: post.name,
          title,
          category: grp.category,
          categoryLabel: grp.categoryLabel,
          patternLabel: grp.patternLabel,
          difficulty: grp.difficulty,
          questionCount: qCount,
          timeLimitMinutes: mins,
          marksPerQuestion: grp.marksPerQuestion,
          negativeMarks: grp.negativeMarks,
          tags,
          domainWeights: weights,
          description: `${post.name} ${track.label} (#${edition}) following role pattern: ${qCount} questions in ${mins} minutes with +${grp.marksPerQuestion} / -${grp.negativeMarks} marking.`,
          searchText: `${post.name} ${track.label} edition ${edition} ${grp.patternLabel} ${grp.categoryLabel} govt government`.toLowerCase(),
        });
      }
    }
  }

  // 3. 25 Skill Topics x 16 Drills = 400 Aptitude & Coding Drills
  const DIFF_LEVELS = [
    { diff: 'Easy', count: 20, mins: 20, pos: 1, neg: 0.25 },
    { diff: 'Medium', count: 30, mins: 30, pos: 2, neg: 0.5 },
    { diff: 'Hard', count: 40, mins: 45, pos: 4, neg: 1 },
    { diff: 'Medium', count: 25, mins: 25, pos: 1, neg: 0 },
  ];

  for (const topic of SKILL_TOPICS) {
    const topicSlug = slugify(topic.name);
    for (let i = 1; i <= 16; i += 1) {
      const cfg = DIFF_LEVELS[(i - 1) % DIFF_LEVELS.length];
      const title = `${topic.name} — Practice Drill #${i}`;
      list.push({
        id: `dir-skill-${topicSlug}-d${i}`,
        isDirectoryExam: true,
        org: topic.name,
        title,
        category: topic.category,
        categoryLabel: topic.categoryLabel,
        patternLabel: `${cfg.diff} Skill Drill`,
        difficulty: cfg.diff,
        questionCount: cfg.count,
        timeLimitMinutes: cfg.mins,
        marksPerQuestion: cfg.pos,
        negativeMarks: cfg.neg,
        tags: [topic.name.split(' ')[0], cfg.diff, cfg.neg > 0 ? `-${cfg.neg}` : 'No Negative'],
        domainWeights: topic.weights,
        description: `Focused ${cfg.diff.toLowerCase()} drill for ${topic.name} (${cfg.count} questions, ${cfg.mins} mins) with freshly randomized variations.`,
        searchText: `${topic.name} drill ${i} ${topic.categoryLabel} ${cfg.diff}`.toLowerCase(),
      });
    }
  }

  return list;
}

export const EXAM_DIRECTORY = buildExamDirectory();
export const EXAM_DIRECTORY_MAP = Object.fromEntries(
  EXAM_DIRECTORY.map((entry) => [entry.id, entry])
);
