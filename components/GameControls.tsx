
import React from 'react';

interface GameControlsProps {
  onRestart: () => void;
  onChangeMode: () => void;
}

const GameControls: React.FC<GameControlsProps> = ({ onRestart, onChangeMode }) => {
  return (
    <div className="mt-8 flex space-x-4">
      <button
        onClick={onRestart}
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition-all duration-200"
      >
        Restart Game
      </button>
      <button
        onClick={onChangeMode}
        className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition-all duration-200"
      >
        Change Mode
      </button>
    </div>
  );
};

export default GameControls;
