import { create } from 'zustand';
import { generateLevel } from '../utils/gameLogic';

export const useGameStore = create((set) => ({
  score: 0,
  level: 1,
  lives: 3,
  combo: 1,
  sausages: [],
  forks: [],
  powerUps: [],

  initializeGame: (startLevel) => {
    const levelData = generateLevel(startLevel);
    set({
      score: 0,
      level: startLevel,
      lives: 3,
      combo: 1,
      sausages: levelData.sausages,
      forks: levelData.forks,
      powerUps: levelData.powerUps,
    });
  },

  updateScore: (points) =>
    set((state) => ({
      score: state.score + points,
    })),

  increaseCombo: () =>
    set((state) => ({
      combo: state.combo + 1,
    })),

  resetCombo: () =>
    set({
      combo: 1,
    }),

  removeLife: () =>
    set((state) => ({
      lives: Math.max(0, state.lives - 1),
      combo: 1,
    })),

  levelUp: (newLevel) => {
    const levelData = generateLevel(newLevel);
    set((state) => ({
      level: newLevel,
      sausages: levelData.sausages,
      forks: levelData.forks,
      powerUps: levelData.powerUps,
      combo: 1,
      lives: Math.min(state.lives + 1, 5),
    }));
  },
}));