export const CURATED_COMPANY_DOSSIERS = {
  google: {
    processSummary:
      '4–5 Rounds: Online Coding Assessment -> 2–3 DSA & Problem-Solving Rounds -> System Design (L4+) / Technical Deep Dive -> Googleyness & Leadership (HR/Behavioral)',
    hiringFocus: 'Optimal time/space complexity, clean modular code without hints, collaborative thinking out loud, and ambiguity handling.',
    questions: [
      {
        id: 'google-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round 1 · DSA',
        difficulty: 'Hard',
        askedFrequency: 'Asked Frequently · SWE / L3–L4',
        interviewerQuestion:
          'Given a stream of logs with timestamps and message strings, design a rate limiter / logger that prints a message only if the same message was not printed in the last 10 seconds.',
        whyTheyAsk:
          'Checks hash-map design, memory eviction awareness when log volume grows infinitely, and how cleanly you handle edge cases like equal timestamps.',
        candidateProfile: 'Selected Candidate · SWE-1 Offer',
        candidateReply:
          '"First, let me clarify two constraints: can timestamps arrive out of order, and can millions of distinct messages arrive over days? Assuming non-decreasing timestamps, an O(1) dictionary storing lastPrinted[message] = timestamp handles the core requirement. However, if distinct error IDs keep growing, an unbounded map leaks memory. To solve that cleanly, I can maintain a queue or Circular Bucket array of size 10 alongside a Set—or evict entries older than timestamp - 10 before checking. That keeps both lookup and space bounded to active 10-second unique messages."',
        interviewerFollowUp:
          'What if two threads receive the exact same message at timestamp 100 simultaneously?',
        candidateFollowUpReply:
          '"In a multi-threaded service, reading and updating the map must be atomic. Rather than a global coarse lock around the whole map, I would shard locks by hash(message) % N or use ConcurrentHashMap.compute() so different messages never block each other."',
        avoidMistake:
          'Jumping into coding an unbounded HashMap immediately without discussing memory cleanup or concurrency.',
        keyTakeaways: [
          'Always clarify stream ordering and memory bounds before writing code.',
          'Proactively offer the bounded-memory queue + set optimization.',
          'Explain concurrency using fine-grained locking / sharding.',
        ],
      },
      {
        id: 'google-sd-1',
        round: 'system-design',
        roundLabel: 'System Design · Scalability',
        difficulty: 'Hard',
        askedFrequency: 'Asked Often · L4 / New Grad Design',
        interviewerQuestion:
          'Design Google Docs collaborative real-time editing for 50 concurrent users editing the same document.',
        whyTheyAsk:
          'Tests conflict resolution concepts (OT vs CRDT), WebSocket connection lifecycle, cursor sync, and persistence tradeoffs.',
        candidateProfile: 'Selected Candidate · L4 Backend Offer',
        candidateReply:
          '"I would split the system into a Connection Gateway using WebSockets for low-latency character diffs, a Document Coordination service sticky-routed per docId, and an append-only operation log backed by snapshots. Because two users can insert or delete at the same offset simultaneously, naive last-write-wins corrupts text. Using Operational Transformation (OT) on a single authoritative doc coordinator server—or CRDTs if we want peer-to-peer offline merges—guarantees convergence. We send tiny character deltas plus a revision vector, transform concurrent ops on the coordinator, broadcast the transformed op, and flush snapshots asynchronously to object storage every ~100 ops."',
        interviewerFollowUp:
          'How do you avoid overwhelming the server if 50 people rapidly move cursors every 20ms?',
        candidateFollowUpReply:
          '"Cursor positions are ephemeral state—they should never hit disk and can be throttled/debounced at 100ms on the client or sent over an unreliable/lower-priority channel, while actual text mutations remain strictly ordered."',
        avoidMistake:
          'Sending the entire document JSON over HTTP POST on every keystroke instead of compact operations/diffs.',
        keyTakeaways: [
          'Separate durable document edits from ephemeral cursor updates.',
          'Explain why OT/CRDT is required instead of raw timestamps.',
          'Pair an append-only op log with periodic document snapshots for fast reloads.',
        ],
      },
      {
        id: 'google-hr-1',
        round: 'hr',
        roundLabel: 'Googleyness & HR Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked in Final Loop · All Levels',
        interviewerQuestion:
          'Tell me about a time your team had an ambiguous requirement with no clear owner and how you pushed it forward.',
        whyTheyAsk:
          'Google grades heavily on comfort with ambiguity, inclusive collaboration, and bias toward ethical clarity rather than hero coding.',
        candidateProfile: 'Selected Candidate · Final Offer',
        candidateReply:
          '"During my internship, our analytics dashboard had inconsistent latency spikes, and neither the API team nor the frontend team owned the trace boundary. Instead of waiting for triage, I spent half a day instrumenting request IDs across both services and wrote a short 1-page RFC comparing two fixes: query pagination vs Redis caching. I invited engineers from both teams for a 20-minute review, listened to the API lead’s concern about cache invalidation, and agreed on keyset pagination first with caching only on top 5% hot queries. Latency dropped by 62% and both teams adopted the tracing checklist."',
        interviewerFollowUp:
          'What would you have done if the senior API engineer disagreed with your numbers?',
        candidateFollowUpReply:
          '"I would have shared the raw request logs and offered to run a small A/B benchmark in staging together so we decide on data rather than opinions—if their benchmark disproved mine, I would happily adopt their approach."',
        avoidMistake:
          'Framing teammates as lazy or claiming you secretly rewrote someone else’s service without consulting them.',
        keyTakeaways: [
          'Bring data and a concise proposal instead of escalating complaints.',
          'Credit teammates’ feedback and show psychological safety.',
          'Quantify the measurable outcome concisely.',
        ],
      },
    ],
  },

  amazon: {
    processSummary:
      '4 Rounds: Online Assessment (2 Coding + Work Style Simulation) -> 2 Technical DSA + LLD Rounds -> Bar Raiser Round (Deep LP Behavioral + System Design)',
    hiringFocus: 'Strict alignment with Amazon’s 16 Leadership Principles (Ownership, Customer Obsession, Dive Deep, Disagree & Commit) backed by metrics.',
    questions: [
      {
        id: 'amazon-beh-1',
        round: 'behavioral',
        roundLabel: 'Bar Raiser · Leadership Principles',
        difficulty: 'Hard',
        askedFrequency: 'Asked in Almost Every Loop',
        interviewerQuestion:
          'Tell me about a time you made a critical mistake in production or caught a major bug right before launch. What did you learn?',
        whyTheyAsk:
          'Evaluates Ownership, Bias for Action, and Earning Trust—specifically whether you hide mistakes or own root cause + systemic prevention.',
        candidateProfile: 'Selected Candidate · SDE-1 (Bangalore)',
        candidateReply:
          '"(Situation) On our checkout microservice, I shipped a date-parsing change that silently failed for DD/MM/YYYY locales during a Friday release. (Task) Within 15 minutes monitoring flagged a 4% drop in completed international orders. (Action) I immediately rolled back the release in 4 minutes instead of trying to hot-patch live, then wrote a postmortem with exact order-impact metrics. I added locale matrix tests and a pre-deploy canary check requiring zero checkout delta. (Result) Full order conversion recovered immediately, and that canary gate prevented two similar locale regressions over the next quarter."',
        interviewerFollowUp:
          'Did anyone push back on adding the canary check because it slowed deployments?',
        candidateFollowUpReply:
          '"Yes, two engineers worried about the extra 6 minutes in CI. I scoped the canary strictly to payment & locale critical paths—taking under 90 seconds—which kept release velocity fast while protecting revenue."',
        avoidMistake:
          'Blaming QA for missing the bug or giving a "fake weakness" story where you made zero real mistake.',
        keyTakeaways: [
          'Say "I" for your actions, not vague "we" everywhere.',
          'Rollback/mitigate customer impact first, root-cause second.',
          'Always end with a permanent guardrail you built afterward.',
        ],
      },
      {
        id: 'amazon-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round · LLD & Coding',
        difficulty: 'Medium',
        askedFrequency: 'Asked Very Often · SDE-1 & Intern',
        interviewerQuestion:
          'Design an Amazon Locker allocation system and solve how you pick the best-fitting available locker when a package arrives.',
        whyTheyAsk:
          'Tests Object-Oriented Low-Level Design (clean classes, enums, Strategy/Allocator pattern) plus clean algorithmic selection.',
        candidateProfile: 'Selected Candidate · SDE-1 Offer',
        candidateReply:
          '"I model four core entities: Package(size), LockerSlot(id, size, isOccupied), LockerHub, and AccessToken(pin, expiry). Sizes follow ordered capacities: Small < Medium < Large < XL. When allocating a slot, we maintain separate min-heaps or queues per size bucket so finding the smallest available locker >= package.size runs in O(1) without scanning all lockers. On delivery, we generate a 6-digit OTP hash with TTL, reserve the slot transactionally so concurrent couriers never double-book, and release the slot on pickup or expiry."',
        interviewerFollowUp:
          'How do you prevent race conditions if two delivery drivers request the last Medium locker at once?',
        candidateFollowUpReply:
          '"We lock or use optimistic versioning (version column check in DB: UPDATE lockers SET occupied = true, version = version + 1 WHERE id = ? AND occupied = false AND version = ?), retrying allocation on affected-rows = 0."',
        avoidMistake:
          'Dumping everything into a giant monolithic class or allowing only exact-size matching (wasting free Large lockers when Medium is full).',
        keyTakeaways: [
          'Separate data models from allocation policy cleanly.',
          'Support best-fit upgrade (Small package -> Medium slot if Small is full).',
          'Address transactional concurrency cleanly.',
        ],
      },
      {
        id: 'amazon-hr-1',
        round: 'hr',
        roundLabel: 'HR & Customer Obsession Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked Often · All Roles',
        interviewerQuestion:
          'Give an example of when you had to disagree with your manager or senior team lead to protect customer experience.',
        whyTheyAsk:
          'Directly probes "Have Backbone; Disagree and Commit" and "Customer Obsession".',
        candidateProfile: 'Selected Candidate · SDE-2 Offer',
        candidateReply:
          '"Before a festive sale, product wanted to remove confirmation emails temporarily to ease queue load. While that reduced worker traffic, I knew customers panic when payments clear without confirmation receipts, flooding support. Instead of just objecting, I benchmarked batching non-urgent promo alerts first and keeping transactional receipts on a dedicated SQS priority queue with dead-letter retries. I walked my manager through the load math and support-ticket cost estimate. They approved the split queue, we handled 3x sale traffic smoothly, and zero receipt tickets spiked."',
        interviewerFollowUp:
          'What if your manager still insisted on turning off receipts after seeing your numbers?',
        candidateFollowUpReply:
          '"Once my data and risks were clearly heard, if the business still decided to proceed with full risk awareness, I would commit completely—building clean retry backfill scripts so delayed receipts still went out automatically afterward."',
        avoidMistake:
          'Saying you never disagree OR escalating emotionally without proposing a constructive technical alternative.',
        keyTakeaways: [
          'Back disagreement with customer impact and engineering data.',
          'Demonstrate true "commit" once a final call is made.',
        ],
      },
    ],
  },

  microsoft: {
    processSummary:
      '4 Rounds: Online Codility/OA Assessment -> 2 Coding + Core CS Rounds -> Design + Hiring Manager / HR (Growth Mindset & Collaboration)',
    hiringFocus: 'Production-ready clean code, OS/Concurrency/Memory fundamentals, debugging mindset, and Growth Mindset.',
    questions: [
      {
        id: 'msft-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round 1 · DSA + Core CS',
        difficulty: 'Medium',
        askedFrequency: 'Asked Very Often · SDE-1',
        interviewerQuestion:
          'Design an LRU Cache with O(1) get and put operations, and explain how it behaves under multi-threaded reads.',
        whyTheyAsk:
          'Classic Microsoft favorite combining Doubly Linked List + HashMap mastery with OS thread-safety awareness.',
        candidateProfile: 'Selected Candidate · IDC Hyderabad Offer',
        candidateReply:
          '"An LRU Cache combines a HashMap<Key, Node> for O(1) lookup with a Doubly Linked List maintaining recency order—sentinel dummy head and tail nodes eliminate null-pointer boundary branches. On get(key), if found we unlink the node and move it right after head. On put(key, val), if capacity is reached we evict tail.prev in O(1) and delete its key from the map. Under concurrency, even a read (get) mutates linked list pointers, so a naive ReadWriteLock won’t help unless we either synchronize node promotion or stripe keys across independent shards to reduce contention."',
        interviewerFollowUp:
          'Why use a doubly linked list instead of a singly linked list or array?',
        candidateFollowUpReply:
          '"In a singly linked list, removing a middle node retrieved via the HashMap requires knowing its previous node, costing O(n) traversal. Keeping prev and next pointers makes deletion O(1)."',
        avoidMistake:
          'Forgetting to delete the evicted node’s key from the HashMap or failing to mention that get() mutates list structure in concurrent setups.',
        keyTakeaways: [
          'Use dummy head/tail nodes to make doubly-linked list code bug-free.',
          'Point out why even read operations require synchronization in LRU.',
        ],
      },
      {
        id: 'msft-sd-1',
        round: 'system-design',
        roundLabel: 'Design Round · URL Shortener / Teams',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently · Campus & Lateral',
        interviewerQuestion:
          'Design Microsoft Teams presence status (Online, Busy, Away, Offline) for 100M active users.',
        whyTheyAsk:
          'Checks pub/sub heartbeat intervals, avoiding fan-out storms when users come online, and eventual consistency tradeoffs.',
        candidateProfile: 'Selected Candidate · SDE-1/2 Offer',
        candidateReply:
          '"Continuous polling by every friend list would melt servers, and eager fan-out for a user in 5,000 channels creates amplification storms. Instead, clients send a lightweight heartbeat every 30 seconds to a Presence Gateway, which refreshes a Redis key with a 60-second TTL (`presence:userId = Busy`). Friends subscribe only to visible roster peers via WebSocket or fetch batch status on demand when opening a chat/channel. If heartbeats stop for 60 seconds, Redis TTL expires automatically and defaults cleanly to Offline without needing heavy cleanup jobs."',
        interviewerFollowUp:
          'How do you reflect manual status ("Do Not Disturb") without heartbeats overwriting it?',
        candidateFollowUpReply:
          '"Store `{ state, manualOverrideUntil }` together in the cached presence record so automated idle heartbeats never overwrite explicit user overrides until cleared or expired."',
        avoidMistake:
          'Storing high-frequency presence heartbeats directly into a relational SQL database with disk writes every 10 seconds.',
        keyTakeaways: [
          'TTL-based in-memory storage handles inactivity offline detection naturally.',
          'Prefer pull/visible-roster subscription over global broadcast fan-out.',
        ],
      },
      {
        id: 'msft-hr-1',
        round: 'hr',
        roundLabel: 'Hiring Manager / HR Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked in Final Round',
        interviewerQuestion:
          'Why Microsoft, and how do you keep up when learning an unfamiliar technology stack rapidly?',
        whyTheyAsk:
          'Assesses Microsoft’s core "Learn-It-All" (Growth Mindset) culture over "Know-It-All" ego.',
        candidateProfile: 'Selected Candidate · Campus Offer',
        candidateReply:
          '"I admire Microsoft’s engineering scale across developer tools and cloud infrastructure—products I rely on daily like TypeScript, VS Code, and Azure. When tackling unfamiliar tech, like moving from Express.js to Go concurrency last semester, I start by building a tiny end-to-end prototype with official docs, deliberately trigger edge cases like channel deadlocks to build mental models, and ask focused questions during code reviews rather than hiding gaps."',
        interviewerFollowUp:
          'What was the hardest concept in that new stack and how did you verify you actually understood it?',
        candidateFollowUpReply:
          '"Context cancellation across nested goroutines—I verified my grasp by writing unit tests with Go’s race detector (`go test -race`) until zero goroutine leaks remained."',
        avoidMistake:
          'Giving a generic "Microsoft is a big brand" answer or claiming you already know everything easily.',
        keyTakeaways: [
          'Pair admiration for specific engineering products with proof of fast, humble learning.',
        ],
      },
    ],
  },

  tcs: {
    processSummary:
      '3–4 Rounds: TCS NQT (Foundation + Advanced Coding/Aptitude) -> Technical Interview (TR) -> Managerial (MR) -> HR Interview',
    hiringFocus: 'Core CS basics (OOP, DBMS, SQL, OS), final-year project ownership, coding trace clarity, shift/relocation flexibility, and sincerity.',
    questions: [
      {
        id: 'tcs-tech-1',
        round: 'technical',
        roundLabel: 'TCS Ninja / Digital · Technical',
        difficulty: 'Easy',
        askedFrequency: 'Asked in 80%+ Campus Interviews',
        interviewerQuestion:
          'Explain the 4 pillars of OOP with real project examples, and what is the difference between abstract classes and interfaces in Java?',
        whyTheyAsk:
          'TCS panels test whether you truly understand basics in practical terms instead of reciting textbook definitions verbatim.',
        candidateProfile: 'Selected Candidate · TCS Digital Offer',
        candidateReply:
          '"The four pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism. In my Expense Tracker project, keeping walletBalance private and validating withdrawals inside debit() is Encapsulation; exposing a clean PaymentGateway contract so callers pay via UPI or Card without knowing SDK internals is Abstraction & Runtime Polymorphism. For Abstract Class vs Interface: an abstract class is ideal for a shared base family (`BaseUser` sharing common `userId` state and concrete methods, single inheritance), whereas an interface defines a capability contract (`Exportable`, `Auditable`) that unrelated classes can implement multiple of."',
        interviewerFollowUp:
          'Since Java 8 added default methods to interfaces, when would you still choose an abstract class?',
        candidateFollowUpReply:
          '"When subclasses need shared mutable instance fields, constructors to initialize base state, or non-public protected helper methods—interfaces cannot hold instance state or constructors."',
        avoidMistake:
          'Defining Polymorphism blindly without explaining method overloading vs overriding or real usage.',
        keyTakeaways: [
          'Connect every CS definition back to a project on your resume.',
          'Highlight state/constructors when comparing Abstract Classes vs Interfaces.',
        ],
      },
      {
        id: 'tcs-tech-2',
        round: 'technical',
        roundLabel: 'TCS Prime / Digital · SQL & DBMS',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently · TR Round',
        interviewerQuestion:
          'Explain Normalization (1NF, 2NF, 3NF), and write an SQL query to find the second highest salary from an Employees table.',
        whyTheyAsk:
          'DBMS + SQL queries are nearly guaranteed in TCS Technical rounds, especially handling NULLs/ties.',
        candidateProfile: 'Selected Candidate · TCS Prime Offer',
        candidateReply:
          '"Normalization eliminates redundant storage and insert/update anomalies: 1NF enforces atomic cell values, 2NF removes partial dependencies on composite keys, and 3NF removes transitive dependencies between non-key columns. For second highest salary, I prefer: `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);` — or `DENSE_RANK() OVER (ORDER BY salary DESC)` filtered where rank = 2 — because unlike naive `LIMIT 1 OFFSET 1`, it handles duplicate top salaries and returns NULL cleanly if all salaries are identical."',
        interviewerFollowUp:
          'Where would you deliberately denormalize a database instead of sticking to 3NF?',
        candidateFollowUpReply:
          '"In high-read analytics or order-history snapshots where joining 6 tables hurts latency, or when storing the locked item price at checkout time so future catalog price updates never mutate past invoices."',
        avoidMistake:
          'Writing `ORDER BY salary DESC LIMIT 1 OFFSET 1` without noting how duplicate max salaries break it.',
        keyTakeaways: [
          'Handle duplicate maximums cleanly (`< MAX(salary)` or `DENSE_RANK`).',
          'Mention business audit integrity as a real reason for controlled denormalization.',
        ],
      },
      {
        id: 'tcs-hr-1',
        round: 'hr',
        roundLabel: 'TCS HR & Relocation Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked Virtually Every Candidate',
        interviewerQuestion:
          'Tell me about yourself, why do you want to join TCS, and are you comfortable relocating to any city or working rotational shifts?',
        whyTheyAsk:
          'Checks communication clarity, positive attitude toward enterprise delivery realities, and low attrition risk.',
        candidateProfile: 'Selected Candidate · TCS Digital',
        candidateReply:
          '"I am a final-year CSE student passionate about building reliable web & backend software. During college I built a placement prep portal using React and SQL serving 400+ peers and completed a 6-week internship optimizing REST queries. I want to join TCS because of its scale across BFSI, telecom, and cloud transformations, structured Elevate training, and long-term career stability across diverse domains. Yes, I am completely flexible with relocation anywhere in India and rotational shifts—starting out, getting hands-on exposure to global client teams matters much more to me than location."',
        interviewerFollowUp:
          'What if your first project uses testing or legacy Java instead of React right away?',
        candidateFollowUpReply:
          '"I treat every project as an opportunity to learn production standards—whether debugging enterprise Java, writing automated test suites, or learning CI pipelines, mastering production discipline prepares me for any future stack."',
        avoidMistake:
          'Saying "Actually I only want Bangalore day shifts" or "TCS is my backup until my startup happens."',
        keyTakeaways: [
          'Keep your intro structured: Academics -> Key Project/Skill -> Why TCS.',
          'Show genuine adaptability for location and initial role assignments.',
        ],
      },
    ],
  },

  infosys: {
    processSummary:
      '3 Rounds: Infosys Online Test (Aptitude + Pseudocode + Puzzle) / HackWithInfy -> Technical Interview -> HR Interview',
    hiringFocus: 'Resume integrity, final-year project architecture, Python/Java fundamentals, DBMS, and adaptability in global delivery.',
    questions: [
      {
        id: 'infosys-tech-1',
        round: 'technical',
        roundLabel: 'Infosys SP / DSE / SE · Technical',
        difficulty: 'Medium',
        askedFrequency: 'Asked Very Often',
        interviewerQuestion:
          'Walk me through your main resume project, the toughest bug you solved in it, and explain REST vs SOAP or SQL JOIN types.',
        whyTheyAsk:
          'Infosys interviewers dig deep into your stated project to verify you actually built it yourself rather than copying a GitHub repo.',
        candidateProfile: 'Selected Candidate · Infosys Specialist Programmer',
        candidateReply:
          '"I built a Smart Campus Attendance & Leave portal with React, Node/Express, and PostgreSQL. My toughest bug occurred when concurrent attendance scans at 9:00 AM created duplicate entries for the same student and lecture. Adding a composite UNIQUE constraint `(student_id, session_id)` in PostgreSQL combined with `ON CONFLICT DO NOTHING` solved it atomically at the DB layer. For JOINs: INNER JOIN returns only matched rows; LEFT JOIN retains all left rows with NULLs on unmatched right rows—useful for finding students with zero attendance records (`WHERE attendance.id IS NULL`)."',
        interviewerFollowUp:
          'Why did you use PostgreSQL instead of MongoDB for that project?',
        candidateFollowUpReply:
          '"Attendance records are strictly relational—students, timetables, courses, and departments need multi-table joins and ACID unique guarantees, making a relational DB much cleaner than embedding arrays in documents."',
        avoidMistake:
          'Listing technologies on your resume you cannot explain for 2 minutes under follow-up probing.',
        keyTakeaways: [
          'Know every database table, API route, and bug fix inside your project.',
          'Justify tech choices by comparing alternatives (SQL vs NoSQL).',
        ],
      },
      {
        id: 'infosys-hr-1',
        round: 'hr',
        roundLabel: 'Infosys HR Interview',
        difficulty: 'Easy',
        askedFrequency: 'Asked Almost Always',
        interviewerQuestion:
          'Why should we hire you over other candidates, and what are your biggest strength and real weakness?',
        whyTheyAsk:
          'Tests self-awareness, humility, and whether you can turn preparation into consistent execution.',
        candidateProfile: 'Selected Candidate · Infosys SE Offer',
        candidateReply:
          '"Beyond writing clean code in Java and SQL, my biggest strength is calm troubleshooting—in college hackathons I consistently helped teammates isolate integration bugs quickly and kept demos working under time pressure. My honest weakness used to be spending too long polishing UI details before verifying end-to-end backend edge cases. Now I follow an MVP-first checklist: validate core functional flows and error paths first, then refine polish within a fixed timebox."',
        interviewerFollowUp:
          'Tell me about a time a teammate failed to finish their module on time—how did you react?',
        candidateFollowUpReply:
          '"Two days before submission, a teammate struggled with JWT auth middleware. Instead of blaming them, we paired for 90 minutes to unblock the token signing logic and redistributed small test cases so we submitted on time together."',
        avoidMistake:
          'Using cliché fake weaknesses like "I am a perfectionist" or "I work too hard."',
        keyTakeaways: [
          'State a real, safe weakness paired with a concrete system you now use to fix it.',
          'Emphasize collaborative problem-solving over solo heroics.',
        ],
      },
    ],
  },

  robosoft: {
    processSummary:
      '4 Rounds: Aptitude + Coding Assessment -> Technical Round 1 (DSA + Core CS + UI/Mobile Logic) -> Technical Round 2 / Project Deep Dive -> HR Round (Cultural Alignment & Stability)',
    hiringFocus: 'Craftsmanship in Web/Mobile UX, strong OOP & clean code, debugging without AI crutches, and sincerity toward long-term engineering growth.',
    questions: [
      {
        id: 'robosoft-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round · Mobile / Web Craft',
        difficulty: 'Medium',
        askedFrequency: 'Signature Question · SDE / UI',
        interviewerQuestion:
          'If a mobile or web product screen takes 5 seconds to become interactive on mid-range devices, how do you diagnose and optimize it end to end?',
        whyTheyAsk:
          'Robosoft builds flagship consumer apps for global media, FinTech & lifestyle brands—smooth 60fps UX and payload discipline matter enormously.',
        candidateProfile: 'Selected Candidate · Software Engineer (Udupi / Bengaluru)',
        candidateReply:
          '"I measure before guessing using Performance Profiling / Lighthouse / Network waterfall. First, I check initial bundle & asset weight—splitting non-critical routes lazily, compressing hero images into WebP/AVIF, and removing unused third-party libraries. Second, I audit API waterfalls so independent calls run via `Promise.all` with cached skeleton UI instead of blocking render. Third, I look for heavy main-thread work like re-sorting large arrays on every keystroke and offload/debounce expensive work."',
        interviewerFollowUp:
          'What happens in React if a parent state update causes 200 list cards to re-render slowly while typing in a search box?',
        candidateFollowUpReply:
          '"Lift state down or debounce search input cleanly, wrap heavy row items in `React.memo` with stable callbacks, and use list virtualization (`react-window` / pagination) when rendering hundreds of DOM nodes."',
        avoidMistake:
          'Giving vague advice like "just buy a faster server" without mentioning client bundle, API waterfalls, or main-thread rendering.',
        keyTakeaways: [
          'Show measurement-first mindset (Network waterfall -> Bundle -> Render cycles).',
          'Robosoft values consumer-grade UX polish and responsive performance.',
        ],
      },
      {
        id: 'robosoft-hr-1',
        round: 'hr',
        roundLabel: 'Robosoft HR & Culture Fit',
        difficulty: 'Easy',
        askedFrequency: 'Asked Frequently · Campus & Lateral',
        interviewerQuestion:
          'Why Robosoft Technologies specifically, and are you comfortable working across our Udupi, Bengaluru, or Mumbai studio teams as needed?',
        whyTheyAsk:
          'Robosoft takes pride in engineering stability, coastal & metro hybrid collaboration, and low job-hopping churn.',
        candidateProfile: 'Selected Candidate · Campus Hire',
        candidateReply:
          '"I specifically like Robosoft because unlike generic maintenance shops, you partner end-to-end on real consumer-facing web, iOS, Android, and cloud products where design craftsmanship matters. Knowing the product goes into millions of users’ hands excites me. Yes, I am completely comfortable relocating to Udupi, Bengaluru, or whichever studio team matches my project best—what matters most is learning under experienced architects."',
        interviewerFollowUp:
          'Suppose a client suddenly changes UI requirements two days before release—how do you handle it?',
        candidateFollowUpReply:
          '"Assess scope impact calmly with the lead first: implement what is safe and reversible before release without introducing regressions, and schedule larger structural UI changes cleanly in the immediate follow-up sprint."',
        avoidMistake:
          'Treating Udupi/smaller studios negatively or lacking awareness that Robosoft specializes in digital product engineering.',
        keyTakeaways: [
          'Highlight passion for consumer digital products & clean UI craftsmanship.',
          'Show genuine enthusiasm for learning alongside experienced studio teams.',
        ],
      },
    ],
  },

  winman: {
    processSummary:
      '3–4 Rounds: Quantitative Aptitude + Logic/Technical Test -> Hands-on Coding & Debugging Round (C#/SQL/.NET/OOP) -> Final Tech + HR Review',
    hiringFocus: 'Rock-solid logic, error-free edge-case thinking, SQL accuracy, tax/financial domain precision, and loyalty/stability.',
    questions: [
      {
        id: 'winman-tech-1',
        round: 'technical',
        roundLabel: 'Technical & Precision Coding Round',
        difficulty: 'Medium',
        askedFrequency: 'Core Interview Theme · SDE',
        interviewerQuestion:
          'Why should floating-point types (`float`/`double`) never be used for financial or tax calculations, and how do you handle rounding cleanly?',
        whyTheyAsk:
          'Winman Software builds flagship Income Tax & financial software used by thousands of CAs—1-paisa rounding inaccuracy breaks trust.',
        candidateProfile: 'Selected Candidate · Software Developer (Mangaluru)',
        candidateReply:
          '"Binary floating-point types (`double`) cannot represent base-10 fractions like `0.1` cleanly—for instance `0.1 + 0.2` produces `0.30000000000000004`, which cascades across GST slabs or TDS totals. In C#/.NET or SQL, we always use fixed-point `decimal` (`NUMERIC(18,2)` / `DECIMAL` in SQL) or store smallest currency units as integers (`paise`). We also enforce explicit domain rounding policies—such as statutory half-up vs banker’s rounding (`MidpointRounding.AwayFromZero`)—only at defined statutory aggregation points rather than prematurely on intermediate rows."',
        interviewerFollowUp:
          'If an existing legacy report shows a 1-rupee rounding mismatch against statutory filing, how do you debug it?',
        candidateFollowUpReply:
          '"Compare intermediate line-item rounding vs total-level rounding across a concrete sample taxpayer case, trace the precision lost per calculation step, and add regression test fixtures covering boundary tax slabs (`999.50`, `0.005`)."',
        avoidMistake:
          'Saying `double` is fine because it has 15 digits of precision.',
        keyTakeaways: [
          'Emphasize `decimal` / integer paise precision for financial correctness.',
          'Demonstrate disciplined debugging and regression testing for edge cases.',
        ],
      },
      {
        id: 'winman-hr-1',
        round: 'hr',
        roundLabel: 'HR & Career Stability Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked Virtually Everyone',
        interviewerQuestion:
          'Many freshers switch companies within 6 months—what makes you want a stable software career with Winman in Mangaluru?',
        whyTheyAsk:
          'Winman invests deeply in training graduates on domain-heavy tax/ERP engines and seeks grounded, dependable engineers.',
        candidateProfile: 'Selected Candidate · Fresher Hire',
        candidateReply:
          '"Jumping quickly every 6 months only leaves surface-level knowledge—you never see how real-world software scales through tax-season peaks or how architectural choices behave two years later. Winman lets me stay close to home/coastline while engineering mission-critical software used daily by professionals across India. I want a team where I can go deep on C#, SQL performance, and financial systems and grow steadily with responsibility."',
        interviewerFollowUp:
          'How do you keep patience when verifying tedious tax-rule boundary conditions?',
        candidateFollowUpReply:
          '"Writing clear automated test tables turns repetitive edge-case checks into reliable guardrails—knowing one test protects thousands of filings makes precision genuinely rewarding."',
        avoidMistake:
          'Sounding like you plan to leave as soon as you clear an interview elsewhere.',
        keyTakeaways: [
          'Show appreciation for deep domain mastery over quick job-hopping.',
          'Connect personal precision habits to product reliability.',
        ],
      },
    ],
  },

  desicrew: {
    processSummary:
      '3 Rounds: Aptitude, English & Analytical Screening -> Domain Operations / Tech Scenario Round -> HR & Mission Alignment',
    hiringFocus: 'Clear communication, analytical accuracy, data confidentiality mindset, and operational/tech empathy across rural & urban centers.',
    questions: [
      {
        id: 'desicrew-tech-1',
        round: 'technical',
        roundLabel: 'Technical & Data Operations Round',
        difficulty: 'Medium',
        askedFrequency: 'Core Interview Theme',
        interviewerQuestion:
          'Suppose a daily client data processing workflow suddenly shows 8% higher error/rejection rate today compared to yesterday. Walk through your root-cause steps.',
        whyTheyAsk:
          'DesiCrew runs AI training data, enterprise BPO, and managed operations for global clients—systematic QA & SLA recovery is critical.',
        candidateProfile: 'Selected Candidate · Ops / Tech Analyst',
        candidateReply:
          '"First, I isolate the scope cleanly: is the 8% spike happening across all operators/centers, a single batch of source files, or one newly updated validation rule? Next, I sample 15–20 rejected records from today and compare them side-by-side against yesterday’s passing schema—looking for upstream date format shifts, encoding changes (UTF-8 vs BOM), or ambiguous annotation instructions. Once identified, I pause downstream delivery of affected batches, align with QA/client lead on the updated rule, and document a quick 3-line visual guide so every center stays consistent."',
        interviewerFollowUp:
          'How do you prevent sensitive client customer data from leaking across distributed centers?',
        candidateFollowUpReply:
          '"By enforcing least-privilege RBAC access, PII masking on view screens, disabling local USB/export permissions, and auditing access logs systematically."',
        avoidMistake:
          'Blaming operators blindly before checking upstream file schemas or guideline clarity.',
        keyTakeaways: [
          'Isolate variables systematically (batch vs operator vs rule change).',
          'Prioritize PII confidentiality and clear center-wide documentation.',
        ],
      },
      {
        id: 'desicrew-hr-1',
        round: 'hr',
        roundLabel: 'HR & Purpose Alignment Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked Frequently',
        interviewerQuestion:
          'What inspires you about working with a social-enterprise impact model like DesiCrew, and how do you mentor peers from varied backgrounds?',
        whyTheyAsk:
          'Tests empathy, patience, clear non-jargon communication, and genuine alignment with DesiCrew’s rural-talent empowerment mission.',
        candidateProfile: 'Selected Candidate · Team Lead / Analyst',
        candidateReply:
          '"I love that DesiCrew pairs real enterprise-grade SLA excellence with bringing meaningful tech careers directly to rural and tier-3 talent instead of forcing migration. When mentoring colleagues with different comfort levels in English or tools, I never rush them with jargon—I break SOPs into visual checklists, walk through two live examples patiently, and encourage questions openly so confidence grows quickly alongside quality."',
        interviewerFollowUp:
          'What if a tight client deadline conflicts with extra mentoring time?',
        candidateFollowUpReply:
          '"During crunch windows, I handle urgent queue items cleanly first or pair on simpler repetitive slices with clear templates, then run a dedicated 20-minute coaching huddle right after SLA delivery."',
        avoidMistake:
          'Treating distributed teams condescendingly or ignoring structured SOP clarity.',
        keyTakeaways: [
          'Combine empathy with high SLA accountability.',
          'Emphasize visual checklists and approachable coaching.',
        ],
      },
    ],
  },

  goldmansachs: {
    processSummary:
      '4–5 Rounds: Hackerrank Coding + Quant Math OA -> 2 CoderPad Live Coding + CS/Concurrency Rounds -> System Architecture + VP Hiring Manager & HR',
    hiringFocus: 'Probability & combinatorics precision, Java/C++ memory/concurrency, financial consistency (zero tolerance for lost money), and composure under pressure.',
    questions: [
      {
        id: 'gs-tech-1',
        round: 'technical',
        roundLabel: 'CoderPad Round · DSA & Finance Precision',
        difficulty: 'Hard',
        askedFrequency: 'Classic Goldman Sachs Question',
        interviewerQuestion:
          'Given an array of daily stock prices, find the maximum profit with at most K buy/sell transactions (you must sell before buying again). Optimize both time and space.',
        whyTheyAsk:
          'Tests classic dynamic programming optimization (turning O(K·N²) into O(K·N) space-optimized O(N), plus edge-case handling when K >= N/2).',
        candidateProfile: 'Selected Candidate · Engineering Analyst (Bengaluru)',
        candidateReply:
          '"When `K >= N / 2`, unlimited transactions are possible, so we immediately switch to an O(N) greedy sum of every positive price increase `max(0, prices[i] - prices[i-1])`. Otherwise, maintaining two rolling 1D arrays `buy[t]` and `sell[t]` for `t = 1..K`: `buy[t] = max(buy[t], sell[t-1] - price)` and `sell[t] = max(sell[t], buy[t] + price)` avoids the inner loop over prior days. That achieves O(K·N) time and O(K) space cleanly with zero overflow."',
        interviewerFollowUp:
          'Now suppose live order-book price ticks arrive from 1,000 tickers continuously—what Java/C++ data structure choices matter for low latency?',
        candidateFollowUpReply:
          '"Avoid allocating boxed objects (`Integer`, per-tick HashMaps) on the hot path so Garbage Collection pauses stay near zero; use ring buffers / primitive arrays and lock-free single-writer rings (like LMAX Disruptor patterns) per symbol."',
        avoidMistake:
          'Missing the `K >= N/2` optimization that triggers TLE on huge K test cases.',
        keyTakeaways: [
          'Always handle large K with the O(N) greedy shortcut.',
          'Demonstrate awareness of GC allocation pauses in financial systems.',
        ],
      },
      {
        id: 'gs-hr-1',
        round: 'hr',
        roundLabel: 'VP / HR Behavioral Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked in Final VP Round',
        interviewerQuestion:
          'Why do you want engineering inside an investment bank like Goldman Sachs rather than a pure consumer internet firm, and how do you handle high-stakes deadlines?',
        whyTheyAsk:
          'Checks awareness that GS operates massive real-time trading, risk, and consumer FinTech platforms—and tests poise under scrutiny.',
        candidateProfile: 'Selected Candidate · Summer Analyst / New Grad',
        candidateReply:
          '"Engineering at Goldman Sachs blends ultra-low-latency systems, massive risk analytics, and strict mathematical correctness—a bug here isn’t just an ugly banner, it moves real capital and regulatory compliance. Under high-stakes deadlines, I avoid panic by freezing non-essential changes, isolating critical-path verification tests, and communicating exact ETA and risk tradeoffs transparently to stakeholders early so there are zero last-minute surprises."',
        interviewerFollowUp:
          'Tell me about a time two priorities clashed right before a deadline.',
        candidateFollowUpReply:
          '"During our hackathon API integration, real-time analytics conflicted with finalizing core auth security. I prioritized auth correctness first, shipped pre-computed metrics temporarily with a clear notice, and added live streaming cleanly afterward—zero security debt."',
        avoidMistake:
          'Saying "I only came for high pay" or having no idea what Goldman engineering teams build.',
        keyTakeaways: [
          'Emphasize correctness, low-latency scale, and proactive risk communication.',
        ],
      },
    ],
  },

  cargill: {
    processSummary:
      '3–4 Rounds: Aptitude + Technical/Data Assessment -> Functional Technical Deep Dive (Data/Cloud/ERP/Software) -> Safety, Integrity & HR Behavioral Round',
    hiringFocus: 'Reliability of global food/agri supply chains, data integrity, SAP/Cloud/Software architecture, "Put People First" values, and zero compromise on ethics & safety.',
    questions: [
      {
        id: 'cargill-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round · Data & Enterprise Systems',
        difficulty: 'Medium',
        askedFrequency: 'Asked Often · Cargill Digital Tech',
        interviewerQuestion:
          'Suppose supply-chain shipment telemetry arrives late or duplicated from multiple regional ports into our warehouse database. How do you guarantee clean, idempotent analytics?',
        whyTheyAsk:
          'Cargill moves physical grain, food, and freight globally where regional connectivity drops and duplicate IoT/EDI messages are common.',
        candidateProfile: 'Selected Candidate · Software / Data Engineer (GCC Bengaluru)',
        candidateReply:
          '"We decouple ingestion from reporting using a staging landing zone and upsert pipelines keyed on deterministic composite keys `(shipment_id, port_code, event_timestamp)`. Rather than blindly appending rows, an idempotent `MERGE` (UPSERT) prevents duplicate counts on retries. For late-arriving records, we track `event_time` separately from `ingested_at` and run rolling watermark windows (e.g., reprocessing the last 48 hours of partitions) so delayed port pings update KPIs accurately without manual fixes."',
        interviewerFollowUp:
          'What if a schema field unexpectedly becomes NULL from a partner port feed?',
        candidateFollowUpReply:
          '"Validate records against strict schema contracts at ingestion—quarantine malformed rows to a dead-letter table with alerting instead of letting corrupt NULLs silently break executive supply-chain reports."',
        avoidMistake:
          'Assuming IoT/logistics partner streams are always cleanly ordered and exactly-once.',
        keyTakeaways: [
          'Distinguish `event_time` vs `ingestion_time` cleanly.',
          'Always include dead-letter quarantine for bad upstream feeds.',
        ],
      },
      {
        id: 'cargill-hr-1',
        round: 'hr',
        roundLabel: 'HR & Values Alignment Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked in Every Cargill HR Loop',
        interviewerQuestion:
          'Cargill’s guiding value is "Do the right thing, always." Describe a situation where taking a shortcut was tempting, and why you refused.',
        whyTheyAsk:
          'Global food safety and compliance rely on ethical transparency over quiet shortcuts.',
        candidateProfile: 'Selected Candidate · Associate Engineer',
        candidateReply:
          '"Before a college lab project audit, our sensor validation script threw intermittent timeout errors on edge loads. A teammate suggested filtering out timeout rows silently so charts looked 100% clean. I refused because masking real failures compromises integrity; instead, we logged timeouts explicitly with retry counts and uncovered a real serial-buffer bug in 2 hours. Fixing the root bug earned full marks and taught our team never to massage raw validation data."',
        interviewerFollowUp:
          'How do you raise an issue respectfully if a senior colleague insists on a questionable shortcut?',
        candidateFollowUpReply:
          '"Speak privately first with concrete risk evidence, framing the concern around customer safety and audit compliance—and escalate transparently through formal quality channels if the risk remains unresolved."',
        avoidMistake:
          'Saying you’d bend quality rules quietly to please a manager or hit a superficial demo goal.',
        keyTakeaways: [
          'Never compromise reporting transparency or safety validations.',
        ],
      },
    ],
  },

  flipkart: {
    processSummary:
      '4–5 Rounds: Online Coding OA -> Machine Coding Round (Clean Working CLI/App) -> PS/DS Algo Round -> Hiring Manager & HR',
    hiringFocus: 'Clean Machine Coding (SOLID patterns, in-memory repositories, modularity), flash-sale traffic bursts, and ownership.',
    questions: [
      {
        id: 'flipkart-tech-1',
        round: 'technical',
        roundLabel: 'Machine Coding & PS/DS Round',
        difficulty: 'Hard',
        askedFrequency: 'Flipkart Signature Round',
        interviewerQuestion:
          'In 90 minutes Machine Coding, design an in-memory FlipFit / Parking Lot / Cab Booking service with clean extensible Strategy patterns. What structure do interviewers inspect first?',
        whyTheyAsk:
          'Flipkart’s famous Machine Coding round fails sloppy monolithic code even if it runs—clean models, services, repositories, and exception handling determine hire.',
        candidateProfile: 'Selected Candidate · SDE-1 Offer',
        candidateReply:
          '"I reserve the first 10 minutes strictly to clarify scope and define clean layers: `models/` (pure immutable/validated entities), `repositories/` (thread-safe ConcurrentHashMap stores), `strategies/` (e.g., PricingStrategy or SlotMatchingStrategy interfaces so adding new rules needs zero edits to service core), and `services/` + `exceptions/`. I keep main driver tests executing every core happy path and failure boundary (`SlotFullException`, `DoubleBookingException`) cleanly without any UI overengineering."',
        interviewerFollowUp:
          'How do you prevent overselling the last Big Billion Days flash-sale phone when 10,000 users click Buy at the exact same millisecond?',
        candidateFollowUpReply:
          '"Separate inventory reservation from slow payment confirmation: deduct atomic stock counters in Redis (`DECRBY` guarded by Lua script checking `stock >= qty`) with a 10-minute reservation TTL, releasing stock automatically if payment isn’t confirmed."',
        avoidMistake:
          'Writing 400 lines inside one giant `Main.java` or using global variables without interfaces/exceptions.',
        keyTakeaways: [
          'Spend 10 mins planning clean Models/Repo/Strategy/Service layers before coding.',
          'Always show atomic inventory reservation for flash sales.',
        ],
      },
      {
        id: 'flipkart-hr-1',
        round: 'hr',
        roundLabel: 'Hiring Manager & HR Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked in Final Round',
        interviewerQuestion:
          'Tell me about a time you balanced extreme speed with long-term code quality during a critical release.',
        whyTheyAsk:
          'E-commerce moves very fast around festive sales while maintaining stability for crores of shoppers.',
        candidateProfile: 'Selected Candidate · SDE-1',
        candidateReply:
          '"When launching an express discount coupon widget 4 days before a campus event, we dropped customizable admin themes for v1 to ship reliably fast—but I kept strict server-side coupon eligibility validation, clear unit tests on discount capping, and feature-flag kill switches so we could disable broken promos in 5 seconds without redeploying."',
        interviewerFollowUp:
          'Did you come back and pay off that tech debt later?',
        candidateFollowUpReply:
          '"Yes—I logged two crisp follow-up tickets with acceptance tests right on release day and built the dynamic theme support cleanly the following sprint."',
        avoidMistake:
          'Skipping validation checks just to ship fast—security/money bugs are never acceptable tech debt.',
        keyTakeaways: [
          'Cut UI/optional scope cleanly for speed, NEVER validation or rollback safety.',
        ],
      },
    ],
  },

  zoho: {
    processSummary:
      '4–5 Rounds: Aptitude + C/Java Output MCQs -> Basic Programming Coding (No Built-in Shortcuts!) -> Advanced Application Design (CLI Taxi/Railway/Mail) -> Technical HR -> General HR',
    hiringFocus: 'Pure logic from scratch without STL/built-in shortcuts, modular OOP console apps, memory awareness, and sincere curiosity.',
    questions: [
      {
        id: 'zoho-tech-1',
        round: 'technical',
        roundLabel: 'Zoho Round 2 & 3 · Core Coding',
        difficulty: 'Medium',
        askedFrequency: 'Classic Zoho Coding & CLI Pattern',
        interviewerQuestion:
          'How do you build a Call Taxi Booking or Train Reservation system cleanly in Console OOP, and why does Zoho restrict built-in library shortcuts like `.sort()` or `split()` in Round 2?',
        whyTheyAsk:
          'Zoho famously tests raw algorithmic thinking from first principles—arrays, string pointers, custom sorting, and clean OOP without library crutches.',
        candidateProfile: 'Selected Candidate · Member Technical Staff',
        candidateReply:
          '"Restricting shortcuts proves I truly understand memory indexing, two-pointer swaps, and complexity rather than blindly calling magic methods. For example, writing manual partition sort or parsing delimited input in a single pass keeps space O(1). For the Round 3 CLI Taxi Booking app, I separate `Taxi`, `Booking`, `LocationGraph`, and `DispatcherService`, tracking taxi availability times and minimum distance + lower total earnings tie-breaking cleanly with well-named helper methods—and handle invalid time slots gracefully."',
        interviewerFollowUp:
          'Walk through how you reverse words in a sentence in-place without extra string allocations.',
        candidateFollowUpReply:
          '"In a mutable char array, reverse the entire character array first (`[left..right]`), then walk word-by-word reversing each individual word’s character slice—O(N) time and O(1) extra space."',
        avoidMistake:
          'Relying heavily on regex or library collections when interviewers specifically ask for array/pointer solutions.',
        keyTakeaways: [
          'Practice two-pointer string/array problems manually without built-ins.',
          'Keep Zoho Round 3 console menus responsive, crash-proof, and cleanly OOP-structured.',
        ],
      },
      {
        id: 'zoho-hr-1',
        round: 'hr',
        roundLabel: 'Zoho HR Interview',
        difficulty: 'Easy',
        askedFrequency: 'Asked Consistently',
        interviewerQuestion:
          'Why do you want Zoho instead of moving abroad or chasing short-term venture-funded hype, and what tech product of ours impressed you?',
        whyTheyAsk:
          'Zoho values bootstrapped engineering pride, long-term craftsmanship in India, and people who genuinely use/explore Zoho tools.',
        candidateProfile: 'Selected Candidate · Chennai Offer',
        candidateReply:
          '"Zoho builds over 55 full-scale SaaS suites cleanly from India without relying on investor hype or layoffs—that engineering independence is rare. I explored Zoho Desk and Zoho Creator before interviewing and liked how workflow automation stays responsive without bloat. I want a team where I can take end-to-end ownership of real product features over years rather than chasing quarterly hype."',
        interviewerFollowUp:
          'If your team needs you to switch from frontend UI to backend Java/C++ server logic, how do you feel?',
        candidateFollowUpReply:
          '"Strong fundamentals transfer quickly—understanding the full stack end to end makes me a better product engineer regardless of which side I work on."',
        avoidMistake:
          'Not being able to name even two real Zoho products beyond "Zoho Mail."',
        keyTakeaways: [
          'Explore Zoho CRM, Creator, or Books briefly beforehand and cite concrete engineering traits.',
        ],
      },
    ],
  },

  deloitte: {
    processSummary:
      '3 Rounds: Online Aptitude + Communication Assessment -> Case/Technical Discussion (SQL, Cloud, OOP, Resume Projects) -> HR & Client Consulting Fit',
    hiringFocus: 'Structured business + technical communication, client-ready confidence, cloud/analytics foundations, and teamwork.',
    questions: [
      {
        id: 'deloitte-tech-1',
        round: 'technical',
        roundLabel: 'Technical & Business Case Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked Very Often · USI / India',
        interviewerQuestion:
          'A retail client complains their executive dashboard query takes 18 seconds every morning. How do you explain both the technical fix and business value?',
        whyTheyAsk:
          'Consulting technology engineers must translate technical optimizations (indexing, materialized views) into business outcomes for non-technical clients.',
        candidateProfile: 'Selected Candidate · Analyst (Deloitte USI)',
        candidateReply:
          '"For the client stakeholder, I frame it cleanly: slow dashboards happen because millions of historical sales transactions are recalculated fresh every morning; pre-summarizing daily metrics will bring load times under 1 second so leadership teams start meetings with live numbers immediately. Technically, I inspect the `EXPLAIN ANALYZE` plan first—adding composite indexes on `(order_date, region_id)`, switching `SELECT *` to required columns, and offloading heavy executive aggregates to an incremental Materialized View refreshed overnight."',
        interviewerFollowUp:
          'What is the difference between a regular SQL View and a Materialized View?',
        candidateFollowUpReply:
          '"A standard View stores only the SQL query definition and re-runs it every time you query it; a Materialized View persists the computed result rows physically on disk for fast reads, refreshed periodically or on schedule."',
        avoidMistake:
          'Drowning non-technical stakeholders in database internals without connecting to user/business impact.',
        keyTakeaways: [
          'Speak fluently in both executive clarity and SQL/cloud engineering depth.',
        ],
      },
      {
        id: 'deloitte-hr-1',
        round: 'hr',
        roundLabel: 'Deloitte HR & Client Fit',
        difficulty: 'Easy',
        askedFrequency: 'Asked Nearly Always',
        interviewerQuestion:
          'How do you handle a demanding client stakeholder who repeatedly asks for out-of-scope changes without extending deadlines?',
        whyTheyAsk:
          'Consultants face scope creep constantly—panels check diplomacy, expectation management, and escalation maturity.',
        candidateProfile: 'Selected Candidate · Consultant Track',
        candidateReply:
          '"First, I acknowledge their business goal positively rather than saying flatly "No, that is out of scope." Next, I break down concrete tradeoffs transparently: adding feature X today adds 3 days to testing or shifts deliverable Y into Phase 2. Putting clear options in front of the client with my manager aligned empowers them to prioritize cleanly while protecting team quality and trust."',
        interviewerFollowUp:
          'What if two senior colleagues on your engagement disagree about which option to recommend?',
        candidateFollowUpReply:
          '"Summarize the pros, effort cost, and client risk of both paths in a brief comparison note before the team sync so we present one unified, well-reasoned recommendation to the client."',
        avoidMistake:
          'Saying either "I agree to everything quietly and overwork" or "I tell the client it is not my job."',
        keyTakeaways: [
          'Use constructive "Options & Tradeoffs" framing rather than blunt refusal or silent burnout.',
        ],
      },
    ],
  },

  wipro: {
    processSummary:
      '3 Rounds: NLTH Assessment (Aptitude + Essay + Coding) -> Technical Interview -> HR Interview',
    hiringFocus: 'Basic Java/C/Python syntax, clean logic programs (arrays/strings/recursion), SQL joins, and communication readiness.',
    questions: [
      {
        id: 'wipro-tech-1',
        round: 'technical',
        roundLabel: 'Wipro Technical Interview',
        difficulty: 'Easy',
        askedFrequency: 'Asked Frequently · Project Engineer / Turbo',
        interviewerQuestion:
          'Differentiate `==` vs `.equals()` in Java (or `is` vs `==` in Python), and explain Method Overloading vs Method Overriding.',
        whyTheyAsk:
          'Wipro panels test core language precision to ensure freshers avoid subtle reference bugs in enterprise codebases.',
        candidateProfile: 'Selected Candidate · Wipro Turbo Hire',
        candidateReply:
          '"In Java, `==` compares memory reference addresses for objects (and values for primitives), whereas `.equals()` compares logical content when overridden (like in `String`). That is why `new String("hi") == new String("hi")` is false while `.equals()` is true. Similarly in Python, `==` checks value equality and `is` checks object identity (`id()`). For OOP: Overloading is compile-time polymorphism—same method name with different parameter lists inside one class; Overriding is runtime polymorphism—a subclass providing a custom implementation matching the parent’s exact signature."',
        interviewerFollowUp:
          'Why must `hashCode()` also be overridden whenever you override `equals()`?',
        candidateFollowUpReply:
          '"Collections like `HashMap` and `HashSet` bucket objects using `hashCode()` first before verifying `equals()`. If two equal objects emit different hashes, HashSet treats them as distinct duplicates."',
        avoidMistake:
          'Confusing parameter return type alone as valid method overloading.',
        keyTakeaways: [
          'Always link `equals()` cleanly with `hashCode()` for Java interviews.',
        ],
      },
      {
        id: 'wipro-hr-1',
        round: 'hr',
        roundLabel: 'Wipro HR Interview',
        difficulty: 'Easy',
        askedFrequency: 'Asked Nearly Always',
        interviewerQuestion:
          'How would you deal with a conflict in a team project, and what do you know about Wipro’s business & values?',
        whyTheyAsk:
          'Verifies composed teamwork, professional maturity, and basic preparation about the company.',
        candidateProfile: 'Selected Candidate · Campus Hire',
        candidateReply:
          '"When two teammates clashed over API response naming before our hackathon demo, I suggested meeting for 10 minutes with our frontend mockups open—we tested both payloads quickly against real error handling and agreed on one consistent format within 15 minutes without personal ego. I admire Wipro’s Spirit of Wipro values (intensity to win, acting with sensitivity, and unyielding integrity) alongside its cloud, cybersecurity, and AI transformation work globally."',
        interviewerFollowUp:
          'Are you comfortable signing a service agreement / training bond if applicable to your role?',
        candidateFollowUpReply:
          '"Yes, I view the initial training and first year as an investment in building real enterprise experience, so I am completely comfortable committing cleanly."',
        avoidMistake:
          'Sounding unprepared on basic company details or reacting defensively about disagreements.',
        keyTakeaways: [
          'Focus conflict answers on objective problem resolution, never personal drama.',
        ],
      },
    ],
  },

  accenture: {
    processSummary:
      '3 Stages: Cognitive + Technical + Coding Assessment -> Communication Assessment -> Final Tech + HR Panel Interview',
    hiringFocus: 'Spoken English fluency, resume storytelling, agile collaboration, cloud/automation enthusiasm, and adaptability.',
    questions: [
      {
        id: 'accenture-tech-1',
        round: 'technical',
        roundLabel: 'Tech & Project Storytelling Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently · ASE / AASE',
        interviewerQuestion:
          'Tell me about your capstone project: if 10x more users signed up overnight, what part of your architecture would fail first and how would you fix it?',
        whyTheyAsk:
          'Accenture evaluates architectural awareness beyond classroom demos—understanding bottlenecks before client deployment.',
        candidateProfile: 'Selected Candidate · Advanced ASE Offer',
        candidateReply:
          '"My current project runs a single Node backend writing directly to one PostgreSQL instance with synchronous email notifications on signup. At 10x burst traffic, two things would choke first: blocking SMTP email timeouts tying up request threads, and redundant reads on catalog pages. I would fix that cleanly by moving email sending to an async message queue worker, adding Redis caching on public read endpoints, and placing a stateless load balancer in front of two horizontally scaled app instances."',
        interviewerFollowUp:
          'How do you explain Agile/Scrum standups and code reviews in simple terms?',
        candidateFollowUpReply:
          '"Short 15-minute daily syncs keep blockers visible early without endless meetings, and peer code reviews act as two-pair insurance—catching edge bugs and sharing codebase ownership early."',
        avoidMistake:
          'Saying "My project is already perfect and nothing would ever slow down."',
        keyTakeaways: [
          'Identify bottlenecks honestly—interviewers respect self-aware scaling thinking.',
        ],
      },
      {
        id: 'accenture-hr-1',
        round: 'hr',
        roundLabel: 'HR & Adaptability Round',
        difficulty: 'Easy',
        askedFrequency: 'Asked Every Cycle',
        interviewerQuestion:
          'Tell me about a mistake you made in college or team work and how you ensured it never happened again.',
        whyTheyAsk:
          'Checks accountability, coachability, and proactive attitude.',
        candidateProfile: 'Selected Candidate · ASE Offer',
        candidateReply:
          '"During my first group mini-project, I underestimated integration testing until the final night and didn’t lock API field formats early—causing hours of merge conflicts. After that, I started using shared Postman/OpenAPI schemas on day one and enforcing small daily merges into staging. Every later project integrated smoothly days ahead of schedule."',
        interviewerFollowUp:
          'What excites you about Accenture’s cross-industry technology work?',
        candidateFollowUpReply:
          '"Being able to grow across cloud, data, and AI modernization projects serving healthcare, retail, and finance clients under strong mentorship."',
        avoidMistake:
          'Giving vague answers lacking concrete preventive habits afterward.',
        keyTakeaways: [
          'End failure stories with the concrete process habit that fixed it permanently.',
        ],
      },
    ],
  },

  razorpay: {
    processSummary:
      '4 Rounds: Machine Coding / Live Problem Solving -> Backend / System Architecture (Payments, Ledgers, Idempotency) -> Hiring Manager -> Culture / HR',
    hiringFocus: 'Payment idempotency, ACID double-entry accounting, webhook retries, graceful degradation, and fintech rigor.',
    questions: [
      {
        id: 'razorpay-sd-1',
        round: 'system-design',
        roundLabel: 'FinTech Architecture Round',
        difficulty: 'Hard',
        askedFrequency: 'Razorpay Signature Question',
        interviewerQuestion:
          'A customer clicks "Pay ₹2,500" twice because their mobile network lagged, and meanwhile the bank webhook times out. How do you ensure they are NEVER charged twice?',
        whyTheyAsk:
          'FinTech reliability hinges 100% on Idempotency Keys, state machines, and asynchronous reconciliation.',
        candidateProfile: 'Selected Candidate · Backend SDE-1/2',
        candidateReply:
          '"Every checkout order generates a unique `idempotency_key` before submission. On arrival, the Payments API acquires a short distributed lock/DB unique insert on `(merchant_id, idempotency_key)` and enforces a strict forward-only state machine (`CREATED -> AUTHORIZED -> CAPTURED` or `FAILED`). The duplicate click immediately returns the cached response of the existing payment attempt rather than calling the bank gateway twice. For the timed-out webhook, we store the transaction in `PENDING` state, run exponential backoff status polling against the bank’s Query API, and run hourly reconciliation against bank settlement files—plus auto-refund if two captures ever occur unexpectedly."',
        interviewerFollowUp:
          'Why use a double-entry ledger table instead of just running `UPDATE wallets SET balance = balance - 2500`?',
        candidateFollowUpReply:
          '"Updating a balance column in place destroys audit history. An immutable double-entry ledger recording every debit/credit pair lets finance reconcile every single rupee down to timestamps with full regulatory traceability."',
        avoidMistake:
          'Relying solely on frontend button disabling (`disabled={isSubmitting}`)—network retries and malicious calls still hit the backend.',
        keyTakeaways: [
          'Always enforce server-side idempotency keys and strict state transitions.',
          'Use immutable ledgers + automated bank reconciliation over blind balance mutating.',
        ],
      },
      {
        id: 'razorpay-hr-1',
        round: 'hr',
        roundLabel: 'HR & Ownership Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked in Final Round',
        interviewerQuestion:
          'How do you prioritize debugging a silent edge case affecting 0.2% of merchants vs building a high-visibility feature for sales?',
        whyTheyAsk:
          'FinTech trust breaks when small percentages of failed settlements go uninvestigated.',
        candidateProfile: 'Selected Candidate · SDE Offer',
        candidateReply:
          '"0.2% of millions of daily transactions represents real merchant cash flow and trust—you never ignore money movement bugs. I quantify affected rupee volume & SLA impact immediately to align with product: stabilize or add deterministic fallback alerts for those merchants right away, then schedule the new feature cleanly once core payment reliability is protected."',
        interviewerFollowUp:
          'What motivates you to build financial infrastructure specifically?',
        candidateFollowUpReply:
          '"Seeing seamless UPI, cards, and instant payouts empower small Indian businesses makes high-reliability backend engineering tangibly impactful every day."',
        avoidMistake:
          'Dismissing small error percentages as negligible when money is involved.',
        keyTakeaways: [
          'In FinTech, 0.2% payment failures = real merchant revenue at risk; quantify impact immediately.',
        ],
      },
    ],
  },
};

