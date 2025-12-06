import React from 'react';
import { Player, GameMode } from '../types';
import { COLORS } from '../constants';
import { Trophy, RefreshCw, Home } from 'lucide-react';

interface WinnerModalProps {
  winner: Player;
  scores: {
    [Player.P1]: number;
    [Player.P2]: number;
  };
  mode: GameMode;
  onRestart: () => void;
  onHome: () => void;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({ winner, scores, mode, onRestart, onHome }) => {
  const isDraw = winner === Player.None;
  const isBotGame = mode === GameMode.PvCPU;
  
  let title = "";
  if (isDraw) title = "It's a Draw!";
  else if (isBotGame && winner === Player.P2) title = "Bot Wins!";
  else if (isBotGame && winner === Player.P1) title = "You Win!";
  else title = `${winner === Player.P1 ? "Player 1" : "Player 2"} Wins!`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-500">
      <div className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-sm w-full text-center transform transition-all animate-in zoom-in-95 duration-300 border-4 border-white">
        
        <div className="mb-6 flex justify-center">
          <div className={`p-6 rounded-full shadow-inner ${isDraw ? 'bg-slate-100' : COLORS[winner].light}`}>
            <Trophy className={`${isDraw ? 'text-slate-400' : COLORS[winner].text} w-12 h-12 sm:w-14 sm:h-14`} />
          </div>
        </div>

        <h2 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">
          {title}
        </h2>
        
        <div className="flex justify-center gap-4 text-xl font-bold mb-8">
           <span className="text-emerald-600">{scores[Player.P1]}</span>
           <span className="text-slate-300">-</span>
           <span className="text-orange-600">{scores[Player.P2]}</span>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full py-4 px-6 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
          >
            <RefreshCw size={20} />
            Play Again
          </button>
          
           <button
            onClick={onHome}
            className="w-full py-3 px-6 rounded-xl text-slate-500 font-bold hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Home size={20} />
            Main Menu
          </button>
        </div>

      </div>
    </div>
  );
};