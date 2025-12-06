import type{ GameState, GridSize } from '../types';
import { Difficulty } from '../types';

type Move = { type: 'horizontal' | 'vertical'; r: number; c: number };

// Helper to get all available lines
const getAvailableMoves = (hLines: boolean[][], vLines: boolean[][], size: GridSize): Move[] => {
  const moves: Move[] = [];
  
  // Horizontal
  for (let r = 0; r < size.rows; r++) {
    for (let c = 0; c < size.cols - 1; c++) {
      if (!hLines[r][c]) moves.push({ type: 'horizontal', r, c });
    }
  }

  // Vertical
  for (let r = 0; r < size.rows - 1; r++) {
    for (let c = 0; c < size.cols; c++) {
      if (!vLines[r][c]) moves.push({ type: 'vertical', r, c });
    }
  }
  
  return moves;
};

// Helper to count lines around a specific box
const countLinesAroundBox = (
  r: number, 
  c: number, 
  hLines: boolean[][], 
  vLines: boolean[][]
): number => {
  let count = 0;
  if (hLines[r][c]) count++;       // Top
  if (hLines[r + 1][c]) count++;   // Bottom
  if (vLines[r][c]) count++;       // Left
  if (vLines[r][c + 1]) count++;   // Right
  return count;
};

// Returns a move that completes a box if one exists
const findScoringMove = (
  moves: Move[], 
  hLines: boolean[][], 
  vLines: boolean[][],
  size: GridSize
): Move | null => {
  for (const move of moves) {
    // Simulate move
    const isH = move.type === 'horizontal';
    // Check adjacent boxes
    const boxesToCheck = [];
    
    if (isH) {
      if (move.r > 0) boxesToCheck.push({ r: move.r - 1, c: move.c }); // Box above
      if (move.r < size.rows - 1) boxesToCheck.push({ r: move.r, c: move.c }); // Box below
    } else {
      if (move.c > 0) boxesToCheck.push({ r: move.r, c: move.c - 1 }); // Box left
      if (move.c < size.cols - 1) boxesToCheck.push({ r: move.r, c: move.c }); // Box right
    }

    // If any checked box currently has 3 lines, this move will make it 4 (score)
    for (const box of boxesToCheck) {
      if (countLinesAroundBox(box.r, box.c, hLines, vLines) === 3) {
        return move;
      }
    }
  }
  return null;
};

// Returns true if a move would give the opponent a point (i.e., sets a box to 3 lines)
const isBadMove = (
  move: Move, 
  hLines: boolean[][], 
  vLines: boolean[][],
  size: GridSize
): boolean => {
  const isH = move.type === 'horizontal';
  const boxesToCheck = [];

  if (isH) {
    if (move.r > 0) boxesToCheck.push({ r: move.r - 1, c: move.c });
    if (move.r < size.rows - 1) boxesToCheck.push({ r: move.r, c: move.c });
  } else {
    if (move.c > 0) boxesToCheck.push({ r: move.r, c: move.c - 1 });
    if (move.c < size.cols - 1) boxesToCheck.push({ r: move.r, c: move.c });
  }

  // A move is "Bad" if it makes a box have 3 lines (allowing opponent to take it next)
  // Note: We only care if it sets it to exactly 3. If it sets it to 4, it's a scoring move (handled elsewhere).
  for (const box of boxesToCheck) {
    if (countLinesAroundBox(box.r, box.c, hLines, vLines) === 2) {
      return true;
    }
  }
  return false;
};

export const getBotMove = (
  gameState: GameState, 
  gridSize: GridSize
): Move => {
  const { hLines, vLines, difficulty } = gameState;
  const moves = getAvailableMoves(hLines, vLines, gridSize);

  if (moves.length === 0) return { type: 'horizontal', r: 0, c: 0 }; // Should not happen

  // 1. ALWAYS take a box if possible (All Difficulties usually do this, maybe Random misses it rarely, but let's make bot smart enough to score)
  const scoringMove = findScoringMove(moves, hLines, vLines, gridSize);
  if (scoringMove) return scoringMove;

  // Easy: Just random
  if (difficulty === Difficulty.Easy) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  // Medium & Hard: Avoid bad moves
  const safeMoves = moves.filter(m => !isBadMove(m, hLines, vLines, gridSize));

  if (safeMoves.length > 0) {
    // Pick a random safe move
    return safeMoves[Math.floor(Math.random() * safeMoves.length)];
  }

  // If no safe moves (forced to give points):
  // Hard mode could try to minimize damage (e.g. give smallest chain), but for now random bad move is fine.
  return moves[Math.floor(Math.random() * moves.length)];
};
