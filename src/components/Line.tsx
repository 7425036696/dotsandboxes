import React from 'react';
import type{ Player, LineType } from '../types';
import { COLORS } from '../constants';

interface LineProps {
  type: LineType;
  isTaken: boolean;
  currentPlayer: Player;
  onClick: () => void;
}

export const Line: React.FC<LineProps> = ({ type, isTaken, currentPlayer, onClick }) => {
  const isHorizontal = type === 'horizontal';

  // Determine hover/active color based on current player
  const activeColor = COLORS[currentPlayer];
  const hoverClass = `group-hover:${activeColor.main} group-active:${activeColor.main}`;
  const glowClass = `group-hover:${activeColor.glow} group-active:${activeColor.glow}`;

  // Taken line style (Solid Dark Slate for high contrast)
  const takenColor = 'bg-slate-800';

  return (
    <div
      className={`z-10 group flex items-center justify-center w-full h-full cursor-pointer touch-manipulation`}
      onClick={(e) => {
        if (!isTaken) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      {/* Visual Line: size expressed as percentages so it scales with the cell */}
      <div
        style={isHorizontal ? { width: '72%', height: '12%' } : { width: '12%', height: '72%' }}
        className={
          `rounded-full transition-all duration-300 ease-out
          ${isTaken ? `${takenColor} opacity-100` : `opacity-0 scale-90 bg-slate-300 ${hoverClass} ${glowClass} group-hover:opacity-100 group-hover:scale-100 group-active:scale-95 group-active:opacity-100`}`
        }
      />
    </div>
  );
};
