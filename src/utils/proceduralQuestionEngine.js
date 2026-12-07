function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function buildUniqueOptions(correctStr, candidateDistractors) {
  const seen = new Set([correctStr]);
  const distractors = [];

  for (const cand of candidateDistractors) {
    if (cand && !seen.has(cand)) {
      seen.add(cand);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }

  let fallbackCounter = 1;
  while (distractors.length < 3) {
    const fallback = `${correctStr} (${fallbackCounter})`;
    if (!seen.has(fallback)) {
      seen.add(fallback);
      distractors.push(fallback);
    }
    fallbackCounter += 1;
  }

  const all = shuffleArray([correctStr, ...distractors]);
  return {
    options: all,
    correctOptionIndex: all.indexOf(correctStr),
  };
}

let uidCounter = 0;

function makeUid(prefix) {
  uidCounter += 1;
  return `proc-${prefix}-${uidCounter}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

// 1. Profit & Loss
function genProfitLoss() {
  const pairs = [
    [40, 25, 5],
    [50, 20, 20],
    [60, 25, 20],
    [20, 10, 8],
    [30, 10, 17],
    [50, 30, 5],
    [40, 15, 19],
    [25, 12, 10],
    [60, 35, 4],
    [20, 25, -10],
    [25, 36, -20],
    [10, 20, -12],
    [30, 30, -9],
    [15, 20, -8],
    [50, 40, -10],
  ];
  const [markup, discount, net] = randChoice(pairs);
  const mp = 100 + markup;
  const sp = 100 + net;
  const absNet = Math.abs(net);
  const kind = net > 0 ? 'Profit' : 'Loss';
  const oppKind = net > 0 ? 'Loss' : 'Profit';
  const correct = `${absNet}% ${kind}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${absNet + 5}% ${kind}`,
    `${Math.max(2, absNet - 3)}% ${kind}`,
    `${absNet}% ${oppKind}`,
    `${absNet + 10}% ${kind}`,
  ]);

  return {
    id: makeUid('pl'),
    type: 'mcq',
    topic: 'Profit & Loss',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways', 'aptitude', 'placement'],
    question: `A trader marks an item ${markup}% above its cost price and offers a ${discount}% discount on the marked price. Find the net profit or loss percentage.`,
    options,
    correctOptionIndex,
    hint: 'Assume Cost Price (CP) = ₹100, compute Marked Price, and apply the discount.',
    steps: [
      `Let Cost Price (CP) = ₹100.`,
      `Marked Price (MP) = 100 + ${markup} = ₹${mp}.`,
      `Discount = ${discount}% of ${mp} = ₹${mp - sp}.`,
      `Selling Price (SP) = ${mp} - ${mp - sp} = ₹${sp}.`,
      `Net change = ${sp - 100}%, which is ${absNet}% ${kind}.`,
    ],
    proTip: `Successive % Formula: a + b + (ab)/100 = +${markup} - ${discount} + (${markup} × -${discount})/100 = ${net}%.`,
  };
}

// 2. Time & Work
function genTimeAndWork() {
  const pairs = [
    [10, 15, 30],
    [12, 15, 60],
    [12, 20, 60],
    [15, 20, 60],
    [12, 24, 24],
    [15, 30, 30],
    [20, 30, 60],
    [16, 24, 48],
    [18, 36, 36],
  ];
  const [aDays, bDays, totalWork] = randChoice(pairs);
  const rateA = totalWork / aDays;
  const rateB = totalWork / bDays;
  const combined = rateA + rateB;
  const maxSafeDays = Math.max(2, Math.floor((totalWork - 1) / combined));
  const daysTogether = randInt(2, maxSafeDays);
  const workDone = daysTogether * combined;
  const remaining = totalWork - workDone;
  const g = gcd(remaining, totalWork);
  const num = remaining / g;
  const den = totalWork / g;
  const correct = `${num}/${den}`;

  const gDone = gcd(workDone, totalWork);
  const doneStr = `${workDone / gDone}/${totalWork / gDone}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    doneStr,
    `${Math.max(1, num - 1)}/${den}`,
    `${num + 1}/${den}`,
    `${num}/${den + 1}`,
  ]);

  return {
    id: makeUid('tw'),
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways', 'aptitude', 'banking', 'placement'],
    question: `A can finish a task in ${aDays} days and B can finish it in ${bDays} days. If both work together for ${daysTogether} days, what fraction of the task remains incomplete?`,
    options,
    correctOptionIndex,
    hint: `Take LCM(${aDays}, ${bDays}) = ${totalWork} units as the total work.`,
    steps: [
      `Total Work = LCM(${aDays}, ${bDays}) = ${totalWork} units.`,
      `A's efficiency = ${rateA} units/day; B's efficiency = ${rateB} units/day.`,
      `Together = ${combined} units/day. In ${daysTogether} days they complete ${workDone} units.`,
      `Remaining work = ${totalWork} - ${workDone} = ${remaining} units.`,
      `Fraction remaining = ${remaining}/${totalWork} = ${correct}.`,
    ],
    proTip:
      'Always convert days into LCM work units first—subtracting integer units is faster and less error-prone than fraction arithmetic.',
  };
}

// 3. Pipes & Cisterns
function genPipesAndCisterns() {
  const pairs = [
    [10, 15, 30],
    [12, 18, 36],
    [15, 20, 60],
    [8, 12, 24],
    [10, 20, 20],
    [12, 24, 24],
    [15, 30, 30],
    [20, 30, 60],
    [6, 10, 15],
    [9, 18, 18],
    [12, 36, 18],
  ];
  const [fillH, emptyH, ansH] = randChoice(pairs);
  const correct = `${ansH} hours`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${ansH - 6} hours`,
    `${ansH + 6} hours`,
    `${fillH + emptyH} hours`,
    `${Math.max(4, ansH - 4)} hours`,
  ]);

  return {
    id: makeUid('pipe'),
    type: 'mcq',
    topic: 'Pipes & Cisterns',
    difficulty: 'Medium',
    domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking'],
    question: `An inlet pipe fills a cistern in ${fillH} hours, whereas an outlet pipe empties the full cistern in ${emptyH} hours. If both are opened together in an empty cistern, in how many hours will it fill completely?`,
    options,
    correctOptionIndex,
    hint: 'Compute net hourly rate by subtracting the outlet rate from the inlet rate.',
    steps: [
      `Inlet fills 1/${fillH} per hour; outlet empties 1/${emptyH} per hour.`,
      `Net rate = 1/${fillH} - 1/${emptyH} = (${emptyH} - ${fillH}) / (${fillH} × ${emptyH}).`,
      `Time to fill = (${fillH} × ${emptyH}) / (${emptyH} - ${fillH}) = ${ansH} hours.`,
    ],
    proTip: `Direct Formula: Net Time = (A × B) / (B - A) = (${fillH} × ${emptyH}) / ${emptyH - fillH} = ${ansH} hours.`,
  };
}

// 4. Compound vs Simple Interest Difference
function genCompoundDiff() {
  const principals = [2000, 4000, 8000, 10000, 12000, 16000, 20000];
  const rates = [5, 10, 20];
  const p = randChoice(principals);
  const r = randChoice(rates);
  const diff = (p * r * r) / 10000;
  const correct = `₹${diff.toLocaleString('en-IN')}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `₹${(diff * 2).toLocaleString('en-IN')}`,
    `₹${Math.max(5, Math.round(diff / 2)).toLocaleString('en-IN')}`,
    `₹${(diff + r * 4).toLocaleString('en-IN')}`,
    `₹${(diff + 40).toLocaleString('en-IN')}`,
  ]);

  return {
    id: makeUid('ci'),
    type: 'mcq',
    topic: 'Compound Interest',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'],
    question: `Find the difference between Compound Interest and Simple Interest on ₹${p.toLocaleString(
      'en-IN'
    )} at ${r}% per annum for 2 years, compounded annually.`,
    options,
    correctOptionIndex,
    hint: 'For 2 years, CI exceeds SI solely by the interest earned on Year 1’s simple interest.',
    steps: [
      `Year 1 interest = ${r}% of ₹${p.toLocaleString('en-IN')} = ₹${((p * r) / 100).toLocaleString(
        'en-IN'
      )}.`,
      `Extra interest in Year 2 = ${r}% of Year 1 interest = ${r}% of ₹${(
        (p * r) /
        100
      ).toLocaleString('en-IN')} = ₹${diff}.`,
      `Thus, CI − SI = ₹${diff}.`,
    ],
    proTip: `2-Year CI–SI Shortcut: P × (R/100)² = ${p} × (${r}/100)² = ₹${diff} in one step.`,
  };
}

