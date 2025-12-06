import React from 'react';
import { Player } from '../types';
import { COLORS } from '../constants';

interface BoxProps {
  owner: Player;
  currentPlayer: Player;
}

export const Box: React.FC<BoxProps> = ({ owner }) => {
  const isOwned = owner !== Player.None;
  const ownerStyles = COLORS[owner];
  // Subtle hint for empty boxes showing who might claim it
  const hoverHint = !isOwned 
    ? `hover:bg-slate-100 transition-colors duration-300` 
    : '';

  return (
    <div className={`w-full h-full relative flex items-center justify-center p-1 rounded-2xl ${hoverHint}`}>
      {/* Background Fill */}
      <div
        className={`absolute inset-0 m-1 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOwned ? `scale-100 opacity-100 ${ownerStyles.light}` : 'scale-50 opacity-0'}`}
      />

      {/* Center Icon/Dot (responsive) */}
      <div
        style={{ width: 'clamp(12px, 6%, 28px)', height: 'clamp(12px, 6%, 28px)' }}
        className={`relative z-10 rounded-full transition-all duration-500 delay-100 ease-out shadow-sm ${isOwned ? `scale-100 opacity-100 ${ownerStyles.main}` : 'scale-0 opacity-0'}`}
      />
    </div>
  );
};
