import React, { useState } from 'react';
import { GameMode, Difficulty } from '../types';
import { User, Cpu, ChevronRight, Zap, Brain, Shield } from 'lucide-react';

interface StartScreenProps {
  onStart: (mode: GameMode, difficulty: Difficulty) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Medium);

  if (!selectedMode) {
    return (
      <div className="w-full max-w-md mx-auto p-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="text-center mb-10">
          <div className="inline-block p-4 rounded-3xl bg-emerald-100 mb-4 shadow-inner">
            <div
              style={{ width: 'clamp(48px, 12vw, 72px)', height: 'clamp(48px, 12vw, 72px)' }}
              className="bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/30 flex items-center justify-center"
            >
              <User size={20} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">Dots & Boxes</h1>
          <p className="text-slate-500 font-medium">Capture squares, outsmart your opponent.</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setSelectedMode(GameMode.PvP)}
            className="w-full group relative p-6 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border-2 border-white hover:border-emerald-500 hover:shadow-emerald-500/10 transition-all duration-300 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <User size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">VS Friend</h3>
                  <p className="text-slate-400 text-sm">Play on the same device</p>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <button
            onClick={() => setSelectedMode(GameMode.PvCPU)}
            className="w-full group relative p-6 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border-2 border-white hover:border-orange-500 hover:shadow-orange-500/10 transition-all duration-300 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Cpu size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">VS Bot</h3>
                  <p className="text-slate-400 text-sm">Challenge the AI</p>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        </div>
      </div>
    );
  }

  // CPU Difficulty Selection
  if (selectedMode === GameMode.PvCPU) {
    return (
      <div className="w-full max-w-md mx-auto p-6 animate-in fade-in slide-in-from-right-8 duration-500">
        <button 
          onClick={() => setSelectedMode(null)}
          className="text-slate-400 hover:text-slate-600 font-medium mb-6 flex items-center gap-1 transition-colors"
        >
          &larr; Back
        </button>

        <h2 className="text-3xl font-black text-slate-800 mb-2">Select Difficulty</h2>
        <p className="text-slate-500 mb-8">How smart should the bot be?</p>

        <div className="grid gap-4">
          {[
            { id: Difficulty.Easy, icon: Zap, color: 'text-lime-600', bg: 'bg-lime-50', desc: 'Random moves', border: 'hover:border-lime-500' },
            { id: Difficulty.Medium, icon: Brain, color: 'text-amber-600', bg: 'bg-amber-50', desc: 'Balanced strategy', border: 'hover:border-amber-500' },
            { id: Difficulty.Hard, icon: Shield, color: 'text-red-600', bg: 'bg-red-50', desc: 'Master tactician', border: 'hover:border-red-500' }
          ].map((level) => (
            <button
              key={level.id}
              onClick={() => onStart(GameMode.PvCPU, level.id)}
              className={`
                group p-4 rounded-2xl border-2 transition-all duration-300 flex items-center gap-4 text-left
                ${difficulty === level.id 
                  ? 'border-slate-800 bg-white shadow-xl scale-105 z-10' 
                  : `border-transparent bg-white shadow-sm hover:bg-slate-50 ${level.border}`}
              `}
              onMouseEnter={() => setDifficulty(level.id)}
            >
              <div className={`p-3 rounded-xl ${level.bg} ${level.color}`}>
                <level.icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-800">{level.id}</h3>
                  {difficulty === level.id && <div className="w-2 h-2 rounded-full bg-slate-800" />}
                </div>
                <p className="text-xs text-slate-400">{level.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Just a fallback
  onStart(GameMode.PvP, Difficulty.Medium);
  return null;
};