// 5. Trains Crossing Opposite Directions
function genTrainsCrossing() {
  const configs = [
    [15, 30, 24],
    [20, 42, 30],
    [25, 50, 40],
    [30, 60, 48],
    [35, 72, 54],
    [40, 80, 64],
  ];
  const [relMs, s1, s2] = randChoice(configs);
  const timeSec = randChoice([8, 10, 12, 14, 15, 16, 18]);
  const totalLen = relMs * timeSec;
  const len1 = Math.floor((totalLen * 0.45) / 10) * 10;
  const len2 = totalLen - len1;
  const correct = `${timeSec} seconds`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${timeSec - 2} seconds`,
    `${timeSec + 3} seconds`,
    `${timeSec + 6} seconds`,
    `${Math.max(4, timeSec - 4)} seconds`,
  ]);

  return {
    id: makeUid('train'),
    type: 'mcq',
    topic: 'Trains & Relative Speed',
    difficulty: 'Medium',
    domains: ['railways', 'quant', 'ssc', 'aptitude', 'placement'],
    question: `Two trains measuring ${len1} m and ${len2} m travel on parallel tracks in opposite directions at ${s1} km/h and ${s2} km/h respectively. How many seconds will they take to cross each other completely?`,
    options,
    correctOptionIndex,
    hint: 'Add both train lengths for total distance and add both speeds for opposite-direction relative speed.',
    steps: [
      `Total distance = ${len1} + ${len2} = ${totalLen} m.`,
      `Relative speed = ${s1} + ${s2} = ${s1 + s2} km/h.`,
      `Convert to m/s: ${s1 + s2} × (5/18) = ${relMs} m/s.`,
      `Time = ${totalLen} / ${relMs} = ${timeSec} seconds.`,
    ],
    proTip: 'Convert km/h to m/s quickly using 18 km/h = 5 m/s.',
  };
}

// 6. Boats & Streams
function genBoatsAndStreams() {
  const configs = [
    [10, 6, 30],
    [12, 8, 24],
    [14, 6, 42],
    [16, 8, 16],
    [18, 12, 36],
    [20, 12, 60],
    [15, 5, 15],
  ];
  const [downSpd, upSpd, dist] = randChoice(configs);
  const tDown = dist / downSpd;
  const tUp = dist / upSpd;
  const askStream = Math.random() > 0.5;
  const ans = askStream ? (downSpd - upSpd) / 2 : (downSpd + upSpd) / 2;
  const correct = `${ans} km/h`;

  const other = askStream ? (downSpd + upSpd) / 2 : (downSpd - upSpd) / 2;
  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${other} km/h`,
    `${ans + 1.5} km/h`,
    `${Math.max(1, ans - 1)} km/h`,
    `${ans + 3} km/h`,
  ]);

  const targetText = askStream ? 'speed of the stream' : 'speed of the boat in still water';
  const formulaNote = askStream ? '(u - v) / 2' : '(u + v) / 2';

  return {
    id: makeUid('boat'),
    type: 'mcq',
    topic: 'Boats & Streams',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'],
    question: `A boat travels ${dist} km downstream in ${tDown} hour${
      tDown > 1 ? 's' : ''
    } and returns the same ${dist} km upstream in ${tUp} hours. What is the ${targetText}?`,
    options,
    correctOptionIndex,
    hint: `Find downstream speed u = ${dist}/${tDown} and upstream speed v = ${dist}/${tUp}, then apply ${formulaNote}.`,
    steps: [
      `Downstream speed (u) = ${dist} / ${tDown} = ${downSpd} km/h.`,
      `Upstream speed (v) = ${dist} / ${tUp} = ${upSpd} km/h.`,
      `Required ${targetText} = ${formulaNote} = ${ans} km/h.`,
    ],
    proTip:
      'Downstream = Boat + Stream; Upstream = Boat − Stream. Average them for Boat speed, halve their difference for Stream speed.',
  };
}

// 7. Algebra Identity
function genAlgebraIdentity() {
  const k = randInt(3, 10);
  const askCube = Math.random() > 0.4;
  const ans = askCube ? k * k * k - 3 * k : k * k - 2;
  const expr = askCube ? 'x³ + (1 / x³)' : 'x² + (1 / x²)';
  const correct = String(ans);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(askCube ? k * k * k : k * k),
    String(askCube ? k * k * k + 3 * k : k * k + 2),
    String(ans + (askCube ? 6 : 4)),
    String(Math.max(2, ans - 4)),
  ]);

  return {
    id: makeUid('alg'),
    type: 'mcq',
    topic: 'Algebra',
    difficulty: 'Medium',
    domains: ['quant', 'ssc', 'railways', 'google', 'placement'],
    question: `If x + (1 / x) = ${k}, find the value of ${expr}.`,
    options,
    correctOptionIndex,
    hint: askCube
      ? 'Use (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x).'
      : 'Square both sides using (x + 1/x)² = x² + 1/x² + 2.',
    steps: askCube
      ? [
          `Cube both sides: (x + 1/x)³ = ${k}³ = ${k * k * k}.`,
          `Expand: x³ + 1/x³ + 3(x + 1/x) = ${k * k * k}.`,
          `x³ + 1/x³ = ${k * k * k} - 3(${k}) = ${ans}.`,
        ]
      : [
          `Square both sides: (x + 1/x)² = ${k}² = ${k * k}.`,
          `Expand: x² + 1/x² + 2 = ${k * k}.`,
          `x² + 1/x² = ${k * k} - 2 = ${ans}.`,
        ],
    proTip: askCube
      ? `Identity: x + 1/x = k ⇒ x³ + 1/x³ = k³ − 3k.`
      : `Identity: x + 1/x = k ⇒ x² + 1/x² = k² − 2.`,
  };
}

