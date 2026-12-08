/**
 * Safe in-browser runners for HackerRank / Codecademy style interactive practice:
 * 1. JavaScript runs natively in an isolated Blob Web Worker with a strict 2s timeout.
 * 2. SQL runs natively against in-memory relational tables (employees, customers, orders).
 * 3. Codecademy Guided Fill-in-Logic supports all 9 languages with flexible equivalence checks.
 */

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, idx) => deepEqual(item, b[idx]));
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
  }
  return false;
}

export function runJavaScriptInSandbox(userCode, functionName, testCases = [], timeoutMs = 2000) {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({
        ok: false,
        error: 'Web Worker execution is not supported in this browser.',
        logs: [],
        testResults: [],
      });
      return;
    }

    const workerScript = `
      self.onmessage = function(e) {
        const { code, fnName, cases } = e.data;
        const logs = [];
        const customConsole = {
          log: (...args) => {
            logs.push(args.map(v => {
              if (typeof v === 'string') return v;
              try { return JSON.stringify(v); } catch { return String(v); }
            }).join(' '));
          }
        };

        try {
          const factory = new Function('console', code + '\\n; return typeof ' + fnName + ' === "function" ? ' + fnName + ' : null;');
          const targetFn = factory(customConsole);
          if (!targetFn) {
            self.postMessage({
              ok: false,
              error: 'Could not find function "' + fnName + '". Keep the function name "' + fnName + '" intact!',
              logs,
              testResults: []
            });
            return;
          }

          const results = cases.map((tc, idx) => {
            try {
              const clonedArgs = JSON.parse(JSON.stringify(tc.args));
              const actual = targetFn(...clonedArgs);
              return {
                id: idx + 1,
                label: tc.label || ('Test Case #' + (idx + 1)),
                isHidden: Boolean(tc.isHidden),
                inputDisplay: tc.inputDisplay,
                expected: tc.expected,
                actual,
                error: null
              };
            } catch (err) {
              return {
                id: idx + 1,
                label: tc.label || ('Test Case #' + (idx + 1)),
                isHidden: Boolean(tc.isHidden),
                inputDisplay: tc.inputDisplay,
                expected: tc.expected,
                actual: undefined,
                error: err && err.message ? err.message : String(err)
              };
            }
          });

          self.postMessage({ ok: true, error: null, logs, testResults: results });
        } catch (syntaxOrRuntimeErr) {
          self.postMessage({
            ok: false,
            error: syntaxOrRuntimeErr && syntaxOrRuntimeErr.message ? syntaxOrRuntimeErr.message : String(syntaxOrRuntimeErr),
            logs,
            testResults: []
          });
        }
      };
    `;

    let blobUrl = '';
    let worker = null;
    let settled = false;

    const cleanup = () => {
      if (worker) worker.terminate();
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };

    try {
      const blob = new Blob([workerScript], { type: 'application/javascript' });
      blobUrl = URL.createObjectURL(blob);
      worker = new Worker(blobUrl);
    } catch (err) {
      cleanup();
      resolve({
        ok: false,
        error: `Sandbox startup failed: ${err?.message || 'Blocked by environment'}`,
        logs: [],
        testResults: [],
      });
      return;
    }

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        ok: false,
        error: 'Time Limit Exceeded (2.0s) — check your loop stop condition for infinite loops!',
        logs: [],
        testResults: [],
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      const payload = event.data || {};
      const annotated = (payload.testResults || []).map((tr) => ({
        ...tr,
        passed: !tr.error && deepEqual(tr.actual, tr.expected),
      }));
      resolve({
        ok: Boolean(payload.ok),
        error: payload.error || null,
        logs: payload.logs || [],
        testResults: annotated,
      });
    };

    worker.onerror = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      resolve({
        ok: false,
        error: err?.message || 'Runtime error inside sandbox.',
        logs: [],
        testResults: [],
      });
    };

    worker.postMessage({ code: userCode, fnName: functionName, cases: testCases });
  });
}

// ================= IN-BROWSER SQL PRACTICE ENGINE =================

