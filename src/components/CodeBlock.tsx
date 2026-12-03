import React from 'react';
import type { Language } from '../types';

interface CodeBlockProps {
  code: string;
  language: Language;
  caption?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, caption }) => {
  const lines = code.split('\n');
  return (
    <div className="studio-code-frame">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0B0D11] px-3.5 py-2 text-[11px] font-medium text-zinc-400">
        <span className="font-mono text-zinc-300">
          {caption ||
            (language === 'python'
              ? 'snippet.py'
              : language === 'java'
              ? 'Main.java'
              : 'snippet.cpp')}
        </span>
        <span className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
          {language === 'python' ? 'Python' : language === 'java' ? 'Java' : 'C++17'}
        </span>
      </div>
      <div className="overflow-x-auto p-3.5 text-[13px] leading-relaxed">
        <pre className="m-0 font-mono text-zinc-100">
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-zinc-600">{idx + 1}</span>
              <span className="whitespace-pre">{line || ' '}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};
