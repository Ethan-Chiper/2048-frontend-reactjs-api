const API_BASE = 'http://localhost:2514/api/game';

export const startGame = async (userId) => {
  const response = await fetch(`${API_BASE}/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId })
  });
  return await response.json();
};

export const makeMove = async (userId, direction) => {
  const response = await fetch(`${API_BASE}/move`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, direction })
  });
  return await response.json();
};

export const getGameState = async (userId) => {
  const response = await fetch(`${API_BASE}/state/${userId}`);
  return await response.json();
};