export const SQL_SANDBOX_TABLES = {
  employees: [
    { id: 1, name: 'Aarav', department: 'Engineering', salary: 95000, is_active: 1 },
    { id: 2, name: 'Maya', department: 'Engineering', salary: 112000, is_active: 1 },
    { id: 3, name: 'Rohan', department: 'Marketing', salary: 64000, is_active: 1 },
    { id: 4, name: 'Priya', department: 'Engineering', salary: 72000, is_active: 1 },
    { id: 5, name: 'Kabir', department: 'HR', salary: 58000, is_active: 1 },
    { id: 6, name: 'Neha', department: 'Engineering', salary: 88000, is_active: 0 },
    { id: 7, name: 'Vikram', department: 'Marketing', salary: 78000, is_active: 1 },
  ],
  customers: [
    { id: 1, name: 'Alice', city: 'Bengaluru' },
    { id: 2, name: 'Rahul', city: 'Mumbai' },
    { id: 3, name: 'Sofia', city: 'Austin' },
    { id: 4, name: 'Dev', city: 'Delhi' },
  ],
  orders: [
    { id: 101, customer_id: 1, amount: 450 },
    { id: 102, customer_id: 1, amount: 300 },
    { id: 103, customer_id: 2, amount: 900 },
    { id: 104, customer_id: 3, amount: 150 },
  ],
};

function resolveField(row, expr) {
  const cleaned = expr.trim();
  if (Object.prototype.hasOwnProperty.call(row, cleaned)) return row[cleaned];
  const dotIdx = cleaned.indexOf('.');
  if (dotIdx !== -1) {
    const colOnly = cleaned.slice(dotIdx + 1);
    if (Object.prototype.hasOwnProperty.call(row, cleaned)) return row[cleaned];
    if (Object.prototype.hasOwnProperty.call(row, colOnly)) return row[colOnly];
  }
  return undefined;
}

function parseSqlLiteral(raw) {
  const t = raw.trim();
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if (/^true$/i.test(t)) return true;
  if (/^false$/i.test(t)) return false;
  return t;
}

