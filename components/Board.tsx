
import React from 'react';
import Square from './Square';
import type { Player } from '../types';

interface BoardProps {
  squares: Player[];
  onClick: (i: number) => void;
  winningLine: number[] | null;
}

const Board: React.FC<BoardProps> = ({ squares, onClick, winningLine }) => {
  return (
    <div className="grid grid-cols-3 gap-1 p-2 bg-gray-900/50 rounded-lg">
      {squares.map((square, i) => (
        <Square
          key={i}
          value={square}
          onClick={() => onClick(i)}
          isWinning={winningLine?.includes(i) ?? false}
        />
      ))}
    </div>
  );
};

export default Board;
