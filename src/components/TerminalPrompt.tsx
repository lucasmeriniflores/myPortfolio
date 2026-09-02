import React, { useState, useEffect, useRef } from 'react';
import { ThemeConfig } from '../types';
import { sound } from '../utils/sound';
import { getCommandColor } from '../constants/commandColors';

interface TerminalPromptProps {
  theme: ThemeConfig;
  onSubmit: (command: string) => void;
  commandList: string[];
  history: string[];
}

export const TerminalPrompt: React.FC<TerminalPromptProps> = ({
  theme,
  onSubmit,
  commandList,
  history,
}) => {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Auto focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Update suggestions on input change
  useEffect(() => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) {
      setSuggestions([]);
      return;
    }

    const filtered = commandList.filter(cmd => 
      cmd.toLowerCase().startsWith(trimmed) && cmd.toLowerCase() !== trimmed
    );
    setSuggestions(filtered.slice(0, 6));
  }, [input, commandList]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    sound.playKeyClick();

    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.trim()) {
        sound.playEnter();
        onSubmit(input);
        setInput('');
        setHistoryIndex(-1);
        setSuggestions([]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
        sound.playEnter();
      } else {
        const match = commandList.find(c => c.toLowerCase().startsWith(input.trim().toLowerCase()));
        if (match) {
          setInput(match);
          sound.playEnter();
        }
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (history.length === 0 || historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      onSubmit('clear');
    }
  };

  const selectSuggestion = (sug: string) => {
    setInput(sug);
    inputRef.current?.focus();
    sound.playKeyClick();
  };

  return (
    <div className="relative font-mono text-xs mt-3 select-text">
      {/* Autocomplete suggestions popup with distinct command colors & smooth entrance */}
      {suggestions.length > 0 && (
        <div 
          className="absolute left-0 bottom-full mb-2 flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg border bg-[#1E1E1E]/95 backdrop-blur-xl shadow-2xl z-20 animate-suggestion-popup"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <span className="text-[10px] text-slate-400 uppercase px-1 font-semibold">Tab:</span>
          {suggestions.map((sug, index) => {
            const cmdColor = getCommandColor(sug);
            return (
              <button
                key={sug}
                type="button"
                onClick={() => selectSuggestion(sug)}
                className="px-2.5 py-0.5 rounded text-[11px] font-semibold border transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
                style={{
                  backgroundColor: cmdColor.bg,
                  borderColor: cmdColor.border,
                  color: cmdColor.color,
                  animationDelay: `${index * 30}ms`
                }}
              >
                {sug}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Command Input Row */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            sound.playEnter();
            onSubmit(input);
            setInput('');
            setHistoryIndex(-1);
            setSuggestions([]);
          }
        }}
        className="flex items-center gap-2"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Prompt Identifier */}
        <div className="flex items-center gap-1.5 shrink-0 font-medium select-none">
          <span className="text-white font-semibold">nevasca@portfolio</span>
          <span className="text-slate-500">:</span>
          <span style={{ color: theme.accent }} className="font-semibold">~</span>
          <span style={{ color: theme.accent }} className="font-bold">%</span>
        </div>

        {/* Input box with inline character-following cursor */}
        <div className="relative flex-1 flex items-center min-h-[1.5rem] cursor-text">
          {/* Displayed Typed Characters */}
          <span className="text-white whitespace-pre font-mono">{input}</span>

          {/* Cursor sitting exactly after the typed letters */}
          <span 
            className="inline-block w-2 h-3.5 animate-cursor ml-0.5 rounded-xs shrink-0 align-middle"
            style={{ 
              backgroundColor: theme.accent, 
            }}
          />

          {/* Placeholder shown only when input is empty */}
          {!input && suggestions.length === 0 && (
            <span className="text-slate-500 ml-1.5 select-none pointer-events-none text-xs">
              digite &apos;help&apos; para comandos...
            </span>
          )}

          {/* Real Input Element covering the area */}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
            aria-label="Terminal Command Input"
          />
        </div>
      </form>
    </div>
  );
};