export const SECTOR_INTERVIEW_TEMPLATES = {
  ai: {
    sectorLabel: 'AI, Cloud Data & ML Systems',
    processNote: '4–5 Rounds: Coding/Data OA -> ML/Data Pipeline & Coding -> Distributed Systems / Evaluation Architecture -> Hiring Manager & Culture Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical Round · Data & AI Pipelines',
        difficulty: 'Hard',
        askedFrequency: 'Core Role Question',
        interviewerQuestion:
          'At {{COMPANY}}, how would you evaluate and debug a RAG or data-processing pipeline whose accuracy suddenly drops in production while latency stays normal?',
        whyTheyAsk:
          'Checks systematic evaluation metrics (retrieval recall vs generation faithfulness), schema drift detection, and silent quality debugging.',
        candidateProfile: 'Selected Candidate · Engineering Offer',
        candidateReply:
          '"When latency looks fine but output quality drops, I isolate retrieval vs synthesis cleanly first using golden evaluation sets. I check whether an upstream document chunker or embedding model mismatch changed chunk boundaries, log top-k retrieved context relevance separately from final output faithfulness, and verify whether prompt/schema updates accidentally truncated crucial context. Running automated regression evals on 200 curated edge queries before promoting prompt or index updates prevents silent quality drops at {{COMPANY}} scale."',
        interviewerFollowUp:
          'What metrics would you alert on daily without burning high LLM evaluation cost?',
        candidateFollowUpReply:
          '"Track deterministic fast proxies continuously—zero-result retrieval rate, citation mismatch rate, schema validation errors, and sampled offline LLM-as-a-judge audits on 2–5% of anonymized traffic."',
        avoidMistake:
          'Eyeballing 3 cherry-picked prompts manually instead of separating retrieval recall from synthesis.',
        keyTakeaways: [
          'Evaluate retrieval and output synthesis independently.',
          'Automate golden-dataset regressions before deployments.',
        ],
      },
      {
        round: 'system-design',
        roundLabel: 'System Design · High-Throughput Compute',
        difficulty: 'Hard',
        askedFrequency: 'Asked Frequently · Backend/Data',
        interviewerQuestion:
          'Design a scalable job ingestion and asynchronous batch execution service for heavy customer workloads at {{COMPANY}}.',
        whyTheyAsk:
          'Tests durable queues, worker autoscaling, dead-letter isolation, and tenant fairness so one giant customer never starves small tenants.',
        candidateProfile: 'Selected Candidate · Platform SDE',
        candidateReply:
          '"I would split control-plane submission from heavy worker execution: an API tier validates jobs, persists metadata in Postgres, and pushes lightweight job IDs onto partitioned queues. Workers pull jobs using visibility timeouts and heartbeats so crashed workers re-queue cleanly without losing state. Crucially, to avoid noisy-neighbor starvation, we enforce per-tenant concurrency quotas or fair round-robin scheduling queues while streaming live progress status back over WebSockets/SSE."',
        interviewerFollowUp:
          'How do you prevent duplicate billing or corrupt artifacts if a worker crashes 90% through a job and retries?',
        candidateFollowUpReply:
          '"Write intermediate results to staged temporary object prefixes and atomically promote/commit output pointers along with an idempotent execution token only upon verified completion."',
        avoidMistake:
          'Running heavy multi-minute compute synchronously inside web HTTP request handlers.',
        keyTakeaways: [
          'Protect multi-tenant latency with per-tenant fair queuing & atomic staging commits.',
        ],
      },
    ],
  },

  security: {
    sectorLabel: 'Cybersecurity, Edge & Networking',
    processNote: '4 Rounds: Systems & Coding OA -> Security/Systems Coding -> Architecture & Threat Modeling -> Cultural & HR Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Systems & Security Technical Round',
        difficulty: 'Hard',
        askedFrequency: 'Signature Industry Question',
        interviewerQuestion:
          'How do you design an edge authentication & distributed rate-limiting layer at {{COMPANY}} that blocks credential-stuffing attacks in milliseconds without slowing normal users?',
        whyTheyAsk:
          'Tests sliding-window vs token-bucket tradeoffs, fail-open vs fail-closed choices, and edge latency awareness.',
        candidateProfile: 'Selected Candidate · Systems / Security Engineer',
        candidateReply:
          '"At the edge, a naive fixed-window counter suffers double bursts right across minute boundaries. A Token Bucket or Sliding Window Counter stored in regional in-memory Redis (via atomic Lua script) keeps per-request overhead sub-millisecond. We key limits flexibly by both IP subnet and normalized account identifier so attackers rotating proxies can’t hammer a single account, and return standard `429 Too Many Requests` with `Retry-After` headers. If rate-limit cache nodes ever degrade, security-critical endpoints (login/admin) fail closed or step up verification while non-sensitive static reads fail open to preserve availability."',
        interviewerFollowUp:
          'How do you revoke a compromised JWT access token immediately if JWTs are stateless?',
        candidateFollowUpReply:
          '"Keep access tokens short-lived (5–15 minutes) paired with server-side revocable Refresh Tokens, and for instant kill switches maintain a lightweight Redis token-revocation denylist (`jti` -> remaining TTL) checked at the API gateway."',
        avoidMistake:
          'Assuming JWT signatures alone allow instant user logout without a revocation strategy.',
        keyTakeaways: [
          'Distinguish when endpoints fail open vs fail closed cleanly.',
          'Pair short-lived JWTs with refresh rotation or `jti` denylists.',
        ],
      },
    ],
  },

  quantfin: {
    sectorLabel: 'FinTech, Banking & Quantitative Systems',
    processNote: '4 Rounds: Quant/Coding OA -> Algorithms, Concurrency & SQL -> Financial Architecture & Risk -> VP / HR Behavioral',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical Round · Concurrency & Financial Accuracy',
        difficulty: 'Hard',
        askedFrequency: 'Asked Consistently Across FinTech',
        interviewerQuestion:
          'Suppose two concurrent API requests try to transfer money from Account A to Account B and Account B to Account A simultaneously. How do you prevent deadlocks and negative balances at {{COMPANY}}?',
        whyTheyAsk:
          'Directly verifies lock ordering / pessimistic vs optimistic concurrency and financial ACID consistency.',
        candidateProfile: 'Selected Candidate · Backend / Quant Developer',
        candidateReply:
          '"Acquiring row locks in inconsistent order (`lock(A) -> lock(B)` in Thread 1 and `lock(B) -> lock(A)` in Thread 2) triggers classic circular-wait deadlocks. The cleanest fix at {{COMPANY}} scale is canonical resource lock ordering: always sort involved account IDs ascending (`first = min(fromId, toId)`, `second = max(fromId, toId)`) and execute `SELECT ... FOR UPDATE` in that fixed global order inside one ACID transaction, verifying `balance >= amount` before posting double-entry ledger rows."',
        interviewerFollowUp:
          'What if two accounts live across different database shards?',
        candidateFollowUpReply:
          '"Use a deterministic reservation ledger / Saga state machine (`DEBIT_PENDING -> CREDIT_APPLIED -> SETTLED`) with compensating rollback credit + idempotency keys rather than holding slow distributed 2PC locks across shards."',
        avoidMistake:
          'Checking account balance in application memory before subtracting without DB locks or ordering.',
        keyTakeaways: [
          'Eliminate deadlocks via canonical ascending lock order.',
          'Prefer Saga + double-entry reservations across distributed database shards.',
        ],
      },
      {
        round: 'system-design',
        roundLabel: 'System Design · Low-Latency Audit & Ledger',
        difficulty: 'Hard',
        askedFrequency: 'Asked Often · FinTech & Banks',
        interviewerQuestion:
          'How do you architect a high-throughput transaction notification & fraud-check pipeline at {{COMPANY}} without delaying user checkout?',
        whyTheyAsk:
          'Checks synchronous critical-path vs async risk scoring and zero-data-loss durability.',
        candidateProfile: 'Selected Candidate · Senior / SDE-1 Offer',
        candidateReply:
          '"Keep fast deterministic rules (velocity cap, blocklist, balance reserve) inline on the synchronous path within ~15ms, then use the Transactional Outbox pattern—writing the committed payment event into an `outbox` table in the same DB transaction so a relay publishes reliably to Kafka. Downstream consumers independently handle heavy ML anomaly scoring, receipts, and analytics without ever dropping an event if Kafka lags."',
        interviewerFollowUp:
          'Why use an Outbox table instead of simply publishing to Kafka right after DB commit?',
        candidateFollowUpReply:
          '"If the app crashes right between DB commit and `kafka.send()`, the payment succeeds silently without emitting the downstream event—Outbox guarantees at-least-once event parity atomically."',
        avoidMistake:
          'Performing dual writes (DB + Kafka) with zero outbox or retry guarantee.',
        keyTakeaways: [
          'Use the Transactional Outbox pattern to solve dual-write failures cleanly.',
        ],
      },
    ],
  },

  saas: {
    sectorLabel: 'Cloud SaaS, APIs & Developer Platforms',
    processNote: '3–4 Rounds: Practical Coding OA -> API / Full-Stack & Architecture -> Product & Debugging Deep Dive -> HR / Culture Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical & API Reliability Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently in SaaS',
        interviewerQuestion:
          'Customers on {{COMPANY}} rely on webhooks to sync data in real time. How do you ensure webhook delivery is reliable, ordered when needed, and safe against slow customer servers?',
        whyTheyAsk:
          'Every SaaS platform hits webhook failures—blocking worker threads on slow client endpoints takes down your whole platform.',
        candidateProfile: 'Selected Candidate · Product Engineer',
        candidateReply:
          '"Never dispatch customer webhooks synchronously on core API request paths. Enqueue events with HMAC SHA-256 request signatures so receivers verify authenticity, enforce tight connection/read timeouts (e.g., 5s), and retry failures with exponential backoff + jitter. Crucially, add a per-endpoint Circuit Breaker so if one customer’s server hangs for 30 minutes, we quarantine their backlog safely without exhausting shared workers for healthy tenants."',
        interviewerFollowUp:
          'How can a customer protect against replay attacks if someone intercepts a webhook request?',
        candidateFollowUpReply:
          '"Sign both a delivery timestamp header and request payload together in the HMAC signature so receivers reject webhooks older than 5 minutes."',
        avoidMistake:
          'Retrying synchronously in an immediate `for` loop inside the main request thread.',
        keyTakeaways: [
          'Include HMAC + timestamp anti-replay signatures and per-tenant circuit breakers.',
        ],
      },
    ],
  },

  gaming: {
    sectorLabel: 'Interactive Media, Graphics & Real-Time Apps',
    processNote: '4 Rounds: Algorithms & Math OA -> Real-Time Performance / Engine Coding -> System State Sync -> Culture & Collaboration Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Real-Time Engineering Round',
        difficulty: 'Hard',
        askedFrequency: 'Core Graphics / Real-Time Question',
        interviewerQuestion:
          'At {{COMPANY}}, how do you keep real-time multiplayer state or live collaborative UI smooth at 60fps when network packets arrive delayed or jittery?',
        whyTheyAsk:
          'Probes client-side prediction, interpolation, memory churn reduction, and authoritative server reconciliation.',
        candidateProfile: 'Selected Candidate · Real-Time SWE',
        candidateReply:
          '"For responsive feel, the client predicts local actions immediately without waiting a full round-trip, while rendering remote players slightly buffered in the past using smooth snapshot interpolation. Every authoritative server snapshot carries the last processed input sequence ID—if client prediction diverges, we replay unacknowledged inputs forward cleanly. On performance, we reuse object pools for frequent frame allocations so garbage collection spikes never cause dropped 16ms frames."',
        interviewerFollowUp:
          'Why keep physics/authority on the server instead of trusting client coordinates?',
        candidateFollowUpReply:
          '"Never trust client-computed positions or damage—clients validate responsiveness visually, while the server enforces authoritative bounds and cooldowns to stop tampering."',
        avoidMistake:
          'Allocating thousands of temporary objects inside per-frame `update()` loops or blocking rendering on synchronous server ACKs.',
        keyTakeaways: [
          'Combine local prediction + server reconciliation + object pooling for smooth 60fps.',
        ],
      },
    ],
  },

  hardware: {
    sectorLabel: 'Core Systems, Embedded, Automotive & Hardware',
    processNote: '3–4 Rounds: Core Aptitude + C/C++/Embedded & DSA -> Systems Architecture & Debugging -> Reliability / HR Round',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Core Systems & Embedded Round',
        difficulty: 'Hard',
        askedFrequency: 'Core Hardware / Embedded Standard',
        interviewerQuestion:
          'Explain `volatile` vs atomic variables in C/C++, and how you debug an intermittent crash or race inside an embedded/systems module at {{COMPANY}}.',
        whyTheyAsk:
          'Tests deep compiler/CPU memory-model rigor—critical where software controls physical vehicles, chips, or factory hardware.',
        candidateProfile: 'Selected Candidate · Embedded / Systems SDE',
        candidateReply:
          '"`volatile` only tells the compiler not to cache reads/writes in registers because hardware registers or an ISR can mutate that address externally—it does NOT provide atomicity or memory barriers across cores! For safe thread/core coordination, we need hardware atomics (`std::atomic`) or explicit synchronization primitives. To debug intermittent crashes, I enable core dumps / watchdogs, check stack overflow bounds, inspect shared ISR buffers for missing memory barriers, and write deterministic stress-replay harnesses to reproduce timing windows reliably."',
        interviewerFollowUp:
          'Why should you avoid dynamic heap allocation (`malloc`/`new`) inside safety-critical interrupt handlers or real-time control loops?',
        candidateFollowUpReply:
          '"Dynamic heap allocation has unpredictable worst-case latency, locks shared heap structures (risking ISR deadlock), and introduces heap fragmentation over months of continuous uptime—static pre-allocated pools keep timing deterministic."',
        avoidMistake:
          'Thinking `volatile` makes multi-threaded increments thread-safe.',
        keyTakeaways: [
          'Explain clearly why `volatile` != atomicity.',
          'Favor fixed pre-allocated memory pools in deterministic control loops.',
        ],
      },
    ],
  },

  pharma: {
    sectorLabel: 'Healthcare, Life Sciences & Regulated Tech',
    processNote: '3–4 Rounds: Analytical + Tech OA -> Software/Data Validation & SQL/Cloud -> Compliance, Quality & HR Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical & Data Integrity Round',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently · Life Sciences IT',
        interviewerQuestion:
          'In healthcare or clinical trial software at {{COMPANY}}, why is soft-deleting with full audit trails critical compared to `DELETE FROM table`, and how do you structure audit logs cleanly?',
        whyTheyAsk:
          'Life sciences systems adhere to strict regulatory compliance (FDA/GxP), demanding immutable history and zero unrecorded mutations.',
        candidateProfile: 'Selected Candidate · Software Engineer',
        candidateReply:
          '"Regulated clinical and pharma records can never lose historical accountability (`WHO changed WHAT field, FROM old_value, TO new_value, WHEN, and WHY`). Hard SQL deletes break auditability and orphan historical reports. Instead, we enforce soft deletes (`is_archived`, `archived_at`) paired with append-only immutable audit tables capturing user ID, UTC timestamp, reason code, and before/after JSON diffs inside the exact same DB transaction so no edit ever passes unlogged."',
        interviewerFollowUp:
          'How do you keep those append-only audit tables from slowing down live transactional queries over 5 years?',
        candidateFollowUpReply:
          '"Partition audit tables cleanly by year/month, keep indexes lean on `(entity_id, created_at)`, and offload historical archives older than 1–2 years onto compressed cold queryable storage."',
        avoidMistake:
          'Recommending hard deletes or modifying production data manually via SQL scripts without audit justification.',
        keyTakeaways: [
          'Design append-only, transactional audit logs partitioned by time.',
        ],
      },
    ],
  },

  consulting: {
    sectorLabel: 'IT Services, Engineering & Advisory',
    processNote: '3 Rounds: Aptitude + Coding Assessment -> Technical Fundamentals & Project Deep Dive -> Managerial & HR Alignment',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical Round · Full-Stack & Core CS',
        difficulty: 'Medium',
        askedFrequency: 'Asked in 85%+ Campus/Lateral Loops',
        interviewerQuestion:
          'Walk through how a browser request travels from typing a URL to rendering data from a database in your full-stack project, and explain HTTP status codes you used at {{COMPANY}}.',
        whyTheyAsk:
          'Verifies complete end-to-end engineering clarity (DNS -> TLS -> Load Balancer -> API/Auth -> SQL -> JSON Response) without knowledge gaps.',
        candidateProfile: 'Selected Candidate · Software Engineer',
        candidateReply:
          '"Typing the URL resolves DNS to the server IP, completes TCP + TLS handshake, and reaches the API server over HTTPS. Middleware parses JWT/session cookies, validates input payloads, and executes parameterized SQL queries against the database to prevent SQL injection. We return semantic status codes: `200/201` on success/creation, `400` on validation issues, `401/403` for unauthenticated vs forbidden access, `409` on duplicate conflicts, and `500` only for unexpected server errors—never silently returning `200 OK` with `{ error: true }`."',
        interviewerFollowUp:
          'Why do we use parameterized SQL queries (`$1`, `?`) instead of template string concatenation?',
        candidateFollowUpReply:
          '"Concatenating raw user input lets attackers inject SQL syntax like `\' OR 1=1--`; parameterized prepared statements treat user input strictly as literal data separated from the compiled SQL query plan."',
        avoidMistake:
          'Returning HTTP 200 for failed validations or glossing over SQL injection defense.',
        keyTakeaways: [
          'Trace client -> network -> auth -> parameterized SQL -> semantic status cleanly.',
        ],
      },
    ],
  },

  general: {
    sectorLabel: 'Product & Software Engineering',
    processNote: '3–4 Rounds: Online Coding/Aptitude -> Core DSA & Project Deep Dive -> Architecture/Design -> HR & Cultural Fit',
    questions: [
      {
        round: 'technical',
        roundLabel: 'Technical Round · Problem Solving & DB',
        difficulty: 'Medium',
        askedFrequency: 'Frequently Asked Core Round',
        interviewerQuestion:
          'When an application API endpoint backed by SQL slows down under growing user traffic at {{COMPANY}}, walk through your step-by-step diagnosis.',
        whyTheyAsk:
          'Distinguishes engineers who profile systematically (N+1 queries, missing indexes, connection pool exhaustion) from people who blindly guess.',
        candidateProfile: 'Selected Candidate · Software Engineer',
        candidateReply:
          '"First I check logs/APM breakdown to separate slow DB queries from external HTTP calls or CPU serialization. Next, I inspect slow SQL logs with `EXPLAIN ANALYZE`—typically spotting N+1 query loops inside an ORM (`for` loop running 50 `SELECT`s instead of 1 `JOIN`/`IN` batch) or full table scans missing a composite index on the `WHERE + ORDER BY` columns. Third, I verify connection pool saturation and add Redis read-through caching only after fixing the root SQL plan."',
        interviewerFollowUp:
          'Why not simply put an index on every single column of a table?',
        candidateFollowUpReply:
          '"Every extra index slows down `INSERT/UPDATE/DELETE` writes because every B-Tree index must be updated and consumes extra RAM/disk, so indexes should target high-selectivity query predicates purposefully."',
        avoidMistake:
          'Throwing caching on top of broken N+1 queries as a first instinct instead of fixing the query.',
        keyTakeaways: [
          'Always profile first (`EXPLAIN ANALYZE`) and watch out for N+1 ORM loops.',
        ],
      },
    ],
  },
};

