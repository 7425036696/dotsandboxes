import { Player } from './types';

export const DEFAULT_GRID_SIZE = { rows: 6, cols: 6 };

export const COLORS = {
  [Player.P1]: {
    name: 'Emerald',
    main: 'bg-emerald-500',
    light: 'bg-emerald-50',
    border: 'border-emerald-500',
    text: 'text-emerald-600',
    shadow: 'shadow-emerald-200',
    ring: 'ring-emerald-400',
    glow: 'shadow-[0_0_15px_rgba(16,185,129,0.5)]',
  },
  [Player.P2]: {
    name: 'Orange',
    main: 'bg-orange-500',
    light: 'bg-orange-50',
    border: 'border-orange-500',
    text: 'text-orange-600',
    shadow: 'shadow-orange-200',
    ring: 'ring-orange-400',
    glow: 'shadow-[0_0_15px_rgba(249,115,22,0.5)]',
  },
  [Player.None]: {
    name: 'None',
    main: 'bg-slate-200',
    light: 'bg-transparent',
    border: 'border-slate-200',
    text: 'text-slate-400',
    shadow: 'shadow-none',
    ring: 'ring-slate-200',
    glow: 'shadow-none',
  }
};

export const PLAYER_NAMES = {
  [Player.P1]: "You",
  [Player.P2]: "Opponent",
};