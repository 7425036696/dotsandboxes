import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameMode, Difficulty } from '../types';
import type { GridSize, GameState } from '../types';
import { DEFAULT_GRID_SIZE } from '../constants';
import { Line } from './Line';
import { Box } from './Box';
import { ScoreBoard } from './ScoreBoard';
import { WinnerModal } from './WinnerModal';
import { StartScreen } from './StartScreen';
import { getBotMove } from '../utils/botLogic';

interface GameBoardProps {
  initialSize?: GridSize;
}

export const GameBoard: React.FC<GameBoardProps> = ({ initialSize = DEFAULT_GRID_SIZE }) => {
  const [gridSize] = useState<GridSize>(initialSize);
  
  // Initialize State
  const initializeGame = (mode: GameMode, difficulty: Difficulty): GameState => ({
    hLines: Array(initialSize.rows).fill(null).map(() => Array(initialSize.cols - 1).fill(false)),
    vLines: Array(initialSize.rows - 1).fill(null).map(() => Array(initialSize.cols).fill(false)),
    boxes: Array(initialSize.rows - 1).fill(null).map(() => Array(initialSize.cols - 1).fill(Player.None)),
    currentPlayer: Player.P1,
    scores: { [Player.P1]: 0, [Player.P2]: 0 },
    winner: Player.None,
    isGameOver: false,
    mode,
    difficulty,
    gameStage: 'playing',
  });

  // Initial state is just a placeholder until StartScreen sets it
  const [gameState, setGameState] = useState<GameState>({
    ...initializeGame(GameMode.PvP, Difficulty.Medium),
    gameStage: 'start'
  });

  const handleStart = (mode: GameMode, difficulty: Difficulty) => {
    setGameState(initializeGame(mode, difficulty));
  };

  const handleReset = () => {
    setGameState(prev => initializeGame(prev.mode, prev.difficulty));
  };

  const handleHome = () => {
    setGameState(prev => ({ ...prev, gameStage: 'start' }));
  };

  // Bot Turn Effect
  useEffect(() => {
    if (
      gameState.gameStage === 'playing' &&
      !gameState.isGameOver &&
      gameState.mode === GameMode.PvCPU &&
      gameState.currentPlayer === Player.P2
    ) {
      // Small delay for realism
      const timer = setTimeout(() => {
        const move = getBotMove(gameState, gridSize);
        handleLineClick(move.type, move.r, move.c);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [
    gameState.currentPlayer, 
    gameState.isGameOver, 
    gameState.gameStage,
    gameState.hLines, // Added: Re-trigger if board state changes (combo turns)
    gameState.vLines  // Added: Re-trigger if board state changes (combo turns)
  ]);


  // Handle Move
  const handleLineClick = useCallback((type: 'horizontal' | 'vertical', r: number, c: number) => {
    // Removed the guard clause that was blocking bot execution
    
    setGameState(prev => {
      if (prev.isGameOver) return prev;

      // 1. Validate if line is already taken
      const isTaken = type === 'horizontal' ? prev.hLines[r][c] : prev.vLines[r][c];
      if (isTaken) return prev;

      // 2. Clone state
      const newHLines = prev.hLines.map(row => [...row]);
      const newVLines = prev.vLines.map(row => [...row]);
      const newBoxes = prev.boxes.map(row => [...row]);
      const newScores = { ...prev.scores };
      let boxesCompleted = 0;

      // 3. Mark line
      if (type === 'horizontal') newHLines[r][c] = true;
      else newVLines[r][c] = true;

      // 4. Check for completed boxes
      const checkAndFillBox = (br: number, bc: number) => {
        if (
          br >= 0 && br < gridSize.rows - 1 &&
          bc >= 0 && bc < gridSize.cols - 1 &&
          newBoxes[br][bc] === Player.None
        ) {
          const top = newHLines[br][bc];
          const bottom = newHLines[br + 1][bc];
          const left = newVLines[br][bc];
          const right = newVLines[br][bc + 1];

          if (top && bottom && left && right) {
            newBoxes[br][bc] = prev.currentPlayer;
            boxesCompleted++;
          }
        }
      };

      if (type === 'horizontal') {
        checkAndFillBox(r - 1, c);
        checkAndFillBox(r, c);
      } else {
        checkAndFillBox(r, c - 1);
        checkAndFillBox(r, c);
      }

      // 5. Update Scores
      if (boxesCompleted > 0 && prev.currentPlayer !== Player.None) {
        newScores[prev.currentPlayer] += boxesCompleted;
      }

      // 6. Next Turn
      const nextPlayer = boxesCompleted > 0 ? prev.currentPlayer : (prev.currentPlayer === Player.P1 ? Player.P2 : Player.P1);

      // 7. Game Over Check
      const totalBoxes = (gridSize.rows - 1) * (gridSize.cols - 1);
      const totalScore = newScores[Player.P1] + newScores[Player.P2];
      const isGameOver = totalScore === totalBoxes;
      
      let winner: Player = Player.None;
      if (isGameOver) {
        if (newScores[Player.P1] > newScores[Player.P2]) winner = Player.P1;
        else if (newScores[Player.P2] > newScores[Player.P1]) winner = Player.P2;
      }

      return {
        ...prev,
        hLines: newHLines,
        vLines: newVLines,
        boxes: newBoxes,
        scores: newScores,
        currentPlayer: nextPlayer,
        isGameOver,
        winner,
        gameStage: isGameOver ? 'finished' : 'playing'
      };
    });
  }, [gridSize]);

  // View: Start Screen
  if (gameState.gameStage === 'start') {
    return <StartScreen onStart={handleStart} />;
  }

  // View: Playing
  const totalRows = gridSize.rows * 2 - 1;
  const totalCols = gridSize.cols * 2 - 1;

  // Use equal-sized grid cells so the board can scale responsively
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${totalCols}, 1fr)`,
    gridTemplateRows: `repeat(${totalRows}, 1fr)`,
    gap: 0,
  } as React.CSSProperties;

  const renderGridItems = () => {
    const items: React.JSX.Element[] = [];
    
    // Check if it's user's turn for disabling clicks visually
    const isBotTurn = gameState.mode === GameMode.PvCPU && gameState.currentPlayer === Player.P2;

    for (let r = 0; r < totalRows; r++) {
      for (let c = 0; c < totalCols; c++) {
        const key = `${r}-${c}`;
        const isDotRow = r % 2 === 0;
        const isDotCol = c % 2 === 0;

        if (isDotRow && isDotCol) {
          items.push(
            <div key={key} className="flex items-center justify-center pointer-events-none">
              <div
                style={{ width: '8%', height: '8%', minWidth: 6, minHeight: 6, maxWidth: 20, maxHeight: 20 }}
                className="bg-slate-800 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
              />
            </div>
          );
        }
        else if (isDotRow && !isDotCol) {
          const logicRow = r / 2;
          const logicCol = (c - 1) / 2;
          items.push(
            <div key={key} className="w-full h-full flex items-center justify-center">
               <Line 
                 type="horizontal"
                 isTaken={gameState.hLines[logicRow][logicCol]}
                 currentPlayer={gameState.currentPlayer}
                 onClick={() => !isBotTurn && handleLineClick('horizontal', logicRow, logicCol)}
               />
            </div>
          );
        }
        else if (!isDotRow && isDotCol) {
          const logicRow = (r - 1) / 2;
          const logicCol = c / 2;
          items.push(
            <div key={key} className="w-full h-full flex items-center justify-center">
              <Line 
                 type="vertical"
                 isTaken={gameState.vLines[logicRow][logicCol]}
                 currentPlayer={gameState.currentPlayer}
                 onClick={() => !isBotTurn && handleLineClick('vertical', logicRow, logicCol)}
               />
            </div>
          );
        }
        else {
          const logicRow = (r - 1) / 2;
          const logicCol = (c - 1) / 2;
          items.push(
            <div key={key} className="w-full h-full pointer-events-none">
              <Box 
                owner={gameState.boxes[logicRow][logicCol]} 
                currentPlayer={gameState.currentPlayer}
              />
            </div>
          );
        }
      }
    }
    return items;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto animate-in fade-in duration-700">
      <ScoreBoard 
        scores={gameState.scores} 
        currentPlayer={gameState.currentPlayer}
        mode={gameState.mode}
        onReset={handleReset}
        onHome={handleHome}
      />
      
      {/* Game Board Container: responsive square */}
      <div className="relative p-4 sm:p-6 md:p-8 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 touch-none select-none overflow-hidden ring-1 ring-white/60">
        <div style={{ width: 'min(92vw, 720px)', maxWidth: '720px', aspectRatio: '1 / 1', margin: '0 auto' }}>
          <div style={gridStyle} className="w-full h-full">
            {renderGridItems()}
          </div>
        </div>
      </div>

      <div className="mt-8 text-slate-500 font-medium text-center text-sm min-h-[20px]">
        {gameState.mode === GameMode.PvCPU && gameState.currentPlayer === Player.P2 
          ? <span className="flex items-center gap-2 justify-center animate-pulse"><div className="w-2 h-2 bg-orange-500 rounded-full"/> Bot is thinking...</span>
          : <span className="opacity-70">Tap a line to connect dots</span>
        }
      </div>

      {gameState.isGameOver && (
        <WinnerModal 
          winner={gameState.winner}
          scores={gameState.scores}
          mode={gameState.mode}
          onRestart={handleReset}
          onHome={handleHome}
        />
      )}
    </div>
  );
};