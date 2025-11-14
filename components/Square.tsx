
import React from 'react';
import type { Player } from '../types';

interface SquareProps {
  value: Player;
  onClick: () => void;
  isWinning: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinning }) => {
  const textClass = value === 'X' ? 'text-sky-400' : 'text-teal-400';
  const bgClass = isWinning ? 'bg-green-500/30' : 'bg-gray-800 hover:bg-gray-700';

  return (
    <button
      className={`w-24 h-24 md:w-32 md:h-32 m-1 flex items-center justify-center rounded-lg shadow-lg transition-all duration-200 ease-in-out transform hover:scale-105 ${bgClass}`}
      onClick={onClick}
    >
      <span className={`text-6xl md:text-7xl font-bold ${textClass}`}>
        {value}
      </span>
    </button>
  );
};

export default Square;
