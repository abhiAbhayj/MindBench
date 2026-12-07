import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

const KEYWORDS_BY_LANG = {
  python: new Set([
    'def', 'return', 'if', 'else', 'elif', 'for', 'in', 'while', 'class', 'import',
    'from', 'not', 'and', 'or', 'None', 'True', 'False', 'print', 'len', 'max', 'range', 'sum',
  ]),
  javascript: new Set([
    'function', 'const', 'let', 'var', 'return', 'for', 'of', 'if', 'else', 'new',
    'Infinity', 'Array', 'Math', 'Promise', 'console', 'setTimeout', 'true', 'false', 'null',
  ]),
  java: new Set([
    'public', 'class', 'static', 'void', 'main', 'String', 'int', 'new', 'for',
    'return', 'System', 'out', 'println', 'true', 'false',
  ]),
  cpp: new Set([
    'using', 'namespace', 'std', 'int', 'return', 'main', 'cout', 'void', 'for', 'if', 'else',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING', 'ORDER', 'DESC', 'ASC',
    'AS', 'COUNT', 'OVER', 'RANK', 'DENSE_RANK', 'AND', 'OR',
  ]),
};

function tokenizeLine(line, language) {
  const keywords = KEYWORDS_BY_LANG[language] || new Set();

  // Preprocessor or single-line comment check
  const trimmed = line.trim();
  if (trimmed.startsWith('#include') || trimmed.startsWith('//') || trimmed.startsWith('--') || (language === 'python' && trimmed.startsWith('#'))) {
    const isPreprocessor = trimmed.startsWith('#include');
    return [
      {
        text: line,
        className: isPreprocessor ? 'text-fuchsia-300' : 'text-slate-400 italic',
      },
    ];
  }

  const tokenRegex = /('[^']*'|"[^"]*"|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), className: 'text-slate-200' });
    }
    const token = match[0];
    let className = 'text-slate-100';

    if (token.startsWith("'") || token.startsWith('"')) {
      className = 'text-emerald-300';
    } else if (/^\d+$/.test(token)) {
      className = 'text-amber-300';
    } else if (keywords.has(token) || (language === 'sql' && keywords.has(token.toUpperCase()))) {
      className = 'text-sky-300 font-medium';
    }

    parts.push({ text: token, className });
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), className: 'text-slate-200' });
  }

  return parts.length > 0 ? parts : [{ text: ' ', className: 'text-slate-200' }];
}

const LANGUAGE_LABELS = {
  python: 'Python',
  javascript: 'JavaScript',
  java: 'Java',
  cpp: 'C++',
  sql: 'SQL',
};

export default function CodeBlock({ codeSnippet }) {
  const [copied, setCopied] = useState(false);

  if (!codeSnippet || !codeSnippet.code) return null;

  const { language = 'python', code, testCase } = codeSnippet;
  const lines = code.split('\n');
  const langLabel = LANGUAGE_LABELS[language] || language.toUpperCase();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-800/70 px-4 py-2 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-2 rounded-md bg-slate-700/70 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            {langLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700/70 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeLine(line, language);
              return (
                <tr key={lineIdx} className="hover:bg-slate-800/40">
                  <td className="w-8 select-none pr-4 text-right text-xs text-slate-500">
                    {lineIdx + 1}
                  </td>
                  <td className="whitespace-pre">
                    {tokens.map((tok, tokIdx) => (
                      <span key={tokIdx} className={tok.className}>
                        {tok.text}
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {testCase && (
        <div className="flex items-center gap-2 border-t border-slate-800 bg-slate-900/95 px-4 py-2.5 font-mono text-xs text-slate-300">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
          <span>{testCase}</span>
        </div>
      )}
    </div>
  );
}
