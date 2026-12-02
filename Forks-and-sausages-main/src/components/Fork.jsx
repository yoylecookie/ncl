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

function Fork({ fork, onDragOver, onDrop }) {
  return (
    <div
      className="fork"
      onDragOver={onDragOver}
      onDrop={onDrop}
      style={{
        backgroundColor: COLORS[fork.color] || COLORS.blue,
        borderColor: COLORS[fork.color] || COLORS.blue,
      }}
      title={`${fork.color.charAt(0).toUpperCase() + fork.color.slice(1)} Fork`}
    >
      <span className="fork-icon">🍴</span>
    </div>
  );
}

export default Fork;