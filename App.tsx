import React, { useState, useEffect, useCallback } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import GameControls from './components/GameControls';
import type { Player, GameMode } from './types';
import { WINNING_COMBINATIONS } from './constants';

const calculateWinner = (squares: Player[]): { winner: Player; line: number[] | null } | null => {
  for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
    const [a, b, c] = WINNING_COMBINATIONS[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
};


const App: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode>(null);
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [humanPlayer, setHumanPlayer] = useState<'X' | 'O'>('X');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);

  const aiPlayer = humanPlayer === 'X' ? 'O' : 'X';
  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : null;
  const isDraw = !winner && board.every(square => square !== null);

  const handleRestart = useCallback(() => {
    setBoard(Array(9).fill(null));
    setIsXNext(true); // X always starts every new game
  }, []);

  const handleClick = (i: number) => {
    const currentPlayer = isXNext ? 'X' : 'O';
    if (winner || board[i] || isAiThinking || (gameMode === 'pve' && currentPlayer === aiPlayer)) {
      return;
    }

    const newBoard = board.slice();
    newBoard[i] = currentPlayer;
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const findBestMove = useCallback((squares: Player[], currentAiPlayer: 'X' | 'O'): number => {
      const currentPlayer = currentAiPlayer === 'X' ? 'O' : 'X';
      // 1. Check if AI can win
      for (let i = 0; i < squares.length; i++) {
        if (!squares[i]) {
          const tempBoard = squares.slice();
          tempBoard[i] = currentAiPlayer;
          if (calculateWinner(tempBoard)?.winner === currentAiPlayer) {
            return i;
          }
        }
      }

      // 2. Check if player can win and block
      for (let i = 0; i < squares.length; i++) {
        if (!squares[i]) {
          const tempBoard = squares.slice();
          tempBoard[i] = currentPlayer;
          if (calculateWinner(tempBoard)?.winner === currentPlayer) {
            return i;
          }
        }
      }
      
      // 3. Take center if available
      if (!squares[4]) return 4;

      // 4. Otherwise, take a random available spot
      const emptySquares = squares
        .map((val, index) => (val === null ? index : null))
        .filter(val => val !== null) as number[];
      
      return emptySquares[Math.floor(Math.random() * emptySquares.length)];
  }, []);


  useEffect(() => {
    const currentPlayer = isXNext ? 'X' : 'O';
    if (gameMode === 'pve' && currentPlayer === aiPlayer && !winner && !isDraw) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
          const bestMove = findBestMove(board, aiPlayer);
          const newBoard = board.slice();
          if (bestMove !== undefined) {
            newBoard[bestMove] = aiPlayer;
            setBoard(newBoard);
            setIsXNext(!isXNext);
          }
          setIsAiThinking(false);
      }, 700);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isXNext, gameMode, winner, isDraw, board, findBestMove, aiPlayer]);

  const selectGameMode = (mode: GameMode, playerChoice?: 'X' | 'O') => {
    setGameMode(mode);
    if(mode === 'pve' && playerChoice) {
        setHumanPlayer(playerChoice);
    }
    handleRestart();
  };
  
  const GameScreen = () => (
    <div className="flex flex-col items-center p-4">
      <GameStatus winner={isDraw ? 'Draw' : winner} isXNext={isXNext} />
      <Board squares={board} onClick={handleClick} winningLine={winningLine} />
      <GameControls onRestart={handleRestart} onChangeMode={() => setGameMode(null)} />
    </div>
  );

  const ModeSelectionScreen = () => (
    <div className="text-center">
      <h1 className="text-5xl font-bold text-white mb-2">Tic-Tac-Toe</h1>
      <p className="text-lg text-gray-400 mb-12">Choose your game mode</p>
      <div className="flex flex-col items-center space-y-6 w-full max-w-sm">
        <button 
          onClick={() => selectGameMode('pvp')}
          className="w-full px-8 py-4 text-xl font-semibold text-white bg-sky-500 rounded-lg shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
        >
          Player vs Player
        </button>

        <div className="w-full bg-gray-900/50 p-4 rounded-lg border border-gray-700 text-center">
            <p className="text-xl font-semibold text-teal-300 mb-4">Player vs AI</p>
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => selectGameMode('pve', 'X')}
                className="w-full px-6 py-3 text-lg font-semibold text-white bg-teal-500 rounded-lg shadow-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
              >
                Play as X (Go First)
              </button>
              <button 
                onClick={() => selectGameMode('pve', 'O')}
                className="w-full px-6 py-3 text-lg font-semibold text-white bg-teal-700 rounded-lg shadow-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
              >
                Play as O (Go Second)
              </button>
            </div>
        </div>
      </div>
    </div>
  );

  return (
    <main className="relative min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center font-sans">
      <div className="bg-gray-800/40 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700">
        {!gameMode ? <ModeSelectionScreen /> : <GameScreen />}
      </div>
       <footer className="absolute bottom-4 w-full text-center text-gray-500 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS.</p>
        <p>Create by Vu Ho 2025</p>
      </footer>
    </main>
  );
};

export default App;