// 8. Number Series
function genNumberSeries() {
  const start = randInt(3, 12);
  const mult = randChoice([2, 3]);
  const offset = randChoice([-3, -2, -1, 1, 2, 3, 4]);
  const terms = [start];
  for (let i = 0; i < 5; i += 1) {
    terms.push(terms[terms.length - 1] * mult + offset);
  }
  const ans = terms[5];
  const shown = terms.slice(0, 5).join(', ');
  const correct = String(ans);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(ans - 2),
    String(ans + 2),
    String(ans + mult * 2),
    String(ans - 4),
  ]);

  const offsetStr = offset > 0 ? `+ ${offset}` : `- ${Math.abs(offset)}`;

  return {
    id: makeUid('series'),
    type: 'mcq',
    topic: 'Number Series',
    difficulty: 'Easy',
    domains: ['reasoning', 'ssc', 'railways', 'aptitude', 'placement'],
    question: `Find the missing number in the series: ${shown}, ?`,
    options,
    correctOptionIndex,
    hint: `Check how each term transforms by multiplying by ${mult} and adjusting by a constant.`,
    steps: [
      `Observe the rule: Next Term = (Previous Term × ${mult}) ${offsetStr}.`,
      `Verify on earlier terms: ${terms[0]} × ${mult} ${offsetStr} = ${terms[1]}, ${terms[1]} × ${mult} ${offsetStr} = ${terms[2]}.`,
      `Apply to ${terms[4]}: (${terms[4]} × ${mult}) ${offsetStr} = ${ans}.`,
    ],
    proTip: `Check unit digits quickly: ${terms[4] % 10} × ${mult} ${offsetStr} gives the last digit of the answer!`,
  };
}

// 9. Clock Angle
function genClockAngle() {
  const hour = randInt(1, 11);
  const minute = randChoice([10, 20, 30, 40, 50]);
  const rawAngle = Math.abs(30 * hour - 5.5 * minute);
  const ans = Math.min(rawAngle, 360 - rawAngle);
  const minStr = String(minute).padStart(2, '0');
  const correct = `${ans}°`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${ans + 15}°`,
    `${Math.max(5, ans - 15)}°`,
    `${ans + 30}°`,
    `${Math.abs(30 * hour - 6 * minute)}°`,
  ]);

  return {
    id: makeUid('clock'),
    type: 'mcq',
    topic: 'Clocks',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'placement'],
    question: `What is the smaller angle between the hour hand and minute hand of a standard analog clock at ${hour}:${minStr}?`,
    options,
    correctOptionIndex,
    hint: 'Remember the hour hand advances 0.5° every minute, not just on whole hours.',
    steps: [
      `Minute hand position = ${minute} × 6° = ${minute * 6}° from 12.`,
      `Hour hand position = (${hour} × 30°) + (${minute} × 0.5°) = ${hour * 30 + minute * 0.5}° from 12.`,
      `Angle = |${hour * 30 + minute * 0.5}° − ${minute * 6}°| = ${rawAngle}°${
        ans !== rawAngle ? ` (smaller angle = 360° − ${rawAngle}° = ${ans}°)` : ''
      }.`,
    ],
    proTip: `Universal Formula: θ = |30H − 5.5M| = |30(${hour}) − 5.5(${minute})| = ${rawAngle}°.`,
  };
}

// 10. Venn Diagram Two Sets
function genVennTwoSets() {
  const onlyA = randInt(10, 26);
  const onlyB = randInt(10, 24);
  const both = randInt(5, 16);
  const neither = randInt(3, 12);
  const total = onlyA + onlyB + both + neither;
  const setA = onlyA + both;
  const setB = onlyB + both;
  const correct = String(both);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(Math.max(1, both - 2)),
    String(both + 2),
    String(both + 4),
    String(both + neither),
  ]);

  return {
    id: makeUid('venn'),
    type: 'mcq',
    topic: 'Set Theory & Venn Diagrams',
    difficulty: 'Easy',
    domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'],
    question: `In a cohort of ${total} candidates, ${setA} know Python, ${setB} know SQL, and ${neither} know neither skill. How many candidates know BOTH Python and SQL?`,
    options,
    correctOptionIndex,
    hint: 'Subtract those who know neither from the total first, then apply |A ∪ B| = |A| + |B| − |A ∩ B|.',
    steps: [
      `Candidates knowing at least one skill = ${total} − ${neither} = ${total - neither}.`,
      `By Inclusion-Exclusion: ${total - neither} = ${setA} + ${setB} − Both.`,
      `Both = ${setA + setB} − ${total - neither} = ${both}.`,
    ],
    proTip: `One-line Shortcut: Both = (${setA} + ${setB} + ${neither}) − ${total} = ${both}.`,
  };
}

// 11. HCF & LCM
function genHcfLcm() {
  const hcf = randChoice([4, 6, 8, 9, 12, 15, 18]);
  const [m1, m2] = randChoice([
    [2, 3],
    [3, 4],
    [3, 5],
    [4, 5],
    [5, 6],
    [2, 5],
  ]);
  const num1 = hcf * m1;
  const num2 = hcf * m2;
  const lcm = hcf * m1 * m2;
  const correct = String(num2);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(num2 + hcf),
    String(Math.max(hcf, num2 - hcf)),
    String(num1 + hcf),
    String(num2 * 2),
  ]);

  return {
    id: makeUid('hcflcm'),
    type: 'mcq',
    topic: 'HCF & LCM',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways'],
    question: `The HCF and LCM of two positive integers are ${hcf} and ${lcm} respectively. If one of the integers is ${num1}, what is the other integer?`,
    options,
    correctOptionIndex,
    hint: 'Use the property: First Number × Second Number = HCF × LCM.',
    steps: [
      `We know that Product of two numbers = HCF × LCM.`,
      `${num1} × Second Number = ${hcf} × ${lcm}.`,
      `Second Number = (${hcf} × ${lcm}) / ${num1} = ${num2}.`,
    ],
    proTip: `Simplify (${hcf}/${num1}) = 1/${m1} first, then divide ${lcm} / ${m1} = ${num2}.`,
  };
}

// 12. Coding-Decoding
function genCodingDecoding() {
  const words = [
    'MIND',
    'CODE',
    'BANK',
    'RAIL',
    'WORK',
    'TASK',
    'GROW',
    'TECH',
    'DATA',
    'FAST',
  ];
  const [w1, w2] = shuffleArray(words).slice(0, 2);
  const shifts = randChoice([
    [1, 2, 3, 4],
    [2, 2, 2, 2],
    [1, 3, 5, 7],
    [2, 3, 4, 5],
  ]);

  const encode = (word) =>
    word
      .split('')
      .map((ch, i) => {
        const idx = ch.charCodeAt(0) - 65;
        return String.fromCharCode(65 + ((idx + shifts[i]) % 26));
      })
      .join('');

  const c1 = encode(w1);
  const c2 = encode(w2);

  const mutateOneChar = (str, pos, delta) => {
    const arr = str.split('');
    const idx = arr[pos].charCodeAt(0) - 65;
    arr[pos] = String.fromCharCode(65 + ((idx + delta + 26) % 26));
    return arr.join('');
  };

  const { options, correctOptionIndex } = buildUniqueOptions(c2, [
    mutateOneChar(c2, 3, 1),
    mutateOneChar(c2, 1, -1),
    mutateOneChar(c2, 0, 1),
    mutateOneChar(c2, 2, 2),
  ]);

  return {
    id: makeUid('coddec'),
    type: 'mcq',
    topic: 'Coding-Decoding',
    difficulty: 'Easy',
    domains: ['reasoning', 'placement', 'railways', 'aptitude', 'ssc'],
    question: `In a certain code language, ${w1} is written as ${c1}. Following the exact same pattern, how will ${w2} be written?`,
    options,
    correctOptionIndex,
    hint: `Check the alphabetical position shift for each of the 4 letters from ${w1} to ${c1}.`,
    steps: [
      `Compare letter-by-letter shifts from ${w1} to ${c1}: +${shifts.join(', +')}.`,
      `Apply shifts (+${shifts.join(', +')}) to each letter of ${w2} (wrapping around Z→A if needed).`,
      `Encoded result = ${c2}.`,
    ],
    proTip: `Check just the first and last letter shifts (${w2[0]}→${c2[0]}, ${w2[3]}→${c2[3]}) to spot the right option fast.`,
  };
}

// 13. Modular Arithmetic
function genModularExponent() {
  const n = randChoice([5, 6, 7, 8, 9, 11, 13]);
  const base = n + 1;
  const exp = randChoice([75, 100, 128, 250, 365]);
  const correct = '1';

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    '0',
    '2',
    String(n - 1),
    String(Math.max(3, Math.floor(n / 2))),
  ]);

  return {
    id: makeUid('mod'),
    type: 'mcq',
    topic: 'Number Theory & Remainders',
    difficulty: 'Medium',
    domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'],
    question: `What is the remainder when ${base}^${exp} is divided by ${n}?`,
    options,
    correctOptionIndex,
    hint: `Rewrite ${base} as (${n} + 1) and check the remainder of a single power first.`,
    steps: [
      `Since ${base} = ${n} + 1, ${base} ≡ 1 (mod ${n}).`,
      `Raising both sides to the ${exp}th power: ${base}^${exp} ≡ 1^${exp} ≡ 1 (mod ${n}).`,
      `Thus, the remainder is 1.`,
    ],
    proTip: `Any power of (n + 1) divided by n always leaves remainder 1!`,
  };
}

// 14. Dynamic Python Sliding Window Code
function genPythonSlidingWindow() {
  const nums = Array.from({ length: 6 }, () => randInt(-3, 8));
  const k = randChoice([2, 3]);
  let best = -Infinity;
  const windows = [];
  for (let i = 0; i <= nums.length - k; i += 1) {
    const slice = nums.slice(i, i + k);
    const sum = slice.reduce((acc, v) => acc + v, 0);
    windows.push({ slice, sum });
    if (sum > best) best = sum;
  }
  const correct = String(best);
  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(best - 2),
    String(best + 2),
    String(windows[0].sum === best ? best - 1 : windows[0].sum),
    String(best + 4),
  ]);

  return {
    id: makeUid('pysw'),
    type: 'code',
    topic: 'Sliding Window',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement'],
    question: 'What integer value does this Python sliding window function print?',
    codeSnippet: {
      language: 'python',
      code: `def max_window_sum(nums, k):
    curr = sum(nums[:k])
    best = curr
    for i in range(k, len(nums)):
        curr += nums[i] - nums[i - k]
        best = max(best, curr)
    return best

print(max_window_sum([${nums.join(', ')}], ${k}))`,
      testCase: `Input: nums = [${nums.join(', ')}], k = ${k}`,
    },
    options,
    correctOptionIndex,
    hint: `Evaluate every contiguous subarray of length ${k} and find the largest sum.`,
    steps: windows
      .map(
        (w, i) =>
          `Window ${i + 1} [${w.slice.join(', ')}]: sum = ${w.sum}.`
      )
      .concat([`Maximum across all windows = ${best}.`]),
    proTip:
      'For small tracing inputs, scanning all contiguous k-length subarrays directly is faster than updating curr step-by-step.',
  };
}

// 15. Dynamic C++ Pointer Code
function genCppPointerCode() {
  const a = randInt(4, 12);
  const b = randInt(5, 16);
  const newA = a + b;
  const correct = `${newA} 0`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${newA} ${b}`,
    `${a} ${b}`,
    `${newA} ${a}`,
    `${b} 0`,
  ]);

  return {
    id: makeUid('cppptr'),
    type: 'code',
    topic: 'C++ Pointers',
    difficulty: 'Medium',
    domains: ['coding', 'placement'],
    question: 'What is the exact output printed by the following C++ program?',
    codeSnippet: {
      language: 'cpp',
      code: `#include <iostream>
using namespace std;

int main() {
    int a = ${a}, b = ${b};
    int *p = &a;
    *p = *p + b;
    b = *p - a;
    cout << a << " " << b;
    return 0;
}`,
    },
    options,
    correctOptionIndex,
    hint: 'Pointer p points to a, so modifying *p changes a itself!',
    steps: [
      `Initially a = ${a}, b = ${b}, and p points to &a.`,
      `*p = *p + b updates a to ${a} + ${b} = ${newA}.`,
      `Now both *p and a equal ${newA}, so b = *p − a = ${newA} − ${newA} = 0.`,
      `Output is "${newA} 0".`,
    ],
    proTip:
      'Whenever p = &a, mentally substitute a wherever *p appears after initialization.',
  };
}

// 16. Dynamic Postfix Evaluation
function genPostfixEval() {
  const a = randInt(4, 9);
  const b = randInt(2, 5);
  const c = randInt(1, 4);
  const divPairs = [
    [6, 2],
    [8, 2],
    [8, 4],
    [9, 3],
    [12, 3],
    [12, 4],
  ];
  const [d, e] = randChoice(divPairs);
  const f = randInt(2, 5);

  // Expression: a b c + - f d e / + * -> (a - (b + c)) * (f + d/e)
  // Ensure (a - (b + c)) != 0 for clean options
  const left = a - (b + c);
  const right = f + d / e;
  const ans = left * right;
  const expr = `${a} ${b} ${c} + - ${f} ${d} ${e} / + *`;
  const correct = String(ans);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(ans + 4),
    String(ans - 3),
    String(-ans === ans ? ans + 6 : -ans),
    String(ans + right),
  ]);

  return {
    id: makeUid('postfix'),
    type: 'mcq',
    topic: 'Stacks & Expressions',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement', 'gate'],
    question: `Evaluate the following postfix (Reverse Polish) expression: ${expr}`,
    options,
    correctOptionIndex,
    hint: 'Scan left to right with a stack; for subtraction, subtract the top element from the second-to-top element.',
    steps: [
      `Evaluate "${b} ${c} +" → ${b + c}.`,
      `Evaluate "${a} ${b + c} −" → ${a} − ${b + c} = ${left}.`,
      `Evaluate "${d} ${e} /" → ${d / e}, then "${f} ${d / e} +" → ${right}.`,
      `Finally multiply "${left} ${right} *" → ${left} × ${right} = ${ans}.`,
    ],
    proTip:
      'Remember operand order on stack pop for "-" and "/": secondPopped OP topOfStack.',
  };
}

// 17. Percentage Consumption Balance
function genPercentageConsumption() {
  const pairs = [
    [25, 'increase', 20, 'reduce'],
    [20, 'decrease', 25, 'increase'],
    [50, 'decrease', 100, 'increase'],
    [60, 'increase', 37.5, 'reduce'],
    [100, 'increase', 50, 'reduce'],
    [10, 'decrease', 11.11, 'increase'],
  ].slice(0, 5); // Clean exact decimals/integers only
  const [pct, dir, ans, action] = randChoice(pairs);
  const item = randChoice(['petrol', 'sugar', 'rice', 'coffee', 'cooking oil', 'diesel']);
  const correct = `${ans}%`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${pct}%`,
    `${ans + 5}%`,
    `${Math.max(5, ans - 5)}%`,
    `${ans + 10}%`,
  ]);

  return {
    id: makeUid('pct'),
    type: 'mcq',
    topic: 'Percentages',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking', 'placement'],
    question: `If the price of ${item} sees a ${pct}% ${dir}, by what percentage must a household ${action} its consumption so that total expenditure stays unchanged?`,
    options,
    correctOptionIndex,
    hint: `Assume initial price = 100 and consumption = 100, then compute the new consumption keeping product = 10,000.`,
    steps: [
      `Let initial price = ₹100 and consumption = 100 units (Expenditure = ₹10,000).`,
      `New price = ₹${dir === 'increase' ? 100 + pct : 100 - pct}.`,
      `Required new consumption = 10,000 / ${dir === 'increase' ? 100 + pct : 100 - pct} = ${
        dir === 'increase' ? 100 - ans : 100 + ans
      } units.`,
      `Percentage change in consumption = ${ans}%.`,
    ],
    proTip: `Fraction Trick: If price changes by a/b, consumption changes by a/(b ± a).`,
  };
}

// 18. Simple Interest Multiples
function genSimpleInterestMultiples() {
  const configs = [
    [2, 5, 4],
    [2, 6, 3],
    [2, 8, 4],
    [2, 10, 3],
    [3, 8, 5],
    [3, 12, 4],
  ];
  const [n1, t1, n2] = randChoice(configs);
  const ans = ((n2 - 1) * t1) / (n1 - 1);
  const correct = `${ans} years`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${n2 * t1} years`,
    `${ans - 4} years`,
    `${ans + 4} years`,
    `${ans + 8} years`,
  ]);

  return {
    id: makeUid('sim'),
    type: 'mcq',
    topic: 'Simple Interest',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking'],
    question: `A sum of money becomes ${n1} times itself in ${t1} years at Simple Interest. In how many years will it become ${n2} times itself at the same annual interest rate?`,
    options,
    correctOptionIndex,
    hint: 'Separate Principal from Simple Interest earned: reaching k times means earning (k − 1)P in interest.',
    steps: [
      `Becoming ${n1} times means earning (${n1} − 1)P = ${n1 - 1}P interest in ${t1} years.`,
      `Becoming ${n2} times requires earning (${n2} − 1)P = ${n2 - 1}P interest.`,
      `Required time = (${n2 - 1} / ${n1 - 1}) × ${t1} = ${ans} years.`,
    ],
    proTip: `SI Multiples Shortcut: T₂ = ((n₂ − 1) / (n₁ − 1)) × T₁.`,
  };
}

// 19. Ratio & Ages
function genRatioAges() {
  const a = randInt(2, 6);
  const b = a + randInt(1, 3);
  const gap = randInt(1, 2);
  const mult = randChoice([4, 5, 6, 7, 8]);
  const yearsLater = gap * mult;
  const presentA = a * mult;
  const correct = `${presentA} years`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${b * mult} years`,
    `${presentA + yearsLater} years`,
    `${Math.max(4, presentA - 4)} years`,
    `${presentA + 4} years`,
  ]);

  return {
    id: makeUid('ages'),
    type: 'mcq',
    topic: 'Ages & Ratios',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'banking', 'placement', 'ssc'],
    question: `The present ages of two colleagues are in the ratio ${a} : ${b}. After ${yearsLater} years, the ratio of their ages will become ${a + gap} : ${b + gap}. What is the younger colleague’s present age?`,
    options,
    correctOptionIndex,
    hint: `Notice both terms in the ratio increase by ${gap} part(s) over ${yearsLater} years.`,
    steps: [
      `Present ratio = ${a} : ${b}; ratio after ${yearsLater} years = ${a + gap} : ${b + gap}.`,
      `Both parts rise by ${gap} unit(s) in ${yearsLater} years, so 1 unit = ${yearsLater} / ${gap} = ${mult} years.`,
      `Younger colleague’s present age = ${a} × ${mult} = ${presentA} years.`,
    ],
    proTip: `Whenever both parts of a ratio jump by equal gap Δ over T years, 1 ratio unit equals T / Δ directly.`,
  };
}

// 20. Work & Wages
function genWorkAndWages() {
  const configs = [
    [10, 15, 3, 2],
    [12, 18, 3, 2],
    [12, 24, 2, 1],
    [15, 30, 2, 1],
    [20, 30, 3, 2],
    [10, 40, 4, 1],
  ];
  const [daysA, daysB, effA, effB] = randChoice(configs);
  const totalParts = effA + effB;
  const totalWage = totalParts * randChoice([500, 600, 800, 1000, 1200]);
  const shareA = (effA / totalParts) * totalWage;
  const correct = `₹${shareA.toLocaleString('en-IN')}`;

  const shareB = totalWage - shareA;
  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `₹${shareB.toLocaleString('en-IN')}`,
    `₹${Math.round(totalWage / 2).toLocaleString('en-IN')}`,
    `₹${(shareA + 300).toLocaleString('en-IN')}`,
    `₹${Math.max(400, shareA - 400).toLocaleString('en-IN')}`,
  ]);

  return {
    id: makeUid('wages'),
    type: 'mcq',
    topic: 'Work & Wages',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'ssc', 'placement', 'railways'],
    question: `A can complete a project in ${daysA} days and B can complete it in ${daysB} days. Working together, they finish the project and earn ₹${totalWage.toLocaleString(
      'en-IN'
    )} in total. What is A’s share of the payment?`,
    options,
    correctOptionIndex,
    hint: 'Wages are divided in proportion to efficiency (1/days), not directly by days.',
    steps: [
      `Efficiency ratio A : B = (1/${daysA}) : (1/${daysB}) = ${daysB} : ${daysA} = ${effA} : ${effB}.`,
      `Total parts = ${effA} + ${effB} = ${totalParts}.`,
      `A’s share = (${effA} / ${totalParts}) × ₹${totalWage.toLocaleString(
        'en-IN'
      )} = ${correct}.`,
    ],
    proTip: `For 2 workers working the same days, A's share = B_days / (A_days + B_days) × Total Wage.`,
  };
}

