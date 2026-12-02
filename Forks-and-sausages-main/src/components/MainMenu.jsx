import React from 'react';
import '../styles/menu.css';

function MainMenu({ onStart }) {
  return (
    <div className="main-menu">
      <div className="menu-content">
        <h1 className="game-title">🍴 Forks & Sausages 🌭</h1>
        <p className="subtitle">Drag the sausages to the forks!</p>
        
        <div className="menu-buttons">
          <button onClick={onStart} className="btn btn-large btn-primary">
            ▶️ Start Game
          </button>
          <button className="btn btn-large btn-secondary">
            🎓 Tutorial
          </button>
          <button className="btn btn-large btn-secondary">
            🏆 Leaderboard
          </button>
          <button className="btn btn-large btn-secondary">
            ⚙️ Settings
          </button>
        </div>

        <div className="menu-info">
          <div className="info-card">
            <h3>🎮 How to Play</h3>
            <p>Drag sausages to match them with forks. Match colors for bonus points!</p>
          </div>
          <div className="info-card">
            <h3>✨ Features</h3>
            <p>∞ Infinite levels • ⚡ Power-ups • 🔥 Combos • 🏆 Scores</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainMenu;