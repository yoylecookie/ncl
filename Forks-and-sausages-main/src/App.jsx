import React, { useState } from 'react';
import Game from './components/Game';
import MainMenu from './components/MainMenu';
import './styles/app.css';

function App() {
  const [gameState, setGameState] = useState('menu');

  const handleStartGame = () => {
    setGameState('playing');
  };

  const handleBackToMenu = () => {
    setGameState('menu');
  };

  const handleGameOver = () => {
    setGameState('gameOver');
  };

  return (
    <div className="app-container">
      {gameState === 'menu' && <MainMenu onStart={handleStartGame} />}
      {gameState === 'playing' && <Game onGameOver={handleGameOver} onBack={handleBackToMenu} />}
    </div>
  );
}

export default App;