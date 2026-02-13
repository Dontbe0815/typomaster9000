export type GameState = 'menu' | 'playing' | 'paused' | 'gameover';

export type EnemyType = 'basic' | 'scout' | 'tank' | 'boss';

export interface Enemy {
  id: string;
  word: string;
  typedWord: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  speed: number;
  type: EnemyType;
  points: number;
  angle: number;
}

export interface Player {
  health: number;
  maxHealth: number;
  score: number;
  streak: number;
  multiplier: number;
}

export interface Wave {
  number: number;
  enemiesSpawned: number;
  enemiesKilled: number;
  totalEnemies: number;
  spawnRate: number;
  isBossWave: boolean;
}

export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}
