export const EXTRA_COMPANY_DOSSIERS = {
  meta: {
    processSummary:
      '4–5 Rounds: Technical Phone Screen (2 Medium DSA in 45m) -> 2 Coding Rounds -> System Design -> Behavioral ("Move Fast & Impact")',
    hiringFocus: 'Fast bug-free code under strict 20-minute-per-problem timing, dry-run tracing without IDE autocomplete, and proactive direct collaboration.',
    questions: [
      {
        id: 'meta-tech-1',
        round: 'technical',
        roundLabel: 'Coding Round · Speed & Accuracy',
        difficulty: 'Hard',
        askedFrequency: 'Top Meta Screened Pattern',
        interviewerQuestion:
          'Given two binary trees or nested nested structures / LCA with parent pointers, find the Lowest Common Ancestor of two nodes in O(H) time and O(1) extra space.',
        whyTheyAsk:
          'Meta expects near-zero bugs without running code—candidate must trace null checks and unequal depths smoothly out loud.',
        candidateProfile: 'Selected Candidate · E4 SWE Offer',
        candidateReply:
          '"With parent pointers available, this maps identically to finding the intersection of two linked lists without using a HashSet! I initialize pointers `a = p` and `b = q`. In each step, if `a` reaches null I redirect it to `q`, otherwise move `a = a.parent`; similarly redirect `b` to `p`. Because both travel exact distance `depth(p) + depth(q) - 2*depth(lca) + sharedTail`, they collide cleanly at the LCA in at most two passes using strictly O(1) memory."',
        interviewerFollowUp:
          'Walk through an edge case where `p` is itself an ancestor of `q`.',
        candidateFollowUpReply:
          '"`a` hits null slightly earlier and hops to `q`, while `b` walks upward cleanly so both align at `p`—since `a === b === p`, the loop terminates immediately returning `p`."',
        avoidMistake:
          'Using a `Set<Node>` (O(H) memory) without noticing the parent-pointer intersection O(1) space approach.',
        keyTakeaways: [
          'Always dry-run your code line by line on an asymmetric example before saying "done".',
        ],
      },
      {
        id: 'meta-beh-1',
        round: 'behavioral',
        roundLabel: 'Jedi / Behavioral Round',
        difficulty: 'Medium',
        askedFrequency: 'Meta Behavioral Core',
        interviewerQuestion:
          'Tell me about a time you received blunt, unexpected critical feedback and how you changed behavior immediately.',
        whyTheyAsk:
          'Meta’s open feedback culture values zero defensiveness and rapid constructive action.',
        candidateProfile: 'Selected Candidate · SWE Offer',
        candidateReply:
          '"After my first technical design review, a staff reviewer pointed out my PRs combined refactoring with feature edits, making reviews frustratingly slow. Instead of defending that they were related, I thanked them, split that PR cleanly into two atomic changes the same afternoon, and adopted a strict 250-line PR rule with focused descriptions. My review turnaround dropped from 3 days to under 4 hours."',
        interviewerFollowUp:
          'Have you ever had to give difficult feedback upward or to a peer?',
        candidateFollowUpReply:
          '"Yes—focused strictly on specific code/behavior impact rather than personality, shared privately with actionable examples."',
        avoidMistake:
          'Framing critical feedback defensively or claiming nobody has ever critiqued your work.',
        keyTakeaways: [
          'Respond to feedback with curiosity, quick iteration, and measurable improvement.',
        ],
      },
    ],
  },

  nvidia: {
    processSummary:
      '4–5 Rounds: C++/Systems + DSA OA -> Low-Level Memory/Bitwise/Concurrency -> Systems Architecture / Domain Deep Dive -> Hiring Manager & HR',
    hiringFocus: 'Memory layout, pointers, parallelism/mutexes, GPU/SIMD intuition, and clean hardware-aware optimization.',
    questions: [
      {
        id: 'nvidia-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round · Memory & Parallelism',
        difficulty: 'Hard',
        askedFrequency: 'Asked Often at NVIDIA',
        interviewerQuestion:
          'How do you implement an aligned memory allocator (`aligned_malloc` / `aligned_free`), and why does Structure-of-Arrays (SoA) outperform Array-of-Structures (AoS) on cache & GPU SIMD?',
        whyTheyAsk:
          'NVIDIA builds systems where pointer math, cache-line locality, and coalesced memory access determine 10x speedups.',
        candidateProfile: 'Selected Candidate · Systems SWE',
        candidateReply:
          '"For `aligned_malloc(size, alignment)`, we allocate `size + (alignment - 1) + sizeof(void*)` raw bytes, round the usable data pointer upward to the next multiple of `alignment` (`(addr + alignMask) & ~alignMask`), and store the original base pointer right in the bytes immediately preceding that aligned user pointer so `aligned_free` frees the exact original address. On SoA vs AoS: when kernels scan only `.x` and `.velocity` across 10M particles, Array-of-Structures drags unused fields into precious cache lines and wastes memory bandwidth; Structure-of-Arrays packs identical fields contiguously for coalesced loads and SIMD vector lanes."',
        interviewerFollowUp:
          'What happens if two CPU threads increment adjacent counters inside the same 64-byte struct repeatedly?',
        candidateFollowUpReply:
          '"False sharing—both cores bounce ownership of the shared 64-byte CPU cache line endlessly despite touching different fields. Padding hot per-thread counters cleanly to separate 64-byte cache-line boundaries eliminates the stalls."',
        avoidMistake:
          'Forgetting where to store the original unaligned base pointer so `free()` doesn’t crash.',
        keyTakeaways: [
          'Demonstrate concrete CPU cache-line & coalesced memory access fluency.',
        ],
      },
    ],
  },

  swiggy: {
    processSummary:
      '4 Rounds: DSA / Problem Solving OA -> Machine Coding (Cart / Delivery Engine) -> Distributed Systems & Scale -> Hiring Manager / Culture',
    hiringFocus: 'Real-time geolocation scale, surge pricing/batching, lunch/dinner traffic bursts, and pragmatic trade-offs.',
    questions: [
      {
        id: 'swiggy-sd-1',
        round: 'system-design',
        roundLabel: 'System Design · Live Tracking & ETA',
        difficulty: 'Hard',
        askedFrequency: 'Swiggy / Zomato Signature Round',
        interviewerQuestion:
          'When 500,000 delivery partners send GPS updates every 5 seconds at dinner peak, how do you ingest locations efficiently and match nearby riders without overwhelming the database?',
        whyTheyAsk:
          'Tests spatial indexing (Geohash / H3 / Quadtree), write-heavy time-series ingestion, and hot-vs-cold location separation.',
        candidateProfile: 'Selected Candidate · Backend SDE-1',
        candidateReply:
          '"500k pings every 5 seconds equals 100,000 writes/sec—updating rows in SQL on every ping would burn IOPS instantly. Instead, rider clients push lightweight UDP/WebSocket/HTTP pings into a fast Location Ingestion Gateway piped into Kafka/in-memory Geo-Grid buckets keyed by Uber H3 or Geohash cells (`city:cell_id`). Active rider live coordinates stay in ephemeral Redis Geo/hash structures with short TTLs for O(1) neighborhood dispatch lookup, while historical breadcrumbs flush asynchronously in batch chunks to S3/time-series storage for ETA analytics and dispute audits."',
        interviewerFollowUp:
          'How do you avoid assigning the same rider concurrently to two orders during rapid matching?',
        candidateFollowUpReply:
          '"Reserve candidate rider availability atomically in Redis (`SET rider_lock:id order_id NX EX 15`) before sending the order ping—releasing immediately on reject/timeout."',
        avoidMistake:
          'Running SQL `UPDATE drivers SET lat=?, lng=?` 100k times per second directly against PostgreSQL.',
        keyTakeaways: [
          'Separate hot ephemeral dispatch coordinates from batched audit trail storage.',
        ],
      },
    ],
  },

  jpmorgan: {
    processSummary:
      '3–4 Rounds: HireVue / HackerRank OA (DSA + Behavioral Video) -> Superday Technical + Code for Good / Design -> Executive HR Round',
    hiringFocus: 'Java/Spring or Python APIs, SQL/ACID consistency, clean OOP, cloud resilience, and financial ethics.',
    questions: [
      {
        id: 'jpmorgan-tech-1',
        round: 'technical',
        roundLabel: 'Superday Technical Interview',
        difficulty: 'Medium',
        askedFrequency: 'Asked Frequently · SEP / SDE',
        interviewerQuestion:
          'Explain how Spring Boot / REST microservices handle retries gracefully without creating duplicate financial trades or account updates.',
        whyTheyAsk:
          'Investment banking platforms cannot afford duplicate wire executions during transient network timeouts.',
        candidateProfile: 'Selected Candidate · Software Engineer Program (SEP)',
        candidateReply:
          '"First, only retry safe idempotent operations automatically (`GET`, `PUT` with client-generated request UUIDs) using bounded exponential backoff with jitter and a Circuit Breaker so struggling downstream bank services aren’t flooded during recovery. Second, persist every external client `idempotency_token` inside a unique SQL constraint alongside request hash + stored response inside the same ACID transaction—if a retried network call arrives, return the exact previously committed result instead of executing twice."',
        interviewerFollowUp:
          'What is the difference between Thread Safety via `synchronized` vs `ConcurrentHashMap` in Java?',
        candidateFollowUpReply:
          '"`Collections.synchronizedMap` locks the entire map on every operation, serializing all threads; `ConcurrentHashMap` uses bucket-level CAS / fine-grained locking plus lock-free reads, letting concurrent requests scale smoothly."',
        avoidMistake:
          'Retrying non-idempotent POST operations blindly on 500/timeout errors.',
        keyTakeaways: [
          'Combine Circuit Breakers + jittered retries + transactional idempotency tokens.',
        ],
      },
    ],
  },

  samsung: {
    processSummary:
      '3–4 Rounds: Samsung SWC Pro Coding Test (3 Hrs · 1 Graph/Backtracking/Simulation problem, C++/Java/Python without extra heavy imports) -> Technical Interview -> HR Round',
    hiringFocus: 'Strong recursion/BFS/DFS/DP simulation coding cleanly in 1 file, C/C++ OS pointers, Android/System performance, and persistence.',
    questions: [
      {
        id: 'samsung-tech-1',
        round: 'technical',
        roundLabel: 'Samsung R&D · Technical & SWC Round',
        difficulty: 'Hard',
        askedFrequency: 'Samsung R&D Standard',
        interviewerQuestion:
          'How do you optimize recursive grid/graph DFS backtracking solutions when Samsung SWC limits memory & recursion depth and restricts STL shortcuts?',
        whyTheyAsk:
          'Samsung’s famous 3-hour coding test penalizes excessive memory allocations and naive exponential search.',
        candidateProfile: 'Selected Candidate · SRI-Bangalore / Noida',
        candidateReply:
          '"First, calculate upper bounds carefully before coding—switching recursive DFS to iterative BFS with static fixed-size ring buffers avoids stack overflow and allocation overhead. Second, apply aggressive branch-and-bound pruning: track visited bitmasks or global `bestAnswer` early so partial branches already worse than `bestAnswer` exit immediately, and precompute adjacency/distances outside the search loop so inner transitions run in O(1)."',
        interviewerFollowUp:
          'Why can recursion without tail optimization crash on 100,000-node DFS trees?',
        candidateFollowUpReply:
          '"Each nested stack frame eats ~32–128 bytes on the limited OS thread call stack (typically 1–8 MB), exhausting stack memory around 50k–100k frames—switching to an explicit heap stack avoids stack overflows cleanly."',
        avoidMistake:
          'Allocating fresh `vector`/`ArrayList` objects inside inner backtracking calls.',
        keyTakeaways: [
          'Pre-allocate static buffers cleanly and prune dead search branches aggressively.',
        ],
      },
    ],
  },

  bosch: {
    processSummary:
      '3 Rounds: Technical + Aptitude Online Test -> Core Engineering / Embedded / Full-Stack Technical Panel -> HR Interview',
    hiringFocus: 'C/Embedded C, RTOS interrupts/watchdogs, CAN/automotive safety protocols or modern cloud/IoT telemetry, plus German engineering thoroughness.',
    questions: [
      {
        id: 'bosch-tech-1',
        round: 'technical',
        roundLabel: 'Technical Round · Embedded & Automotive IoT',
        difficulty: 'Medium',
        askedFrequency: 'Core Bosch Software Round',
        interviewerQuestion:
          'Explain Priority Inversion in an RTOS (Real-Time Operating System) and how Priority Inheritance solves it safely in automotive ECUs.',
        whyTheyAsk:
          'Real-time braking, steering, and ADAS modules rely strictly on deterministic task preemption.',
        candidateProfile: 'Selected Candidate · Embedded Software Engineer',
        candidateReply:
          '"Priority Inversion happens when a low-priority task holds a shared mutex needed by a high-priority critical task, while a medium-priority task preempts the low-priority task continuously—starving the urgent high-priority task indefinitely! Priority Inheritance fixes this cleanly: the RTOS temporarily elevates the low-priority mutex holder to the highest waiting task’s priority until it finishes and releases the mutex quickly, preventing medium tasks from delaying critical control deadlines."',
        interviewerFollowUp:
          'What is the difference between a Mutex and a Binary Semaphore in embedded firmware?',
        candidateFollowUpReply:
          '"A Mutex has strict ownership—only the thread that locked it should unlock it (enabling priority inheritance), whereas a Binary Semaphore acts as a signal without ownership, commonly used so an ISR can wake a waiting worker task."',
        avoidMistake:
          'Claiming Mutexes and Binary Semaphores are identical or ignoring ISR signaling rules.',
        keyTakeaways: [
          'Explain Priority Inversion clearly using 3 tasks (High, Medium, Low) and ownership semantics.',
        ],
      },
    ],
  },

  jio: {
    processSummary:
      '3–4 Rounds: Online Tech + Aptitude Test -> Technical Interview (High Scale Web/Java/Telecom/Cloud) -> Managerial & HR Interview',
    hiringFocus: 'Serving tens of millions of concurrent Indian mobile users cleanly over unpredictable 4G/5G networks, caching, and resilience.',
    questions: [
      {
        id: 'jio-sd-1',
        round: 'system-design',
        roundLabel: 'Scale & Streaming Architecture Round',
        difficulty: 'Hard',
        askedFrequency: 'Core Jio Platforms Theme',
        interviewerQuestion:
          'Suppose 20 million concurrent viewers open live cricket streaming on Jio at once. How do API & CDN layers survive the thundering-herd spike when a wicket falls or everyone refreshes simultaneously?',
        whyTheyAsk:
          'Jio operates India’s highest concurrency consumer traffic surges (live sports/IPL/telecom billing).',
        candidateProfile: 'Selected Candidate · SDE Backend',
        candidateReply:
          '"First, push static manifests, HLS/DASH video chunks, and dynamic scoreboards out to multi-tier Edge CDNs with aggressive short TTLs (`2–5s` micro-caching) so origin servers see 1 request per edge POP instead of 20M origin hits. Second, use adaptive bitrate streaming (ABR) so users on weaker mobile cells drop resolution gracefully instead of buffering retries. Third, protect core origin endpoints with jittered client retry backoff, graceful feature shedding (disabling heavy comment animations before degrading core playback), and Redis Read Replicas."',
        interviewerFollowUp:
          'Why is jitter mandatory when millions of mobile clients reconnect right after a brief blip?',
        candidateFollowUpReply:
          '"Without randomized jitter, fixed-interval retries (`retry in 5s`) keep every disconnected phone attacking origin servers in synchronized waves repeatedly until recovery becomes impossible."',
        avoidMistake:
          'Routing video segments through app servers or failing to mention edge micro-caching & retry jitter.',
        keyTakeaways: [
          'Combine short-TTL edge micro-caching + load shedding + randomized retry jitter.',
        ],
      },
    ],
  },

  apple: {
    processSummary:
      '5 Rounds: Recruiter & Technical Phone Screen -> Virtual/Onsite Deep Dive (5 x 45-60m covering DSA, Architecture, Domain Craft & Cross-Team Collaboration)',
    hiringFocus: 'Zero-compromise product quality, privacy/on-device computation, deep memory/concurrency craftsmanship, and calm intellectual humility.',
    questions: [
      {
        id: 'apple-tech-1',
        round: 'technical',
        roundLabel: 'Systems & Craft Technical Round',
        difficulty: 'Hard',
        askedFrequency: 'Core Apple SWE Pattern',
        interviewerQuestion:
          'How do you design an on-device local search / autocomplete index that feels instantaneous (<16ms per keystroke), respects battery/RAM limits, and never phones home needlessly?',
        whyTheyAsk:
          'Apple prioritizes on-device privacy, memory discipline, and silky responsive UX without heavy network dependency.',
        candidateProfile: 'Selected Candidate · Core Software Engineer',
        candidateReply:
          '"I would build a compact prefix index using a compressed Trie (Radix / Patricia Trie) or sorted prefix array backed by memory-mapped (`mmap`) read-only storage so pages load lazily into RAM only when touched and reclaim cleanly under OS memory pressure. Keystrokes debounce minimally (or cancel previous async search tokens immediately via cancellation handles), rank top-5 hits using a small bounded min-heap instead of sorting every prefix match, and update incremental local writes in a lightweight SQLite FTS index in background batches."',
        interviewerFollowUp:
          'Why prefer a compressed Radix Tree over a naive character-per-node Trie in mobile RAM?',
        candidateFollowUpReply:
          '"Standard Tries allocate one heap node + pointer array per single letter, multiplying pointer overhead wildly; Radix Tries merge single-child chains into one compact edge slice, slashing RAM footprint and improving CPU cache locality."',
        avoidMistake:
          'Sending every single keystroke to cloud APIs when privacy & battery life allow local indexing.',
        keyTakeaways: [
          'Highlight `mmap`, cancellation tokens, memory discipline, and privacy-by-default design.',
        ],
      },
    ],
  },
};
