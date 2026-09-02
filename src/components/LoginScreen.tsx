import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, User, ImagePlus } from 'lucide-react';
import { sound } from '../utils/sound';

interface LoginScreenProps {
  onUnlock: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [customAvatar, setCustomAvatar] = useState<string | null>(() => {
    return localStorage.getItem('user_avatar_custom') || null;
  });
  const [imgError, setImgError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Focus input automatically
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isUnlocking) return;

    const normalizedPassword = password.trim().toLowerCase();

    // Rickroll Easter Egg!
    if (normalizedPassword === 'rick' || normalizedPassword === 'rickroll' || normalizedPassword === 'rickrolled') {
      setIsUnlocking(true);
      sound.playSuccess();
      setTimeout(() => {
        try {
          window.location.href = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
        } catch {
          // fallback
        }  
      }, 350);
      return;
    }

    setIsUnlocking(true);
    sound.playEnter();

    setTimeout(() => {
      sound.playSuccess();
      onUnlock();
    }, 450);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setCustomAvatar(result);
        localStorage.setItem('user_avatar_custom', result);
        setImgError(false);
        sound.playSuccess();
      };
      reader.readAsDataURL(file);
    }
  };

  const formattedTime = currentTime.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const imgSrc = customAvatar || '/lucas.jpg';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col justify-between items-center text-white select-none overflow-hidden px-6 pt-10 pb-8 sm:pt-14 sm:pb-12"
        style={{ backgroundColor: '#141414' }}
        onClick={() => inputRef.current?.focus()}
      >
        {/* HORÁRIO BEM NO TOPO */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-6xl sm:text-8xl font-light tracking-tight text-white/95 font-mono select-none"
        >
          {formattedTime}
        </motion.div>

        {/* CENTRO: FOTO, NOME, SENHA, DICA */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col items-center w-full max-w-xs text-center my-auto"
        >
          {/* FOTO / PLACEHOLDER PARA ADICIONAR IMAGEM */}
          <div 
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            title="Clique para adicionar/alterar sua foto de perfil"
            className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/10 bg-[#1E1E1E] overflow-hidden flex items-center justify-center mb-4 shadow-xl cursor-pointer transition-transform hover:scale-105 active:scale-95"
          >
            {!imgError ? (
              <img
                src={imgSrc}
                alt="Lucas Merini Flores"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400">
                <User className="w-10 h-10 stroke-[1.5]" />
              </div>
            )}

            {/* Hover overlay para trocar/adicionar foto */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-[10px] text-white">
              <ImagePlus className="w-5 h-5 text-[#38BDF8]" />
              <span>Adicionar foto</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* NOME */}
          <h1 className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-4">
            Lucas Merini Flores
          </h1>

          {/* SENHA */}
          <form onSubmit={handleUnlock} className="w-full space-y-2.5">
            <div className="relative flex items-center w-full">
              <input
                ref={inputRef}
                type="password"
                value={password}
                disabled={isUnlocking}
                onChange={(e) => {
                  setPassword(e.target.value);
                  sound.playKeyClick();
                }}
                placeholder="Senha"
                className="w-full h-11 pl-4 pr-11 bg-[#1E1E1E] border border-white/15 focus:border-[#38BDF8] rounded-xl text-sm font-mono text-white placeholder:text-slate-500 outline-none transition-all shadow-inner"
              />
              <button
                type="submit"
                disabled={isUnlocking}
                className="absolute right-1.5 w-8 h-8 rounded-lg bg-white/10 hover:bg-[#38BDF8] text-slate-300 hover:text-black flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
                title="Desbloquear"
              >
                {isUnlocking ? (
                  <span className="w-3.5 h-3.5 border-2 border-slate-300 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* DICA */}
            <div className="text-[11px] text-slate-400 font-sans tracking-wide">
              Dica: Qualquer senha funciona
            </div>
          </form>
        </motion.div>

        {/* ESPAÇADOR INFERIOR PARA EQUILÍBRIO */}
        <div className="h-6" />
      </motion.div>
    </AnimatePresence>
  );
};
