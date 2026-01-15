"use client";

import { useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CodeBlockProps {
  className?: string;
  children: React.ReactNode;
}

// 언어별 색상 테마
const tokenColors: Record<string, string> = {
  keyword: "text-purple-500 dark:text-purple-400",
  string: "text-green-600 dark:text-green-400",
  number: "text-orange-500 dark:text-orange-400",
  comment: "text-zinc-400 dark:text-zinc-500 italic",
  function: "text-blue-500 dark:text-blue-400",
  operator: "text-pink-500 dark:text-pink-400",
  punctuation: "text-zinc-600 dark:text-zinc-400",
  className: "text-yellow-600 dark:text-yellow-400",
  property: "text-cyan-500 dark:text-cyan-400",
  tag: "text-red-500 dark:text-red-400",
  attr: "text-orange-500 dark:text-orange-400",
};

// 간단한 토큰화
function tokenize(code: string, language: string): { type: string; content: string }[] {
  const tokens: { type: string; content: string }[] = [];

  const patterns: Record<string, RegExp> = {
    comment: /\/\/.*$|\/\*[\s\S]*?\*\/|#.*$/gm,
    string: /(["'`])(?:(?!\1|\\).|\\.)*\1/g,
    keyword: /\b(const|let|var|function|return|if|else|for|while|class|import|export|from|default|async|await|try|catch|throw|new|this|typeof|instanceof|in|of|true|false|null|undefined|void|interface|type|extends|implements)\b/g,
    number: /\b\d+\.?\d*\b/g,
    function: /\b[a-zA-Z_]\w*(?=\s*\()/g,
    operator: /[+\-*/%=<>!&|^~?:]+/g,
    punctuation: /[{}[\]();,]/g,
  };

  let remaining = code;
  let lastIndex = 0;

  // 간단한 하이라이팅 - 실제로는 더 복잡한 파서가 필요
  const combined = new RegExp(
    Object.entries(patterns)
      .map(([name, regex]) => `(?<${name}>${regex.source})`)
      .join("|"),
    "gm"
  );

  let match;
  while ((match = combined.exec(code)) !== null) {
    // 매치 전 텍스트
    if (match.index > lastIndex) {
      tokens.push({ type: "plain", content: code.slice(lastIndex, match.index) });
    }

    // 매치된 토큰
    const groups = match.groups || {};
    for (const [type, value] of Object.entries(groups)) {
      if (value) {
        tokens.push({ type, content: value });
        break;
      }
    }

    lastIndex = match.index + match[0].length;
  }

  // 남은 텍스트
  if (lastIndex < code.length) {
    tokens.push({ type: "plain", content: code.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ type: "plain", content: code }];
}

export default function CodeBlock({ className, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const language = className?.replace(/language-/, "") || "text";
  const code = String(children).replace(/\n$/, "");

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tokens = tokenize(code, language);

  return (
    <div className="relative group my-4">
      {/* 언어 라벨 */}
      <div className="absolute top-0 left-4 px-2 py-1 text-xs font-medium text-zinc-400 dark:text-zinc-500 bg-zinc-800 dark:bg-zinc-900 rounded-b">
        {language}
      </div>

      {/* 복사 버튼 */}
      <button
        onClick={copyToClipboard}
        className="absolute top-2 right-2 p-2 rounded-lg bg-zinc-700 hover:bg-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="코드 복사"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4 text-zinc-300" />
        )}
      </button>

      {/* 코드 블록 */}
      <pre className="bg-zinc-900 dark:bg-zinc-950 rounded-lg p-4 pt-8 overflow-x-auto">
        <code className="text-sm font-mono text-zinc-100">
          {tokens.map((token, i) => (
            <span key={i} className={tokenColors[token.type] || "text-zinc-100"}>
              {token.content}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

// 인라인 코드 컴포넌트
export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-sm font-mono">
      {children}
    </code>
  );
}