// 21. Partnership Profit Split
function genPartnership() {
  const capA = randChoice([20000, 30000, 40000, 50000, 60000]);
  const capB = randChoice([30000, 40000, 60000, 80000, 90000]);
  const joinAfter = randChoice([3, 4, 6]);
  const monthsB = 12 - joinAfter;
  const valA = (capA / 10000) * 12;
  const valB = (capB / 10000) * monthsB;
  const g = gcd(valA, valB);
  const rA = valA / g;
  const rB = valB / g;
  const correct = `${rA} : ${rB}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${rB} : ${rA}`,
    `${rA + 1} : ${rB}`,
    `${rA} : ${rB + 1}`,
    `${capA / 10000} : ${capB / 10000}`,
  ]);

  return {
    id: makeUid('part'),
    type: 'mcq',
    topic: 'Partnership & Ratios',
    difficulty: 'Easy',
    domains: ['quant', 'aptitude', 'banking', 'ssc'],
    question: `A launches a venture with ₹${capA.toLocaleString(
      'en-IN'
    )}. After ${joinAfter} months, B joins with ₹${capB.toLocaleString(
      'en-IN'
    )}. At the end of 1 year, in what ratio should the annual profit be split between A and B?`,
    options,
    correctOptionIndex,
    hint: 'Profit share is proportional to (Capital Invested × Active Months).',
    steps: [
      `A invests ₹${capA.toLocaleString('en-IN')} for 12 months; B invests ₹${capB.toLocaleString(
        'en-IN'
      )} for 12 − ${joinAfter} = ${monthsB} months.`,
      `Effective capital ratio = (${capA / 10000} × 12) : (${capB / 10000} × ${monthsB}) = ${valA} : ${valB}.`,
      `Dividing by GCD(${valA}, ${valB}) = ${g} yields ${correct}.`,
    ],
    proTip: `Strip trailing zeros (÷10,000) before multiplying by months to keep numbers tiny.`,
  };
}

// 22. Mixtures & Alligation
function genMixtures() {
  const mRatio = randChoice([2, 3, 4]);
  const wRatio = 1;
  const partSize = randChoice([10, 15, 20, 25]);
  const totalLit = (mRatio + wRatio) * partSize;
  const milk = mRatio * partSize;
  const water = wRatio * partSize;
  const targetWaterRatio = randChoice([2, 3]);
  const targetWater = milk * targetWaterRatio;
  const added = targetWater - water;
  const correct = `${added} liters`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${Math.max(10, added - partSize)} liters`,
    `${added + partSize} liters`,
    `${targetWater} liters`,
    `${milk} liters`,
  ]);

  return {
    id: makeUid('mix'),
    type: 'mcq',
    topic: 'Mixtures & Alligation',
    difficulty: 'Medium',
    domains: ['quant', 'placement', 'aptitude', 'ssc', 'banking'],
    question: `A ${totalLit}-liter milk-water mixture contains milk and water in the ratio ${mRatio} : ${wRatio}. How many liters of water must be added to turn the ratio into 1 : ${targetWaterRatio}?`,
    options,
    correctOptionIndex,
    hint: 'The absolute quantity of milk stays unchanged when only water is added.',
    steps: [
      `Initial Milk = (${mRatio}/${mRatio + wRatio}) × ${totalLit} = ${milk} L; Initial Water = ${water} L.`,
      `For the new ratio 1 : ${targetWaterRatio} with Milk = ${milk} L, Water must equal ${milk} × ${targetWaterRatio} = ${targetWater} L.`,
      `Water to add = ${targetWater} − ${water} = ${added} liters.`,
    ],
    proTip: `Lock the untouched ingredient (${milk} L milk) and scale the target ratio to match it directly.`,
  };
}

// 23. Data Interpretation Profit Growth
function genDiProfitGrowth() {
  const rev1 = randChoice([200, 250, 300, 400]);
  const exp1 = rev1 - randChoice([50, 80, 100]);
  const p1 = rev1 - exp1;
  const growthPct = randChoice([20, 25, 40, 50, 60, 80]);
  const p2 = p1 + (p1 * growthPct) / 100;
  const exp2 = exp1 + randChoice([20, 30, 40, 50]);
  const rev2 = exp2 + p2;
  const correct = `${growthPct}%`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${growthPct + 15}%`,
    `${Math.max(10, growthPct - 10)}%`,
    `${Math.round(((rev2 - rev1) / rev1) * 100)}%`,
    `${growthPct + 25}%`,
  ]);

  return {
    id: makeUid('di'),
    type: 'mcq',
    topic: 'Data Interpretation',
    difficulty: 'Medium',
    domains: ['quant', 'banking', 'placement', 'aptitude', 'google'],
    question: `A firm’s revenue increased from ₹${rev1} crore in 2023 to ₹${rev2} crore in 2024, while expenses rose from ₹${exp1} crore to ₹${exp2} crore. What was the percentage growth in profit (Revenue − Expenses) from 2023 to 2024?`,
    options,
    correctOptionIndex,
    hint: 'Compute Profit₂₀₂₃ and Profit₂₀₂₄ individually first.',
    steps: [
      `Profit (2023) = ${rev1} − ${exp1} = ₹${p1} crore.`,
      `Profit (2024) = ${rev2} − ${exp2} = ₹${p2} crore.`,
      `Profit growth = (${p2 - p1} / ${p1}) × 100 = ${growthPct}%.`,
    ],
    proTip: `Never subtract revenue % growth and cost % growth—always calculate exact profit values first.`,
  };
}

