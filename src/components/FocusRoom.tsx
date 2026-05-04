import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, X, CheckCircle2, ShieldAlert, Zap, Quote } from 'lucide-react';
import { cn } from '../lib/utils';
import { storage } from '../lib/storage';
import { getMotivationalQuote } from '../services/geminiService';

interface FocusRoomProps {
  onComplete: () => void;
}

export default function FocusRoom({ onComplete }: FocusRoomProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Default 25 mins
  const [subject, setSubject] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const [quote, setQuote] = useState<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleFinish(true);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = async () => {
    if (!isActive && !isActive) {
      const q = await getMotivationalQuote(subject || 'General Studies', 0);
      setQuote(q);
    }
    setIsActive(!isActive);
  };

  const handleFinish = (completed: boolean) => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (completed) {
      storage.addSession({
        id: Math.random().toString(36).substr(2, 9),
        startTime: Date.now() - (25 * 60 - timeLeft) * 1000,
        endTime: Date.now(),
        duration: Math.floor((25 * 60 - timeLeft) / 60) || 1,
        subject: subject || 'General Studies',
        status: 'completed',
      });
      setIsFinished(true);
    } else {
      onComplete();
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-12 text-center"
      >
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 border border-emerald-500/20">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2 leading-tight tracking-tight">Session Complete!</h2>
        <p className="text-gray-500 mb-8 max-w-xs">You've successfully guarded your focus time and reclaimed your day.</p>
        <button
          onClick={onComplete}
          className="px-8 py-3 bg-emerald-600 text-white rounded-full font-bold transition-all hover:bg-emerald-500 hover:scale-105 shadow-lg shadow-emerald-900/20"
        >
          Return to Dashboard
        </button>
      </motion.div>
    );
  }

  return (
    <div className="min-h-[400px] flex flex-col items-center justify-center space-y-8 py-12">
      {/* Title & Subject */}
      <div className="w-full max-w-md space-y-4">
        {!isActive && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="text-center">
              <h1 className="text-4xl font-display font-bold tracking-tight mb-2 text-white italic">Ready to transcend?</h1>
              <p className="text-gray-500 text-sm">Silence the noise. Begin your deep work.</p>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">Current Objective</label>
              <input
                type="text"
                placeholder="Deep focus target..."
                className="w-full px-5 py-4 bg-[#1a1a1a] border border-[#262626] rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-inner text-white placeholder:text-gray-600"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[25, 45, 60].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setTimeLeft(mins * 60)}
                  className={cn(
                    "py-3 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all",
                    timeLeft === mins * 60 
                      ? "bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-900/20" 
                      : "bg-[#1a1a1a] text-gray-500 border-[#262626] hover:border-gray-400 hover:text-gray-300"
                  )}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Timer Display */}
      <div className="relative group">
        <div className={cn(
          "absolute -inset-12 bg-emerald-500/10 rounded-full blur-3xl opacity-0 transition-opacity",
          isActive && "opacity-100"
        )} />
        <div className="relative text-[120px] font-mono leading-none tracking-tighter text-white select-none">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Quote / AI Component */}
      <AnimatePresence>
        {isActive && quote && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-md px-6 py-4 bg-[#1a1a1a] rounded-2xl border border-[#262626] italic text-center"
          >
            <Quote className="w-4 h-4 text-emerald-900/50 mb-2 mx-auto" />
            <p className="text-gray-400 text-sm leading-relaxed font-serif">{quote}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <button
          onClick={toggleTimer}
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl group",
            isActive 
              ? "bg-[#1a1a1a] border border-[#262626] text-gray-500 hover:text-white hover:border-white" 
              : "bg-emerald-600 text-white hover:scale-110 active:scale-95 shadow-emerald-900/40"
          )}
        >
          {isActive ? <X className="w-8 h-8" /> : <Zap className="w-8 h-8 fill-current" />}
        </button>
      </div>

      {/* Blocker Simulation Reminder */}
      {isActive && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-950/20 text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-900/30"
        >
          <ShieldAlert className="w-3 h-3" />
          DISTRACTION SHIELD ACTIVE
        </motion.div>
      )}
    </div>
  );
}
