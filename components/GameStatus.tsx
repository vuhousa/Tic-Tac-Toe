
import React from 'react';
import type { Player } from '../types';

interface GameStatusProps {
  winner: Player | 'Draw';
  isXNext: boolean;
}

const GameStatus: React.FC<GameStatusProps> = ({ winner, isXNext }) => {
  let status;
  let statusClasses = "text-3xl font-bold transition-all duration-300";

  if (winner) {
    if (winner === 'Draw') {
      status = "It's a Draw!";
      statusClasses += " text-yellow-400";
    } else {
      status = `Winner: ${winner}`;
      statusClasses += winner === 'X' ? " text-sky-400" : " text-teal-400";
    }
  } else {
    status = `Next player: ${isXNext ? 'X' : 'O'}`;
    statusClasses += " text-white";
  }

  return (
    <div className="my-6 p-4 rounded-lg bg-gray-800/50 shadow-inner">
      <h2 className={statusClasses}>{status}</h2>
    </div>
  );
};

export default GameStatus;