function evaluateSingleCondition(row, condStr) {
  const s = condStr.trim();
  const isNullMatch = s.match(/^([a-zA-Z0-9_.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const val = resolveField(row, isNullMatch[1]);
    return isNullMatch[2] ? val !== null && val !== undefined : val === null || val === undefined;
  }

  const cmpMatch = s.match(/^([a-zA-Z0-9_.()+*]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!cmpMatch) return true;
  const leftVal = resolveField(row, cmpMatch[1]);
  const op = cmpMatch[2];
  const rightVal = parseSqlLiteral(cmpMatch[3]);

  if (leftVal === null || leftVal === undefined) return false;

  switch (op) {
    case '=':
      return String(leftVal).toLowerCase() === String(rightVal).toLowerCase();
    case '!=':
    case '<>':
      return String(leftVal).toLowerCase() !== String(rightVal).toLowerCase();
    case '>':
      return Number(leftVal) > Number(rightVal);
    case '>=':
      return Number(leftVal) >= Number(rightVal);
    case '<':
      return Number(leftVal) < Number(rightVal);
    case '<=':
      return Number(leftVal) <= Number(rightVal);
    default:
      return true;
  }
}

function evaluateWhereClause(row, whereStr) {
  if (!whereStr) return true;
  const orGroups = whereStr.split(/\s+OR\s+/i);
  return orGroups.some((orPart) => {
    const andParts = orPart.split(/\s+AND\s+/i);
    return andParts.every((cond) => evaluateSingleCondition(row, cond));
  });
}

function computeAggregate(rows, expr) {
  const upper = expr.trim();
  const fnMatch = upper.match(/^(COUNT|SUM|AVG|MAX|MIN)\s*\(\s*([^)]+)\s*\)$/i);
  if (!fnMatch) return resolveField(rows[0] || {}, expr);

  const fn = fnMatch[1].toUpperCase();
  const arg = fnMatch[2].trim();
  if (fn === 'COUNT') {
    if (arg === '*') return rows.length;
    return rows.filter((r) => {
      const v = resolveField(r, arg);
      return v !== null && v !== undefined;
    }).length;
  }
  const nums = rows
    .map((r) => Number(resolveField(r, arg)))
    .filter((v) => !Number.isNaN(v));
  if (nums.length === 0) return 0;
  if (fn === 'SUM') return nums.reduce((a, b) => a + b, 0);
  if (fn === 'AVG') return Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
  if (fn === 'MAX') return Math.max(...nums);
  if (fn === 'MIN') return Math.min(...nums);
  return null;
}

export function runSqlInSandbox(sqlInput) {
  try {
    const cleaned = (sqlInput || '')
      .replace(/--.*$/gm, '')
      .replace(/;+\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) {
      return { ok: false, error: 'Write a SQL SELECT query first!', columns: [], rows: [] };
    }

    const match = cleaned.match(
      /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?(?:\s+((?:LEFT|INNER)\s+JOIN\s+.+?))?(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(.+?))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
    );

    if (!match) {
      return {
        ok: false,
        error: 'Check your SQL structure: start with SELECT ... FROM table_name [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY ...] [LIMIT n].',
        columns: [],
        rows: [],
      };
    }

    const [, selectRaw, baseTableRaw, baseAliasRaw, joinRaw, whereRaw, groupByRaw, havingRaw, orderByRaw, limitRaw] = match;
    const baseTableName = baseTableRaw.toLowerCase();
    const baseTable = SQL_SANDBOX_TABLES[baseTableName];

    if (!baseTable) {
      return {
        ok: false,
        error: `Unknown table "${baseTableRaw}". Available tables: employees, customers, orders.`,
        columns: [],
        rows: [],
      };
    }

    const baseAlias = (baseAliasRaw && !/^(where|group|having|order|limit|left|inner|join)$/i.test(baseAliasRaw)
      ? baseAliasRaw
      : baseTableName
    ).toLowerCase();

    let workingRows = baseTable.map((r) => {
      const tagged = { ...r };
      for (const [k, v] of Object.entries(r)) {
        tagged[`${baseAlias}.${k}`] = v;
      }
      return tagged;
    });

    // Optional single LEFT / INNER JOIN
    if (joinRaw) {
      const jm = joinRaw.match(
        /^(LEFT|INNER)\s+JOIN\s+([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)$/i
      );
      if (!jm) {
        return {
          ok: false,
          error: 'Check your JOIN syntax: e.g., LEFT JOIN orders o ON c.id = o.customer_id',
          columns: [],
          rows: [],
        };
      }
      const [, joinKindRaw, rightTableRaw, rightAliasRaw, onLeft, onRight] = jm;
      const rightTableName = rightTableRaw.toLowerCase();
      const rightTable = SQL_SANDBOX_TABLES[rightTableName];
      if (!rightTable) {
        return { ok: false, error: `Unknown joined table "${rightTableRaw}".`, columns: [], rows: [] };
      }
      const rightAlias = (rightAliasRaw || rightTableName).toLowerCase();
      const isLeftJoin = joinKindRaw.toUpperCase() === 'LEFT';
      const joinedRows = [];

      for (const leftRow of workingRows) {
        const leftVal = resolveField(leftRow, onLeft) ?? resolveField(leftRow, onRight);
        const matches = rightTable.filter((r) => {
          const taggedRight = {};
          for (const [k, v] of Object.entries(r)) {
            taggedRight[k] = v;
            taggedRight[`${rightAlias}.${k}`] = v;
          }
          const rightVal = resolveField(taggedRight, onRight) ?? resolveField(taggedRight, onLeft);
          return leftVal !== undefined && rightVal !== undefined && String(leftVal) === String(rightVal);
        });

        if (matches.length > 0) {
          for (const m of matches) {
            const combined = { ...leftRow };
            for (const [k, v] of Object.entries(m)) {
              combined[`${rightAlias}.${k}`] = v;
              if (!Object.prototype.hasOwnProperty.call(combined, k)) combined[k] = v;
            }
            joinedRows.push(combined);
          }
        } else if (isLeftJoin) {
          const combined = { ...leftRow };
          const sampleCols = Object.keys(rightTable[0] || {});
          for (const col of sampleCols) {
            combined[`${rightAlias}.${col}`] = null;
          }
          joinedRows.push(combined);
        }
      }
      workingRows = joinedRows;
    }

    // WHERE filtering
    if (whereRaw) {
      workingRows = workingRows.filter((row) => evaluateWhereClause(row, whereRaw));
    }

    // Parse SELECT items
    const selectItems = selectRaw.split(',').map((part) => {
      const aliasMatch = part.trim().match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
      if (aliasMatch) {
        return { expr: aliasMatch[1].trim(), alias: aliasMatch[2].trim() };
      }
      const expr = part.trim();
      const dot = expr.indexOf('.');
      const defaultName = dot !== -1 && !/\(/.test(expr) ? expr.slice(dot + 1) : expr;
      return { expr, alias: defaultName };
    });

    let resultRows = [];
    const hasAggregate = selectItems.some((it) => /\b(COUNT|SUM|AVG|MAX|MIN)\s*\(/i.test(it.expr));

    if (groupByRaw || hasAggregate) {
      const groupKeys = groupByRaw
        ? groupByRaw.split(',').map((k) => k.trim())
        : [];
      const groups = new Map();

      for (const row of workingRows) {
        const keyVal = groupKeys.map((k) => String(resolveField(row, k))).join('||');
        if (!groups.has(keyVal)) groups.set(keyVal, []);
        groups.get(keyVal).push(row);
      }

      for (const grpRows of groups.values()) {
        // Optional HAVING filter on aggregate expressions
        if (havingRaw) {
          const hm = havingRaw.trim().match(/^([a-zA-Z0-9_.*()]+\([a-zA-Z0-9_.*]+\))\s*(=|!=|>=|<=|>|<)\s*(\d+(?:\.\d+)?)$/);
          if (hm) {
            const aggVal = Number(computeAggregate(grpRows, hm[1]));
            const target = Number(hm[3]);
            const op = hm[2];
            const pass =
              (op === '>=' && aggVal >= target) ||
              (op === '<=' && aggVal <= target) ||
              (op === '>' && aggVal > target) ||
              (op === '<' && aggVal < target) ||
              (op === '=' && aggVal === target) ||
              (op === '!=' && aggVal !== target);
            if (!pass) continue;
          }
        }

        const outRow = {};
        for (const item of selectItems) {
          outRow[item.alias] = /\(/.test(item.expr)
            ? computeAggregate(grpRows, item.expr)
            : resolveField(grpRows[0], item.expr);
        }
        resultRows.push(outRow);
      }
    } else if (selectRaw.trim() === '*') {
      resultRows = workingRows.map((r) => {
        const clean = {};
        for (const [k, v] of Object.entries(r)) {
          if (!k.includes('.')) clean[k] = v;
        }
        return clean;
      });
    } else {
      resultRows = workingRows.map((row) => {
        const outRow = {};
        for (const item of selectItems) {
          outRow[item.alias] = resolveField(row, item.expr);
        }
        return outRow;
      });
    }

    // ORDER BY
    if (orderByRaw) {
      const om = orderByRaw.trim().match(/^([a-zA-Z0-9_.]+)(?:\s+(ASC|DESC))?$/i);
      if (om) {
        const sortCol = om[1].includes('.') ? om[1].split('.').pop() : om[1];
        const desc = (om[2] || 'ASC').toUpperCase() === 'DESC';
        resultRows.sort((a, b) => {
          const va = a[sortCol] ?? a[om[1]];
          const vb = b[sortCol] ?? b[om[1]];
          if (typeof va === 'number' && typeof vb === 'number') {
            return desc ? vb - va : va - vb;
          }
          return desc
            ? String(vb).localeCompare(String(va))
            : String(va).localeCompare(String(vb));
        });
      }
    }

    if (limitRaw) {
      resultRows = resultRows.slice(0, Number(limitRaw));
    }

    const columns = resultRows.length > 0 ? Object.keys(resultRows[0]) : selectItems.map((i) => i.alias);
    return { ok: true, error: null, columns, rows: resultRows };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'SQL evaluation failed.',
      columns: [],
      rows: [],
    };
  }
}

// ================= CODECADEMY BLANK CHECKER + STATIC ANALYZER =================

function normalizeExpr(str) {
  return (str || '').trim().replace(/\s+/g, ' ').replace(/['"]/g, '"');
}

export function evaluateGuidedBlanks(blanks = [], userAnswers = {}) {
  return blanks.map((blank) => {
    const rawUser = userAnswers[blank.id] || '';
    const normUser = normalizeExpr(rawUser);
    const matched = blank.accepted.some((ans) => normalizeExpr(ans) === normUser);
    return {
      id: blank.id,
      userAnswer: rawUser,
      passed: matched,
      hint: blank.hint,
      why: blank.why,
      expectedExample: blank.accepted[0],
    };
  });
}

export function evaluateCompiledLanguageAttempt(userCode, starterCode, validationHints = []) {
  const trimmed = (userCode || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      passedCount: 0,
      checks: [{ label: 'Code present', passed: false, detail: 'Editor is empty — write your logic first!' }],
    };
  }
  if (trimmed === (starterCode || '').trim()) {
    return {
      ok: false,
      passedCount: 0,
      checks: [
        {
          label: 'Implementation added',
          passed: false,
          detail: 'You still have the unmodified starter template — replace the TODO comment with your logic!',
        },
      ],
    };
  }

  // Balance brackets check
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  let balanced = true;
  for (const ch of trimmed) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) {
        balanced = false;
        break;
      }
    }
  }
  if (stack.length > 0) balanced = false;

  const checks = [
    {
      label: 'Syntax delimiters balanced ((), {}, [])',
      passed: balanced,
      detail: balanced ? 'All brackets and parentheses match cleanly.' : 'Unmatched bracket or parenthesis detected.',
    },
  ];

  for (const rule of validationHints) {
    const regex = new RegExp(rule.pattern, 'i');
    const ok = regex.test(trimmed);
    checks.push({
      label: rule.label,
      passed: ok,
      detail: ok ? rule.passMsg : rule.failMsg,
    });
  }

  const passedCount = checks.filter((c) => c.passed).length;
  return {
    ok: passedCount === checks.length,
    passedCount,
    checks,
  };
}

export async function evaluateTypedQuestionAnswer(question, answerObj) {
  if (!question || !answerObj || typeof answerObj !== 'object') {
    return {
      kind: 'message',
      ok: false,
      evaluated: false,
      hasEdited: false,
      passed: false,
      checks: [],
      summary: 'Not answered yet.',
    };
  }

  const language = answerObj.language || question.defaultLanguage || 'javascript';
  const code = (answerObj.code || '').trim();
  const starter = question.isSql
    ? (question.starterSql || '').trim()
    : (question.starterByLang?.[language] || '').trim();
  const hasEdited = code.length > 0 && code !== starter;

  if (!code) {
    return {
      kind: 'message',
      ok: false,
      evaluated: true,
      hasEdited: false,
      passed: false,
      checks: [],
      summary: 'Editor is empty — write your solution code before running tests.',
    };
  }

  if (question.isSql || language === 'sql') {
    const res = runSqlInSandbox(code);
    const matched =
      res.ok && JSON.stringify(res.rows) === JSON.stringify(question.expectedRows || []);
    return {
      kind: 'sql',
      evaluated: true,
      hasEdited,
      passed: matched,
      ok: res.ok,
      matched,
      error: res.error,
      columns: res.columns || [],
      rows: res.rows || [],
      expectedRows: question.expectedRows || [],
      summary: matched
        ? `SQL matched all ${question.expectedRows?.length || 0} expected rows`
        : res.error || 'Query output did not match expected rows',
    };
  }

  if (language === 'javascript') {
    const res = await runJavaScriptInSandbox(
      code,
      question.jsFnName || 'solve',
      question.testCases || []
    );
    const passedCount = (res.testResults || []).filter((t) => t.passed).length;
    const totalCount = (res.testResults || []).length;
    const allPassed = res.ok && totalCount > 0 && passedCount === totalCount;
    return {
      kind: 'js',
      evaluated: true,
      hasEdited,
      passed: allPassed,
      passedCount,
      totalCount,
      ok: res.ok,
      error: res.error,
      logs: res.logs || [],
      testResults: res.testResults || [],
      allPassed,
      summary: res.error
        ? `Error: ${res.error}`
        : `${passedCount}/${totalCount} test cases passed`,
    };
  }

  const staticRes = evaluateCompiledLanguageAttempt(
    code,
    starter,
    question.validationHints || []
  );
  return {
    kind: 'static',
    evaluated: true,
    hasEdited,
    passed: staticRes.ok,
    passedCount: staticRes.passedCount,
    totalCount: staticRes.checks.length,
    ok: staticRes.ok,
    checks: staticRes.checks || [],
    summary: `${staticRes.passedCount}/${staticRes.checks.length} logic checks passed`,
  };
}
