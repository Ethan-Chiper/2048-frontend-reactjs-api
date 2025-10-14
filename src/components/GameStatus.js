import React from 'react';
import './GameStatus.css';

const GameStatus = ({ game, message, onMove }) => {
  return (
    <div className="game-status">
      <p>{message}</p>
      <div className="board">
        {game.board.map((row, i) => (
          <div key={i} className="row">
            {row.map((cell, j) => (
              <div key={j} className={`cell cell-${cell}`}>
                {cell !== 0 ? cell : ''}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p>Score: {game.score}</p>
      {game.win && <h2>🎉 You Win!</h2>}
      {game.game_over && <h2>💀 Game Over!</h2>}
      <div className="controls">
        <button onClick={() => onMove('up')}>↑ Up</button>
        <button onClick={() => onMove('left')}>← Left</button>
        <button onClick={() => onMove('right')}>Right →</button>
        <button onClick={() => onMove('down')}>↓ Down</button>
      </div>
    </div>
  );
};

export default GameStatus;
