import React, { useEffect, useRef } from 'react';
import { X, Volume2 } from 'lucide-react';

interface MatrixRainProps {
  onClose: () => void;
}

export const MatrixRain: React.FC<MatrixRainProps> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Characters: Katakana, numbers, latin symbols
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン⚡$#@&%*+=-~<>{}[]';
    const charArray = chars.split('');

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -50);
    }

    const draw = () => {
      // Semi-transparent black background to create trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Leading character is bright white / lime
        if (Math.random() > 0.9) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#00ff66';
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = '#00ff41';
          ctx.shadowBlur = 0;
        }

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'q' || e.key === 'Enter') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Control overlay */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md border border-emerald-500/50 rounded-full px-5 py-2 flex items-center gap-3 text-emerald-400 font-mono text-sm shadow-[0_0_20px_rgba(0,255,65,0.4)] z-10">
        <span className="animate-pulse">🟢 MATRIX PROTOCOL ACTIVE</span>
        <span className="text-xs text-emerald-600">|</span>
        <span className="text-xs text-slate-300">Pressione <kbd className="bg-emerald-950 border border-emerald-500/40 px-1.5 py-0.5 rounded text-emerald-300">ESC</kbd> para sair</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 text-slate-400 hover:text-white bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/30 rounded-full transition-colors cursor-pointer"
          title="Fechar Matrix"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="absolute bottom-8 text-center text-xs text-emerald-400/80 bg-black/60 px-4 py-1.5 rounded-lg border border-emerald-500/20 pointer-events-none">
        &quot;Wake up, Neo... The Matrix has you.&quot;
      </div>
    </div>
  );
};
