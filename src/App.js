import React, { useState, useEffect } from 'react';
import GameForm from './components/GameForm';
import GameStatus from './components/GameStatus';
import { startGame, makeMove, getGameState } from './api';

function App() {
  const [userId, setUserId] = useState('player1');
  const [game, setGame] = useState(null);
  const [message, setMessage] = useState('');

  const handleStart = async () => {
    const res = await startGame(userId);
    if (!res.error) setGame(res.data);
    setMessage(res.message);
  };

  const handleMove = async (direction) => {
    if (!game || game.game_over || game.win) {
      setMessage('Game over or won! Restart to play.');
      return;
    }
    const res = await makeMove(userId, direction);
    setGame(res.data);
    setMessage(res.message);
  };

  useEffect(() => {
    // Load existing game if any
    const loadState = async () => {
      const res = await getGameState(userId);
      if (!res.error) setGame(res.data);
    };
    loadState();
  }, [userId]);

  return (
    <div className="App">
      <h1>2048 Game</h1>
      <GameForm onStart={handleStart} userId={userId} setUserId={setUserId} />
      {game && (
        <GameStatus
          game={game}
          message={message}
          onMove={handleMove}
        />
      )}
    </div>
  );
}

export default App;
