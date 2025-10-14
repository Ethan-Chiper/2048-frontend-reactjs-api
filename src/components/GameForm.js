import React, { useState } from 'react';

const GameForm = ({ onStart, userId, setUserId }) => {
  return (
    <div className="game-form">
      <input
        type="text"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        placeholder="Enter your user ID"
      />
      <button onClick={onStart}>Start New Game</button>
    </div>
  );
};

export default GameForm;
