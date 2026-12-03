import React, { useEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, indentUnit } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';
import { autocompletion, closeBrackets } from '@codemirror/autocomplete';
import { RotateCcw, Keyboard } from 'lucide-react';
import type { Language } from '../types';

interface CodeEditorProps {
  value: string;
  language: Language;
  onChange: (next: string) => void;
  onReset?: () => void;
  draftSaved?: boolean;
  minHeight?: string;
}

interface KeyDef {
  label: string;
  action: 'tab' | 'left' | 'right' | 'insert';
  text?: string;
  aria: string;
}

const PHONE_KEYS: KeyDef[] = [
  { label: 'Tab', action: 'tab', aria: 'Insert 4 spaces tab' },
  { label: '{', action: 'insert', text: '{', aria: 'Insert left brace' },
  { label: '}', action: 'insert', text: '}', aria: 'Insert right brace' },
  { label: '[', action: 'insert', text: '[', aria: 'Insert left bracket' },
  { label: ']', action: 'insert', text: ']', aria: 'Insert right bracket' },
  { label: '(', action: 'insert', text: '(', aria: 'Insert left paren' },
  { label: ')', action: 'insert', text: ')', aria: 'Insert right paren' },
  { label: "'", action: 'insert', text: "'", aria: 'Insert single quote' },
  { label: '"', action: 'insert', text: '"', aria: 'Insert double quote' },
  { label: ':', action: 'insert', text: ':', aria: 'Insert colon' },
  { label: ';', action: 'insert', text: ';', aria: 'Insert semicolon' },
  { label: '←', action: 'left', aria: 'Move cursor left' },
  { label: '→', action: 'right', aria: 'Move cursor right' },
];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  language,
  onChange,
  onReset,
  draftSaved,
  minHeight = '230px',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const [showKeyRowOnDesktop, setShowKeyRowOnDesktop] = useState(false);

  useEffect(() => {
    if (!hostRef.current) return;

    const langExt = language === 'python' ? python() : language === 'java' ? java() : cpp();
    const themeExt = EditorView.theme({
      '&': { minHeight, backgroundColor: '#111318' },
      '.cm-scroller': { minHeight, overflow: 'auto' },
      '.cm-content': { padding: '12px 6px' },
      '.cm-gutters': {
        backgroundColor: '#0D0F14',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      },
    });

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLine(),
        history(),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        indentUnit.of('    '),
        langExt,
        oneDark,
        themeExt,
        keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({ state, parent: hostRef.current });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({ changes: { from: 0, to: current.length, insert: value } });
    }
  }, [value]);

  const handlePhoneKey = (k: KeyDef) => {
    const view = viewRef.current;
    if (!view) return;
    view.focus();
    const sel = view.state.selection.main;
    if (k.action === 'left') {
      view.dispatch({ selection: { anchor: Math.max(0, sel.head - 1) } });
      return;
    }
    if (k.action === 'right') {
      view.dispatch({ selection: { anchor: Math.min(view.state.doc.length, sel.head + 1) } });
      return;
    }
    const insertText = k.action === 'tab' ? '    ' : k.text || '';
    view.dispatch({
      changes: { from: sel.from, to: sel.to, insert: insertText },
      selection: { anchor: sel.from + insertText.length },
    });
  };

  return (
    <div className="studio-code-frame flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0B0D11] px-3.5 py-2">
        <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-300">
          <span className="font-mono">
            {language === 'python' ? 'main.py' : language === 'java' ? 'Main.java' : 'main.cpp'}
          </span>
          {draftSaved && (
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Draft saved
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowKeyRowOnDesktop((v) => !v)}
            className="hidden items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/10 md:inline-flex"
          >
            <Keyboard className="h-3 w-3" />
            <span>{showKeyRowOnDesktop ? 'Hide keys' : 'Key row'}</span>
          </button>
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/10"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div ref={hostRef} className="w-full text-left" />

      <div
        className={`border-t border-white/10 bg-[#0D0F14] px-2.5 py-2 ${
          showKeyRowOnDesktop ? 'block' : 'block md:hidden'
        }`}
      >
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {PHONE_KEYS.map((k) => (
            <button
              key={k.label}
              type="button"
              aria-label={k.aria}
              onMouseDown={(e) => {
                e.preventDefault();
                handlePhoneKey(k);
              }}
              className="min-w-[36px] shrink-0 rounded-lg border border-white/15 bg-white/8 px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-100 active:scale-95 active:bg-white/20"
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
