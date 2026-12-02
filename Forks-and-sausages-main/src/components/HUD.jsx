import React from 'react';
import '../styles/hud.css';

function HUD({ score, level, lives, combo, onPause, onBack }) {
  return (
    <div className="hud">
      <div className="hud-left">
        <div className="hud-item">
          <span className="label">Score</span>
          <span className="value">{score}</span>
        </div>
        <div className="hud-item">
          <span className="label">Level</span>
          <span className="value">{level}</span>
        </div>
      </div>

      <div className="hud-center">
        {combo > 1 && (
          <div className="combo-indicator">
            🔥 COMBO x{combo}
          </div>
        )}
      </div>

      <div className="hud-right">
        <div className="hud-item lives">
          <span className="label">Lives</span>
          <span className="value">
            {Array(lives).fill('❤️').join('')}
          </span>
        </div>
        <button className="btn-icon" onClick={onPause} title="Pause">
          ⏸️
        </button>
        <button className="btn-icon" onClick={onBack} title="Back to Menu">
          🏠
        </button>
      </div>
    </div>
  );
}

export default HUD;