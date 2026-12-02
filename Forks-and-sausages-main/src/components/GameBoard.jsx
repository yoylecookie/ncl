import React, { useState } from 'react';
import Sausage from './Sausage';
import Fork from './Fork';
import '../styles/gameboard.css';

function GameBoard({ sausages, forks, powerUps, matchedPairs, onMatch, onMiss, level }) {
  const [draggedSausage, setDraggedSausage] = useState(null);

  const handleSausageDragStart = (e, sausage) => {
    setDraggedSausage(sausage);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleForkDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleForkDrop = (e, fork) => {
    e.preventDefault();
    
    if (!draggedSausage) return;

    const isMatch = draggedSausage.color === fork.color;
    
    if (isMatch) {
      onMatch(draggedSausage.id, fork.id);
    } else {
      onMiss();
    }
    
    setDraggedSausage(null);
  };

  const isMatched = (itemId) => {
    return matchedPairs.some(pair => pair.sausageId === itemId || pair.forkId === itemId);
  };

  return (
    <div className="game-board">
      <div className="board-section sausages-section">
        <h2>🌭 Sausages</h2>
        <div className="items-container">
          {sausages.map((sausage) => (
            !isMatched(sausage.id) && (
              <Sausage
                key={sausage.id}
                sausage={sausage}
                onDragStart={(e) => handleSausageDragStart(e, sausage)}
                isDragging={draggedSausage?.id === sausage.id}
              />
            )
          ))}
        </div>
      </div>

      <div className="board-section forks-section">
        <h2>🍴 Forks</h2>
        <div className="items-container">
          {forks.map((fork) => (
            !isMatched(fork.id) && (
              <Fork
                key={fork.id}
                fork={fork}
                onDragOver={handleForkDragOver}
                onDrop={(e) => handleForkDrop(e, fork)}
              />
            )
          ))}
        </div>
      </div>

      {powerUps.length > 0 && (
        <div className="power-ups-panel">
          <h3>⚡ Power-ups</h3>
          <div className="power-ups-list">
            {powerUps.map((pu) => (
              <div key={pu.id} className="power-up" title={pu.name}>
                {pu.icon}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default GameBoard;