// 24. Direction Sense
function genDirectionSense() {
  const [a, b, hyp] = randChoice([
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [8, 15, 17],
  ]);
  const northFirst = Math.random() > 0.5;
  const dir1 = northFirst ? 'North' : 'East';
  const dir2 = northFirst ? 'East' : 'South';
  const correct = `${hyp} km`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${a + b} km`,
    `${Math.abs(b - a) + 2} km`,
    `${hyp + 2} km`,
    `${Math.max(2, hyp - 2)} km`,
  ]);

  return {
    id: makeUid('dir'),
    type: 'mcq',
    topic: 'Direction Sense',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'],
    question: `A commuter walks ${a} km ${dir1}, then turns 90° right and walks ${b} km ${dir2}. What is the shortest straight-line distance from the starting point?`,
    options,
    correctOptionIndex,
    hint: 'The two perpendicular segments form a right-angled triangle; apply the Pythagorean theorem.',
    steps: [
      `Displacement forms a right triangle with legs ${a} km and ${b} km.`,
      `Shortest distance = √(${a}² + ${b}²) = √(${a * a} + ${b * b}) = √${hyp * hyp} = ${hyp} km.`,
    ],
    proTip: `Memorize standard Pythagorean triplets: (3,4,5), (5,12,13), (8,15,17), and multiples like (6,8,10)!`,
  };
}

// 25. Calendar Day Shift
function genCalendarDay() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const startDayIdx = randInt(0, 6);
  const startDay = days[startDayIdx];
  const isLeap = Math.random() > 0.5;
  const yr1 = isLeap ? randChoice([2020, 2024, 2028]) : randChoice([2021, 2022, 2023, 2025]);
  const yr2 = yr1 + 1;
  const oddDays = isLeap ? 2 : 1;
  const ans = days[(startDayIdx + oddDays) % 7];

  const { options, correctOptionIndex } = buildUniqueOptions(ans, [
    days[(startDayIdx + 1) % 7],
    days[(startDayIdx + 2) % 7],
    days[(startDayIdx + 3) % 7],
    days[startDayIdx],
  ]);

  return {
    id: makeUid('cal'),
    type: 'mcq',
    topic: 'Calendars',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'],
    question: `If January 1, ${yr1} falls on a ${startDay}, what day of the week is January 1, ${yr2}?`,
    options,
    correctOptionIndex,
    hint: `Check whether ${yr1} is a leap year (meaning February 29, ${yr1} falls between those dates).`,
    steps: [
      `${yr1} is ${isLeap ? 'a leap year (366 days = 52 weeks + 2 odd days)' : 'an ordinary year (365 days = 52 weeks + 1 odd day)'}.`,
      `Advance ${oddDays} day${oddDays > 1 ? 's' : ''} from ${startDay} → ${ans}.`,
    ],
    proTip: `Same date next year: +1 day across an ordinary Feb, +2 days when crossing Feb 29.`,
  };
}

// 26. Odd Square Out
function genOddSquareOut() {
  const bases = shuffleArray([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4);
  const squares = bases.map((n) => n * n).sort((a, b) => a - b);
  const oddBase = randInt(4, 11);
  const oddNum = oddBase * oddBase + randChoice([-2, 3, 5]);
  const all = shuffleArray([...squares, oddNum]);
  const correct = String(oddNum);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, squares.map(String));

  return {
    id: makeUid('odd'),
    type: 'mcq',
    topic: 'Odd One Out',
    difficulty: 'Easy',
    domains: ['reasoning', 'aptitude', 'ssc', 'railways'],
    question: `Identify the odd number out from the set: ${all.join(', ')}.`,
    options,
    correctOptionIndex,
    hint: 'Check which numbers are exact squares of integers.',
    steps: [
      `Four numbers (${squares.join(', ')}) are perfect squares.`,
      `${oddNum} is not a perfect square, making it the odd one out.`,
    ],
    proTip: `In number odd-one-out questions, check perfect squares and cubes first.`,
  };
}

// 27. Square-Offset Series
function genSquareOffsetSeries() {
  const startN = randInt(2, 5);
  const offset = randChoice([-1, 1, 2, 3]);
  const terms = Array.from({ length: 5 }, (_, i) => {
    const n = startN + i;
    return n * n + offset;
  });
  const nextN = startN + 5;
  const ans = nextN * nextN + offset;
  const correct = String(ans);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    String(ans - 2),
    String(ans + 2),
    String(nextN * nextN),
    String(ans + 5),
  ]);

  const offsetText = offset > 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`;

  return {
    id: makeUid('sqser'),
    type: 'mcq',
    topic: 'Number Series',
    difficulty: 'Medium',
    domains: ['reasoning', 'ssc', 'railways', 'aptitude', 'google', 'placement'],
    question: `What comes next in the number series: ${terms.join(', ')}, ?`,
    options,
    correctOptionIndex,
    hint: `Compare each term with consecutive squares (${startN}², ${startN + 1}², ${startN + 2}²...).`,
    steps: [
      `Each term follows n² ${offsetText} starting at n = ${startN}.`,
      `The 6th term uses n = ${nextN}: ${nextN}² ${offsetText} = ${nextN * nextN} ${offsetText} = ${ans}.`,
    ],
    proTip: `Memorizing squares up to 25² helps spot n² ± k patterns in under 5 seconds.`,
  };
}

// 28. Dynamic Python Dictionary Frequency
function genPythonDictFreq() {
  const unique = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
  const target = unique[randInt(0, unique.length - 1)];
  const targetCount = randInt(2, 4);
  const nums = shuffleArray([
    ...unique.filter((u) => u !== target),
    ...Array(targetCount).fill(target),
  ]);
  const correct = `${unique.length} ${targetCount}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${nums.length} ${targetCount}`,
    `${unique.length} ${targetCount + 1}`,
    `${unique.length - 1} ${targetCount}`,
    `${target} ${targetCount}`,
  ]);

  return {
    id: makeUid('pydict'),
    type: 'code',
    topic: 'Python Dictionaries',
    difficulty: 'Easy',
    domains: ['coding', 'google', 'placement'],
    question: 'What output does this Python frequency counter produce?',
    codeSnippet: {
      language: 'python',
      code: `nums = [${nums.join(', ')}]
freq = {}
for x in nums:
    freq[x] = freq.get(x, 0) + 1
print(len(freq), freq[${target}])`,
    },
    options,
    correctOptionIndex,
    hint: `len(freq) counts unique keys in nums, while freq[${target}] counts occurrences of ${target}.`,
    steps: [
      `There are ${unique.length} unique numbers (${unique.sort((a, b) => a - b).join(', ')}), so len(freq) = ${unique.length}.`,
      `The number ${target} appears ${targetCount} times, so freq[${target}] = ${targetCount}.`,
      `Prints "${correct}".`,
    ],
    proTip: `dict.get(key, 0) + 1 avoids KeyError cleanly when tallying frequencies in O(N) time.`,
  };
}

