import React from 'react';
import '../styles/items.css';

const COLORS = {
  red: '#FF6B6B',
  blue: '#4ECDC4',
  yellow: '#FFE66D',
  green: '#95E1D3',
  purple: '#C7CEEA',
  orange: '#FFB366',
};

function Sausage({ sausage, onDragStart, isDragging }) {
  return (
    <div
      className={`sausage ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={onDragStart}
      style={{
        backgroundColor: COLORS[sausage.color] || COLORS.red,
      }}
      title={`${sausage.color.charAt(0).toUpperCase() + sausage.color.slice(1)} Sausage`}
    >
      <span className="sausage-icon">🌭</span>
    </div>
  );
}

export default Sausage;