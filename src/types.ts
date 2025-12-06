export const Player = {
  None: 'None',
  P1: 'P1',   // Emerald (User)
  P2: 'P2',   // Orange (Opponent/Bot)
} as const;

export type Player = (typeof Player)[keyof typeof Player];


export const GameMode = {
  PvP: 'PvP',
  PvCPU: 'PvCPU',
} as const;

export type GameMode = (typeof GameMode)[keyof typeof GameMode];


export const Difficulty = {
  Easy: 'Easy',
  Medium: 'Medium',
  Hard: 'Hard',
} as const;

export type Difficulty = (typeof Difficulty)[keyof typeof Difficulty];


export type GridSize = {
  rows: number;
  cols: number;
};

export type LineType = 'horizontal' | 'vertical';

export interface LineState {
  owner: Player;
  isTaken: boolean;
}

export interface BoxState {
  owner: Player;
}

export interface GameState {
  hLines: boolean[][]; // [row][col]
  vLines: boolean[][]; // [row][col]
  boxes: Player[][];   // [row][col]
  currentPlayer: Player;
  scores: {
    [Player.P1]: number;
    [Player.P2]: number;
  };
  winner: Player;
  isGameOver: boolean;
  mode: GameMode;
  difficulty: Difficulty;
  gameStage: 'start' | 'playing' | 'finished';
}