// 29. Dynamic JavaScript Closure Counter
function genJsClosureCounter() {
  const start = randInt(3, 18);
  const step = randChoice([1, 2, 3]);
  const v1 = start + step;
  const v2 = v1 + step;
  const correct = `${v1} ${v2}`;

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    `${start} ${v1}`,
    `${v1} ${v1}`,
    `${start + 1} ${start + 2}`,
    `${v2} ${v2 + step}`,
  ]);

  return {
    id: makeUid('jsclos'),
    type: 'code',
    topic: 'JavaScript Closures',
    difficulty: 'Easy',
    domains: ['coding', 'web', 'placement'],
    question: 'What values are logged to the console by this JavaScript closure?',
    codeSnippet: {
      language: 'javascript',
      code: `function makeCounter(start) {
  let count = start;
  return () => (count += ${step});
}
const next = makeCounter(${start});
console.log(next(), next());`,
    },
    options,
    correctOptionIndex,
    hint: `count persists inside the returned closure across consecutive calls to next().`,
    steps: [
      `makeCounter(${start}) initializes closed-over count = ${start}.`,
      `First next() updates count to ${start} + ${step} = ${v1} and returns ${v1}.`,
      `Second next() updates count to ${v1} + ${step} = ${v2} and returns ${v2}.`,
    ],
    proTip: `Assignment expressions like (count += ${step}) evaluate to the newly updated value.`,
  };
}

// 30. Dynamic Binary Search Lower Bound
function genBinarySearchTrace() {
  const firstIdx = randChoice([1, 2]);
  const target = randChoice([4, 5, 6, 7]);
  const prefix = Array.from({ length: firstIdx }, (_, i) => target - (firstIdx - i) * 2);
  const dupCount = randChoice([2, 3]);
  const suffix = [target + 3, target + 6];
  const arr = [...prefix, ...Array(dupCount).fill(target), ...suffix];
  const correct = String(firstIdx);

  const { options, correctOptionIndex } = buildUniqueOptions(correct, [
    '0',
    String(firstIdx + 1),
    String(firstIdx + dupCount),
    String(arr.length - 1),
  ]);

  return {
    id: makeUid('bsearch'),
    type: 'code',
    topic: 'Binary Search',
    difficulty: 'Medium',
    domains: ['coding', 'google', 'placement', 'gate'],
    question: 'What 0-based index does this binary search helper print?',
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

print(lower_bound([${arr.join(', ')}], ${target}))`,
      testCase: `Input: arr = [${arr.join(', ')}], target = ${target}`,
    },
    options,
    correctOptionIndex,
    hint: 'lower_bound finds the FIRST index where arr[i] >= target.',
    steps: [
      `The template moves hi = mid whenever arr[mid] >= target, narrowing left toward the first occurrence.`,
      `In [${arr.join(', ')}], ${target} first appears at 0-based index ${firstIdx}.`,
      `Loop converges at lo == hi == ${firstIdx}.`,
    ],
    proTip: `lower_bound returns the leftmost index where arr[i] >= target.`,
  };
}

const PROCEDURAL_GENERATORS = [
  { domains: ['quant', 'ssc', 'railways', 'aptitude', 'placement'], fn: genProfitLoss },
  { domains: ['quant', 'ssc', 'railways', 'aptitude', 'banking', 'placement'], fn: genTimeAndWork },
  { domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking'], fn: genPipesAndCisterns },
  { domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'], fn: genCompoundDiff },
  { domains: ['railways', 'quant', 'ssc', 'aptitude', 'placement'], fn: genTrainsCrossing },
  { domains: ['quant', 'banking', 'ssc', 'railways', 'aptitude'], fn: genBoatsAndStreams },
  { domains: ['quant', 'ssc', 'railways', 'google', 'placement'], fn: genAlgebraIdentity },
  { domains: ['reasoning', 'ssc', 'railways', 'aptitude', 'placement'], fn: genNumberSeries },
  { domains: ['reasoning', 'aptitude', 'railways', 'placement'], fn: genClockAngle },
  { domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'], fn: genVennTwoSets },
  { domains: ['quant', 'aptitude', 'ssc', 'railways'], fn: genHcfLcm },
  { domains: ['reasoning', 'placement', 'railways', 'aptitude', 'ssc'], fn: genCodingDecoding },
  { domains: ['quant', 'google', 'placement', 'aptitude', 'ssc'], fn: genModularExponent },
  { domains: ['coding', 'google', 'placement'], fn: genPythonSlidingWindow },
  { domains: ['coding', 'placement'], fn: genCppPointerCode },
  { domains: ['coding', 'google', 'placement', 'gate'], fn: genPostfixEval },
  { domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking', 'placement'], fn: genPercentageConsumption },
  { domains: ['quant', 'aptitude', 'ssc', 'railways', 'banking'], fn: genSimpleInterestMultiples },
  { domains: ['quant', 'aptitude', 'banking', 'placement', 'ssc'], fn: genRatioAges },
  { domains: ['quant', 'aptitude', 'ssc', 'placement', 'railways'], fn: genWorkAndWages },
  { domains: ['quant', 'aptitude', 'banking', 'ssc'], fn: genPartnership },
  { domains: ['quant', 'placement', 'aptitude', 'ssc', 'banking'], fn: genMixtures },
  { domains: ['quant', 'banking', 'placement', 'aptitude', 'google'], fn: genDiProfitGrowth },
  { domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'], fn: genDirectionSense },
  { domains: ['reasoning', 'aptitude', 'railways', 'ssc', 'placement'], fn: genCalendarDay },
  { domains: ['reasoning', 'aptitude', 'ssc', 'railways'], fn: genOddSquareOut },
  { domains: ['reasoning', 'ssc', 'railways', 'aptitude', 'google', 'placement'], fn: genSquareOffsetSeries },
  { domains: ['coding', 'google', 'placement'], fn: genPythonDictFreq },
  { domains: ['coding', 'web', 'placement'], fn: genJsClosureCounter },
  { domains: ['coding', 'google', 'placement', 'gate'], fn: genBinarySearchTrace },
];

export function generateProceduralQuestions(
  domainWeights = {},
  count = 6,
  existingPrompts = []
) {
  const weightedGenerators = PROCEDURAL_GENERATORS.map((gen) => {
    let score = 0;
    for (const d of gen.domains) {
      if (domainWeights[d]) score += domainWeights[d];
    }
    return { gen, score };
  }).filter((item) => item.score > 0);

  const pool =
    weightedGenerators.length > 0
      ? weightedGenerators
      : PROCEDURAL_GENERATORS.map((gen) => ({ gen, score: 1 }));

  pool.sort((a, b) => b.score + Math.random() * 2 - (a.score + Math.random() * 2));

  const generated = [];
  const seenPrompts = new Set(existingPrompts);

  for (let round = 0; round < 18 && generated.length < count; round += 1) {
    for (const entry of pool) {
      if (generated.length >= count) break;
      const q = entry.gen.fn();
      if (!seenPrompts.has(q.question)) {
        seenPrompts.add(q.question);
        generated.push(q);
      }
    }
  }

  return generated;
}
