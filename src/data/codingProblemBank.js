import { ARENA_CHALLENGES, SQL_ARENA_CHALLENGES } from './codingArenaData.js';

export const CODING_PROBLEM_BANK = [
  ...ARENA_CHALLENGES.map((ch) => ({
    ...ch,
    type: 'coding-problem',
    domains: ch.domains || ['coding', 'placement'],
    question: `${ch.title.replace(/^\d+\.\s*/, '')}\n\n${ch.statement}\n\nSample Input: ${ch.sampleInput}\nExpected Output: ${ch.sampleOutput}`,
    defaultLanguage: 'javascript',
    hint: ch.stepByStep?.[0] || ch.whyLogic,
    steps: [
      ...(ch.stepByStep || []),
      `Why this logic works: ${ch.whyLogic}`,
    ],
    proTip: ch.whyLogic,
  })),
  ...SQL_ARENA_CHALLENGES.map((sq) => ({
    ...sq,
    type: 'coding-problem',
    domains: ['sql', 'coding', 'placement', 'gate'],
    topic: `SQL Query Writing · ${sq.difficulty}`,
    question: `${sq.title}\n\n${sq.statement}`,
    defaultLanguage: 'sql',
    isSql: true,
    hint: sq.whyLogic,
    steps: [
      sq.whyLogic,
      `Tables available: ${sq.tablesUsed.join(', ')}. Remember SQL execution order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.`,
    ],
    proTip: sq.whyLogic,
  })),
];
