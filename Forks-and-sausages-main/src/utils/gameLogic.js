const COLORS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
const POWER_UP_TYPES = [
  { name: 'Magnet', icon: '🧲', effect: 'auto-match' },
  { name: 'Bomb', icon: '💥', effect: 'clear-section' },
  { name: 'Freeze', icon: '❄️', effect: 'slow-time' },
  { name: 'Rainbow', icon: '🌈', effect: 'match-any' },
];

export function generateLevel(level) {
  const baseSausageCount = 3;
  const difficulty = Math.floor((level - 1) / 5);
  const sausageCount = Math.min(baseSausageCount + level, 12);
  const forkCount = sausageCount;
  const powerUpCount = Math.floor(level / 3) + (difficulty > 0 ? 1 : 0);

  const sausages = generateItems(sausageCount, 'sausage');
  const forks = generateItems(forkCount, 'fork');
  const powerUps = generatePowerUps(powerUpCount);

  return {
    sausages,
    forks,
    powerUps,
    difficulty,
  };
}

function generateItems(count, type) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: `${type}-${Math.random()}-${i}`,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      type,
    });
  }
  return items;
}

function generatePowerUps(count) {
  const powerUps = [];
  for (let i = 0; i < count; i++) {
    const pu = POWER_UP_TYPES[Math.floor(Math.random() * POWER_UP_TYPES.length)];
    powerUps.push({
      id: `powerup-${i}`,
      ...pu,
    });
  }
  return powerUps;
}

export function calculateMatchScore(sausage, fork, combo) {
  let basePoints = 10;
  
  if (sausage.color === fork.color) {
    basePoints += 15;
  }
  
  return basePoints * Math.max(1, combo);
}

export function checkLevelComplete(matchedCount, totalItems) {
  return matchedCount === totalItems;
}