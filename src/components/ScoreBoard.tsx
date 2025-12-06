import React, { useState, useEffect, useRef } from 'react';
import { Player, GameMode } from '../types';
import { COLORS } from '../constants';
import { RotateCcw, User, Cpu, Home } from 'lucide-react';

interface ScoreBoardProps {
  scores: {
    [Player.P1]: number;
    [Player.P2]: number;
  };
  currentPlayer: Player;
  mode: GameMode;
  onReset: () => void;
  onHome: () => void;
}

const ScoreNumber: React.FC<{ score: number; highlightColor: string }> = ({ score, highlightColor }) => {
  const [animate, setAnimate] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 300);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <span 
      className={`
        text-4xl font-black transition-all duration-300 transform inline-block mt-1
        ${animate ? `scale-125 ${highlightColor}` : 'scale-100 text-slate-800'}
      `}
    >
      {score}
    </span>
  );
};

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ scores, currentPlayer, mode, onReset, onHome }) => {
  const p1Name = "You";
  const p2Name = mode === GameMode.PvCPU ? "Bot" : "Friend";

  return (
    <div className="w-full max-w-lg mx-auto mb-6 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight flex items-center gap-1.5 drop-shadow-sm">
          Dots<span className="text-emerald-500">.</span>Boxes
        </h1>
        
        <div className="flex gap-3">
          <button 
            onClick={onHome}
            className="group p-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-100 active:scale-95 active:shadow-inner"
            aria-label="Home"
            title="Back to Home"
          >
            <Home size={20} className="group-hover:stroke-2" />
          </button>
          <button 
            onClick={onReset}
            className="group p-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-100 active:scale-95 active:shadow-inner"
            aria-label="Restart Game"
            title="Restart Game"
          >
            <RotateCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="flex flex-col sm:flex-row gap-4 md:gap-8 justify-between">
        
        {/* Player 1 (Emerald) */}
        <div 
          className={`
            flex-1 relative p-4 rounded-3xl transition-all duration-500 border
            ${currentPlayer === Player.P1 
              ? `bg-white/90 backdrop-blur-sm border-emerald-500/50 shadow-lg shadow-emerald-500/10 scale-105 z-10` 
              : 'bg-white/40 border-transparent shadow-none scale-100 opacity-60 hover:opacity-100'}
          `}
        >
          <div className="flex flex-col items-center">
            <div className={`flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-wider mb-1 ${COLORS[Player.P1].text}`}>
              <User size={14} className="md:w-4 md:h-4" /> {p1Name}
            </div>
            <ScoreNumber score={scores[Player.P1]} highlightColor={COLORS[Player.P1].text} />
          </div>
          {currentPlayer === Player.P1 && (
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md animate-in fade-in slide-in-from-bottom-2">
              TURN
            </div>
          )}
        </div>

        {/* Player 2 (Orange) */}
        <div 
          className={`
            flex-1 relative p-4 rounded-3xl transition-all duration-500 border
            ${currentPlayer === Player.P2 
              ? `bg-white/90 backdrop-blur-sm border-orange-500/50 shadow-lg shadow-orange-500/10 scale-105 z-10` 
              : 'bg-white/40 border-transparent shadow-none scale-100 opacity-60 hover:opacity-100'}
          `}
        >
          <div className="flex flex-col items-center">
             <div className={`flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-wider mb-1 ${COLORS[Player.P2].text}`}>
              {mode === GameMode.PvCPU ? <Cpu size={14} className="md:w-4 md:h-4" /> : <User size={14} className="md:w-4 md:h-4" />} 
              {p2Name}
            </div>
            <ScoreNumber score={scores[Player.P2]} highlightColor={COLORS[Player.P2].text} />
          </div>
          {currentPlayer === Player.P2 && (
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md animate-in fade-in slide-in-from-bottom-2">
              TURN
            </div>
          )}
        </div>

      </div>
    </div>
  );
};