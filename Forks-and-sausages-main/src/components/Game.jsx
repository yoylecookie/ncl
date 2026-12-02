import React, { useState, useEffect, useRef } from 'react';
import GameBoard from './GameBoard';
import HUD from './HUD';
import { useGameStore } from '../hooks/useGameState';
import '../styles/game.css';

function Game({ onGameOver, onBack }) {
  const {
    score,
    level,
    lives,
    combo,
    sausages,
    forks,
    powerUps,
    initializeGame,
    updateScore,
    removeLife,
    levelUp,
    increaseCombo,
  } = useGameStore();

  const [isPaused, setIsPaused] = useState(false);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const gameRef = useRef(null);

  useEffect(() => {
    initializeGame(1);
  }, []);

  useEffect(() => {
    if (lives <= 0) {
      onGameOver();
    }
  }, [lives]);

  const handleMatch = (sausageId, forkId) => {
    let points = 10;
    if (combo > 1) points = Math.floor(10 * combo);
    
    updateScore(points);
    increaseCombo();
    
    const newMatched = [...matchedPairs, { sausageId, forkId }];
    setMatchedPairs(newMatched);
    
    if (newMatched.length === forks.length) {
      setTimeout(() => {
        levelUp(level + 1);
        setMatchedPairs([]);
      }, 500);
    }
  };

  const handleMiss = () => {
    removeLife();
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="game-container" ref={gameRef}>
      <HUD 
        score={score} 
        level={level} 
        lives={lives} 
        combo={combo}
        onPause={handlePause}
        onBack={onBack}
      />
      {!isPaused ? (
        <GameBoard
          sausages={sausages}
          forks={forks}
          powerUps={powerUps}
          matchedPairs={matchedPairs}
          onMatch={handleMatch}
          onMiss={handleMiss}
          level={level}
        />
      ) : (
        <div className="pause-overlay">
          <div className="pause-menu">
            <h1>⏸️ PAUSED</h1>
            <button onClick={handlePause} className="btn btn-primary">▶️ Resume</button>
            <button onClick={onBack} className="btn btn-secondary">🏠 Back to Menu</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Game;