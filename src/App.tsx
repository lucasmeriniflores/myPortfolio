import React, { useState, useEffect, useRef } from 'react';
import { 
  ThemeConfig, 
  CommandHistoryEntry, 
} from './types';
import { THEMES } from './data/themes';
import { 
  PROJECTS, 
  TERMINAL_LINKS,
  VIRTUAL_FILE_SYSTEM 
} from './data/portfolioData';
import { ASCII_BANNER } from './utils/ascii';
import { sound } from './utils/sound';
import { downloadCurriculoPdf } from './utils/downloadCv';
import { TerminalHeader } from './components/TerminalHeader';
import { TerminalPrompt } from './components/TerminalPrompt';
import { CommandOutput } from './components/CommandOutput';
import { LoginScreen } from './components/LoginScreen';
import { getCommandColor } from './constants/commandColors';

const ALL_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'certificates',
  'cv',
  'links',
  'open',
  'ls',
  'cat',
  'exit',
  'clear',
];

export default function App() {
  const theme: ThemeConfig = THEMES['macos-dark'];
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Command history state
  const [history, setHistory] = useState<CommandHistoryEntry[]>([]);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Initial welcome message
  useEffect(() => {
    const welcomeEntry: CommandHistoryEntry = {
      id: 'welcome-0',
      timestamp: new Date(),
      rawInput: 'init',
      command: 'init',
      args: [],
      outputType: 'text',
      payload: null,
    };
    setHistory([welcomeEntry]);
  }, []);

  // Auto-scroll on new command
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleClear = () => {
    setHistory([]);
    sound.playEnter();
  };

  // Command Execution Engine
  const executeCommand = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    setCommandLog(prev => [...prev, trimmed]);

    const parts = trimmed.split(' ').filter(Boolean);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const newEntryId = `cmd-${Date.now()}`;

    // Clear command handled directly
    if (cmd === 'clear' || cmd === 'cls') {
      handleClear();
      return;
    }

    let outputType: CommandHistoryEntry['outputType'] = 'text';
    let payload: any = null;
    let isError = false;

    switch (cmd) {
      case 'help':
        outputType = 'help';
        sound.playSuccess();
        break;

      case 'about':
      case 'whoami':
        outputType = 'about';
        sound.playSuccess();
        break;

      case 'projects':
      case 'projetcs':
      case 'project':
        if (args.length > 0) {
          const query = args[0].toLowerCase();
          const found = PROJECTS.find(p => p.id.toLowerCase() === query || p.name.toLowerCase().includes(query));
          if (found) {
            outputType = 'project_detail';
            payload = found;
          } else {
            outputType = 'project_detail';
            payload = null;
          }
        } else {
          outputType = 'projects';
        }
        sound.playSuccess();
        break;

      case 'skills':
      case 'skill':
        outputType = 'skills';
        sound.playSuccess();
        break;

      case 'certificates':
      case 'certificate':
      case 'certs':
      case 'cert':
        outputType = 'certificates';
        sound.playSuccess();
        break;

      case 'cv':
      case 'resume':
      case 'curriculo':
        outputType = 'cv';
        sound.playSuccess();
        break;

      case 'y':
      case 'yes':
      case 's':
      case 'sim': {
        sound.playSuccess();
        const res = await downloadCurriculoPdf();
        outputType = 'text';
        payload = `[✓] ${res.message}`;
        break;
      }

      case 'n':
      case 'no':
      case 'nao':
      case 'não': {
        sound.playEnter();
        outputType = 'text';
        payload = '[✗] Download cancelado pelo usuário.';
        break;
      }

      case 'links':
      case 'link':
      case 'redes':
      case 'social':
        outputType = 'links';
        sound.playSuccess();
        break;

      case 'open':
        outputType = 'open';
        if (!args.length) {
          isError = true;
          payload = 'Uso: open <alvo>. Exemplo: open linkedin, open github, open 1, ou digite "links" para a lista.';
          sound.playError();
        } else {
          const target = args[0].toLowerCase();
          let matchedUrl: string | null = null;
          let matchedName: string = target;

          // Check if it's an index number
          const idx = parseInt(target, 10);
          if (!isNaN(idx) && idx >= 1 && idx <= TERMINAL_LINKS.length) {
            matchedUrl = TERMINAL_LINKS[idx - 1].url;
            matchedName = TERMINAL_LINKS[idx - 1].name;
          } else {
            // Check in predefined links
            const linkFound = TERMINAL_LINKS.find(l => l.id.toLowerCase() === target || l.name.toLowerCase().includes(target));
            if (linkFound) {
              matchedUrl = linkFound.url;
              matchedName = linkFound.name;
            } else if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:')) {
              matchedUrl = target;
              matchedName = target;
            }
          }

          if (matchedUrl) {
            try {
              window.open(matchedUrl, '_blank', 'noopener,noreferrer');
              payload = {
                message: `Abrindo ${matchedName} em nova aba...`,
                url: matchedUrl
              };
              sound.playSuccess();
            } catch (err) {
              payload = {
                message: `Link: ${matchedUrl} (Clique no link abaixo caso o pop-up tenha sido bloqueado)`,
                url: matchedUrl
              };
              sound.playEnter();
            }
          } else {
            isError = true;
            payload = `Alvo "${target}" não reconhecido. Digite "links" para visualizar todos os atalhos disponíveis.`;
            sound.playError();
          }
        }
        break;

      case 'snake':
      case 'game':
        outputType = 'snake';
        sound.playEnter();
        break;

      case 'ls':
      case 'dir':
        outputType = 'ls';
        sound.playEnter();
        break;

      case 'cat':
        if (!args.length) {
          isError = true;
          payload = 'Uso: cat <nome-do-arquivo>. Exemplo: cat about.txt';
        } else {
          const rawArg = args.join(' ').replace(/^["']|["']$/g, '').trim().toLowerCase();
          let file = VIRTUAL_FILE_SYSTEM[args[0]] || VIRTUAL_FILE_SYSTEM[rawArg];
          
          if (!file) {
            const foundKey = Object.keys(VIRTUAL_FILE_SYSTEM).find(k => {
              const base = k.toLowerCase();
              return (
                base === rawArg || 
                base === `${rawArg}.txt` || 
                base.replace(/[-_]/g, ' ') === rawArg.replace(/[-_]/g, ' ') ||
                base.replace('.txt', '').replace(/[-_]/g, ' ') === rawArg.replace(/[-_]/g, ' ')
              );
            });
            if (foundKey) {
              file = VIRTUAL_FILE_SYSTEM[foundKey];
            }
          }

          if (file) {
            outputType = 'cat';
            payload = file.content;
          } else {
            isError = true;
            payload = `cat: ${args.join(' ')}: Arquivo não encontrado. Digite "ls" para ver os arquivos disponíveis.`;
          }
        }
        sound.playEnter();
        break;

      case 'shutdown':
      case 'lock':
      case 'logout':
      case 'exit':
      case 'reboot':
        sound.playEnter();
        setIsLocked(true);
        return;

      default:
        isError = true;
        payload = `zsh: command not found: ${cmd}. Digite "help" para ver os comandos disponíveis.`;
        sound.playError();
        break;
    }

    const newEntry: CommandHistoryEntry = {
      id: newEntryId,
      timestamp: new Date(),
      rawInput,
      command: cmd,
      args,
      outputType,
      payload,
      isError,
    };

    setHistory(prev => [...prev, newEntry]);
  };

  // Toggle Fullscreen & Keyboard Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  if (isLocked) {
    return <LoginScreen onUnlock={() => setIsLocked(false)} />;
  }

  return (
    <div 
      className={`min-h-screen w-full flex flex-col items-center justify-center select-none transition-all duration-500 ease-out ${
        isFullscreen ? 'p-1 sm:p-2' : 'p-2 sm:p-6 md:p-8'
      }`}
      style={{ backgroundColor: '#141414' }}
    >
      {/* Main Terminal Window Frame with buttery smooth resize transition */}
      <div 
        id="terminal-window"
        className={`w-full flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden relative animate-terminal-open ${
          isFullscreen 
            ? 'h-[calc(100vh-0.5rem)] sm:h-[calc(100vh-1rem)] max-w-full rounded-lg sm:rounded-xl shadow-2xl border' 
            : 'max-w-4xl h-[92vh] sm:h-[88vh] rounded-2xl shadow-2xl border'
        }`}
        style={{
          backgroundColor: '#1E1E1E',
          borderColor: 'rgba(255, 255, 255, 0.10)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* Terminal Header Bar */}
        <TerminalHeader
          theme={theme}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
          onClear={handleClear}
        />

        {/* Terminal Output Body Canvas */}
        <div 
          id="terminal-body"
          className="flex-1 overflow-y-auto p-4 sm:p-6 font-mono text-xs sm:text-sm select-text space-y-3"
          onClick={() => {
            const inputEl = document.querySelector('input');
            inputEl?.focus();
          }}
        >
          {/* Welcome Intro Banner - Only ASCII and minimal hint */}
          <div className="space-y-2 select-text font-mono text-xs text-slate-300">
            <pre 
              className="text-[10px] sm:text-xs leading-none font-bold overflow-x-auto py-1 text-[#38BDF8]"
            >
              {ASCII_BANNER}
            </pre>
            <div className="text-slate-500 text-xs">
              Digite &quot;help&quot; para visualizar os comandos disponíveis.
            </div>
          </div>

          {/* History Entries */}
          {history.map((entry) => {
            if (entry.command === 'init') return null;
            const cmdConfig = getCommandColor(entry.command);

            return (
              <div key={entry.id} className="space-y-1 animate-command-in">
                {/* Executed command prompt label */}
                <div className="flex items-center gap-1.5 font-medium text-xs">
                  <span className="text-white font-semibold">nevasca@portfolio</span>
                  <span className="text-slate-500">:</span>
                  <span style={{ color: theme.accent }} className="font-semibold">~</span>
                  <span style={{ color: theme.accent }} className="font-bold">%</span>
                  <span 
                    className="ml-1 font-mono font-semibold"
                    style={{ color: cmdConfig.color }}
                  >
                    {entry.rawInput}
                  </span>
                </div>

                {/* Rendered output */}
                <CommandOutput
                  entry={entry}
                  theme={theme}
                  onExecuteCommand={executeCommand}
                />
              </div>
            );
          })}

          {/* Active Command Prompt Line */}
          <TerminalPrompt
            theme={theme}
            onSubmit={executeCommand}
            commandList={ALL_COMMANDS}
            history={commandLog}
          />

          <div ref={terminalEndRef} />
        </div>
      </div>
    </div>
  );
}

