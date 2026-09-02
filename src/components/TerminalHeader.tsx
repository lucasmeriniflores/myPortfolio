import React from 'react';
import { 
  Maximize2, 
  Minimize2, 
} from 'lucide-react';
import { ThemeConfig } from '../types';

interface TerminalHeaderProps {
  theme: ThemeConfig;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onClear: () => void;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({
  isFullscreen,
  onToggleFullscreen,
  onClear,
}) => {
  return (
    <header 
      id="terminal-header"
      className="flex items-center justify-between px-4 py-3 border-b select-none text-xs transition-colors shrink-0"
      style={{
        backgroundColor: '#252525',
        borderColor: 'rgba(255, 255, 255, 0.08)',
      }}
    >
      {/* Left: macOS Traffic Lights */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <button 
            onClick={onClear}
            className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-xs cursor-default"
            tabIndex={-1}
            aria-label="Botão vermelho"
          />
          <button 
            onClick={onClear}
            className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-xs cursor-default"
            tabIndex={-1}
            aria-label="Botão amarelo"
          />
          <button 
            onClick={onToggleFullscreen}
            className="w-3 h-3 rounded-full bg-[#27C93F] shadow-xs cursor-default"
            tabIndex={-1}
            aria-label="Botão verde"
          />
        </div>

        {/* Clean Center/Left Title - Realistic PC directory path */}
        <div 
          onClick={onToggleFullscreen}
          className="font-mono text-[11px] sm:text-xs font-medium text-slate-300 hover:text-white transition-colors tracking-wide flex items-center gap-1.5 cursor-pointer select-none"
          title="Clique para alternar tamanho da janela"
        >
          <span className="text-[#38BDF8] font-bold">C:\</span>
          <span>Users</span>
          <span className="text-slate-500">\</span>
          <span>nevasca</span>
          <span className="text-slate-500">\</span>
          <span className="text-white font-semibold">portfolio</span>
        </div>
      </div>

      {/* Right: Window Controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={onToggleFullscreen}
          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title={isFullscreen ? 'Restaurar Janela' : 'Expandir Janela'}
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  );
};