export const UNIVERSAL_HR_AND_BEHAVIORAL_BANK = [
  {
    key: 'hr-intro-why',
    round: 'hr',
    roundLabel: 'HR Round · Motivation & Fit',
    difficulty: 'Easy',
    askedFrequency: 'Asked in 95% of Interviews',
    interviewerQuestion:
      '"Walk me through your background briefly, and specifically why do you want to join {{COMPANY}} right now?"',
    whyTheyAsk:
      'Tests communication conciseness (90 seconds, not a 6-minute life story) and checks whether you researched {{COMPANY}} instead of mass-applying blindly.',
    candidateProfile: 'Selected Candidate · Verified Offer',
    candidateReply:
      '"I am an engineer focused on building clean, reliable {{SECTOR_HINT}} software—most recently I built [Key Project/Internship], solving [concrete bottleneck/result with metrics]. What specifically draws me to {{COMPANY}} is your engineering focus in {{SECTOR_LABEL}}, where software reliability and real user scale matter deeply. I want to contribute quickly with strong fundamentals in coding, SQL, and collaborative debugging while growing with a high-bar engineering team."',
    interviewerFollowUp:
      'Where do you see your technical skills growing in the first 6 months here?',
    candidateFollowUpReply:
      '"In the first 30–60 days, mastering your codebase conventions, deployment CI/CD, and observability tools; by 6 months, independently owning end-to-end features, production monitoring, and crisp code reviews."',
    avoidMistake:
      'Reciting your 10th-grade marks/hobbies list OR saying "I just need any job right now / you guys pay well."',
    keyTakeaways: [
      'Follow the 90-second formula: Current Focus -> Proof via 1 Project/Metric -> Specific Reason for {{COMPANY}}.',
    ],
  },
  {
    key: 'hr-compensation-notice',
    round: 'hr',
    roundLabel: 'HR Round · Expectations & Relocation',
    difficulty: 'Medium',
    askedFrequency: 'Final HR Screening',
    interviewerQuestion:
      '"What are your salary expectations for this role at {{COMPANY}}, and how soon could you join or relocate?"',
    whyTheyAsk:
      'Tests professionalism, market realism, and whether expectations match band flexibility without awkwardness or underselling.',
    candidateProfile: 'Selected Candidate · Final Offer',
    candidateReply:
      '"My primary priority is finding the right engineering role at {{COMPANY}} where I can learn rapidly and make measurable impact. While I am flexible and open to your standard compensation band for this level, based on market benchmarks for my skills in {{SECTOR_LABEL}}, I would expect something competitive within your structured range once we align on exact scope. Regarding joining and location, I am completely ready to relocate/join cleanly as per schedule."',
    interviewerFollowUp:
      'Do you have any competing offers or ongoing interviews right now?',
    candidateFollowUpReply:
      '"I am keeping a couple of conversations open responsibly, but {{COMPANY}} is genuinely my top choice because of the team culture and technical scope—if things align, I am ready to commit promptly."',
    avoidMistake:
      'Giving an abrasive ultimatum on the first call OR naming an unrealistic arbitrary figure.',
    keyTakeaways: [
      'Anchor politely around role scope and standard market bands without boxing yourself in prematurely.',
    ],
  },
  {
    key: 'beh-conflict-star',
    round: 'behavioral',
    roundLabel: 'Behavioral Round · Conflict & Ownership',
    difficulty: 'Medium',
    askedFrequency: 'Asked Frequently · All Levels',
    interviewerQuestion:
      '"Tell me about a time a project requirement changed late or a teammate strongly disagreed with your engineering design. How did you resolve it?"',
    whyTheyAsk:
      'Checks emotional maturity, data-driven decision-making, and teamwork using the STAR (Situation, Task, Action, Result) framework.',
    candidateProfile: 'Selected Candidate · Behavioral Pass',
    candidateReply:
      '"(Situation) Three days before our submission/release, a teammate pushed to skip input sanitization and automated edge tests to deliver an extra dashboard chart faster. (Task) As module owner, I needed us to ship both safely without burning trust. (Action) I sat down with them for 15 minutes, wrote out the security/crash risk on invalid user input, and proposed extracting the core validation helper in 40 minutes while pairing on a simpler Version-1 chart widget. (Result) We shipped on schedule with zero crashes during testing, and the helper caught three malformed payload bugs in week one."',
    interviewerFollowUp:
      'Looking back, what could you have done earlier to avoid that last-minute friction?',
    candidateFollowUpReply:
      '"Agreed on explicit "Definition of Done" criteria on day one—listing mandatory validation and test coverage before anyone estimated extra nice-to-have UI features."',
    avoidMistake:
      'Turning teammates into villains or failing to state a concrete measurable result.',
    keyTakeaways: [
      'Use crisp STAR framing: clear personal Action and verifiable Result.',
      'Always address what you learned proactively afterward.',
    ],
  },
  {
    key: 'beh-pressure-deadline',
    round: 'behavioral',
    roundLabel: 'Managerial & HR · Tight Deadlines',
    difficulty: 'Medium',
    askedFrequency: 'Asked Often · Campus & Experienced',
    interviewerQuestion:
      '"Tell me about a time you had multiple urgent tasks due at the exact same time and couldn’t finish everything ideally—how did you prioritize?"',
    whyTheyAsk:
      'Evaluates triage judgment, transparent early communication, and calm prioritization under stress.',
    candidateProfile: 'Selected Candidate · Managerial Pass',
    candidateReply:
      '"During finals week alongside my internship sprint, a critical staging bug surfaced the same afternoon as an API integration milestone. I sorted tasks strictly by user/blocking impact: (1) unblock teammates and fix the crash affecting staging within 90 minutes, (2) finish the core API endpoint contract cleanly with tests, and (3) proactively inform my lead by noon that UI polish for secondary filters would shift by 24 hours. Communicating early kept downstream frontend work unblocked and everything shipped cleanly."',
    interviewerFollowUp:
      'How do you avoid burning out when urgent deadlines stack up?',
    candidateFollowUpReply:
      '"Write down exact priority slices instead of context-switching frantically, take short focused breaks between milestones, and automate repetitive manual test steps quickly so effort compounds."',
    avoidMistake:
      'Pretending you never miss estimates or silently staying up late without flagging slipping dependencies to stakeholders.',
    keyTakeaways: [
      'Prioritize by downstream blocking impact + communicate schedule shifts early.',
    ],
  },
  {
    key: 'tech-dsa-tradeoff',
    round: 'technical',
    roundLabel: 'Technical Round · Algorithms & Data Structures',
    difficulty: 'Medium',
    askedFrequency: 'Universal Technical Screening',
    interviewerQuestion:
      '"How do you choose between a Hash Map, a Balanced Tree / Sorted Array + Binary Search, and a Heap (Priority Queue) in coding interviews at {{COMPANY}}?"',
    whyTheyAsk:
      'Tests whether you truly understand Big-O tradeoffs, ordering vs O(1) lookup, and streaming Top-K constraints beyond memorizing solutions.',
    candidateProfile: 'Selected Candidate · Technical Pass',
    candidateReply:
      '"I pick based on the access pattern required: when I only need fast O(1) average exact lookup/frequency counting (e.g., Two Sum, duplicate check), I pick a Hash Map. When I need ordered queries—like nearest value `lower_bound`, range queries `[L..R]`, or deterministic sorted order—I pick Sorting + Binary Search or a Balanced BST (`O(log N)`). And when processing continuous streams where I only care about the Top-K smallest/largest elements cleanly in `O(N log K)` time without sorting everything in memory, a Heap is ideal."',
    interviewerFollowUp:
      'When can a Hash Map degrade from O(1) toward O(N), and how do languages guard against it?',
        candidateFollowUpReply:
      '"Under heavy hash collisions (poor hash functions or adversarial keys); modern implementations like Java’s `HashMap` convert long collision chains into balanced Red-Black Trees (`O(log N)` worst case), and hash randomization resists collision attacks."',
    avoidMistake:
      'Always saying "HashMap is fastest for everything" without addressing range queries, ordering, or memory.',
    keyTakeaways: [
      'Match data structures to exact query patterns: Exact -> Hash, Ordered/Range -> BST/Binary Search, Top-K -> Heap.',
    ],
  },
  {
    key: 'sd-caching-scale',
    round: 'system-design',
    roundLabel: 'System Design · Caching & Reliability',
    difficulty: 'Medium',
    askedFrequency: 'Asked Across Backend & Full-Stack Loops',
    interviewerQuestion:
      '"If you add Redis caching in front of {{COMPANY}}’s database, what goes wrong when data updates or cache keys expire under heavy traffic, and how do you handle it?"',
    whyTheyAsk:
      'Separates candidates who superficially drop Redis boxes onto diagrams from engineers who understand stale data, cache stampedes, and eviction policies.',
    candidateProfile: 'Selected Candidate · Backend / SDE',
    candidateReply:
      '"Three classic failure modes appear right away: stale reads on updates, cache stampedes (thundering herd), and eviction under memory pressure. For writes, I use Cache-Aside: update the database first, then invalidate/delete the cache key rather than trying to compute dual writes cleanly. To prevent 5,000 requests hitting the DB simultaneously when a hot key expires, I combine random TTL jitter (e.g., `60s +/- 10s`), request coalescing (singleflight locks per key), and LRU/LFU eviction caps with graceful DB fallback if Redis is unreachable."',
    interviewerFollowUp:
      'Why invalidate (delete) the cache key on DB update instead of always updating the cache value directly?',
    candidateFollowUpReply:
      '"Two concurrent writes updating DB then Cache out of order (`T1 DB -> T2 DB -> T2 Cache -> T1 Cache`) leave stale `T1` stuck in cache! Invalidating cleanly ensures the next read refills fresh committed state."',
    avoidMistake:
      'Saying "Just use Redis and set TTL to 1 hour" without addressing stale writes or stampedes.',
    keyTakeaways: [
      'Explain Cache-Aside invalidation order, TTL jitter, and singleflight anti-stampede locking.',
    ],
  },
];
