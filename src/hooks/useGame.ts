import { useState, useCallback, useRef, useEffect } from 'react';
import type { GameState, Enemy, Player, Wave, Particle, FloatingText } from '../types/game';
import { germanWords, enemyConfigs } from '../data/germanWords';

const GAME_WIDTH = 1200;
const GAME_HEIGHT = 800;
const CENTER_X = GAME_WIDTH / 2;
const CENTER_Y = GAME_HEIGHT / 2;

export function useGame() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [player, setPlayer] = useState<Player>({
    health: 100,
    maxHealth: 100,
    score: 0,
    streak: 0,
    multiplier: 1
  });
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [wave, setWave] = useState<Wave>({
    number: 1,
    enemiesSpawned: 0,
    enemiesKilled: 0,
    totalEnemies: 10,
    spawnRate: 2000,
    isBossWave: false
  });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [targetEnemy, setTargetEnemy] = useState<Enemy | null>(null);
  
  const gameLoopRef = useRef<number | null>(null);
  const spawnTimerRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const getRandomWord = (difficulty: 'easy' | 'medium' | 'hard') => {
    const words = germanWords[difficulty];
    return words[Math.floor(Math.random() * words.length)];
  };

  const spawnEnemy = useCallback(() => {
    if (gameState !== 'playing') return;

    const edge = Math.floor(Math.random() * 4);
    let x, y;
    const padding = 100;
    
    switch (edge) {
      case 0: x = Math.random() * GAME_WIDTH; y = -padding; break;
      case 1: x = GAME_WIDTH + padding; y = Math.random() * GAME_HEIGHT; break;
      case 2: x = Math.random() * GAME_WIDTH; y = GAME_HEIGHT + padding; break;
      default: x = -padding; y = Math.random() * GAME_HEIGHT; break;
    }

    let config;
    if (wave.isBossWave && wave.enemiesSpawned === 0) {
      config = enemyConfigs.boss;
    } else if (wave.number >= 7) {
      const rand = Math.random();
      config = rand > 0.7 ? enemyConfigs.tank : rand > 0.4 ? enemyConfigs.scout : enemyConfigs.basic;
    } else if (wave.number >= 4) {
      config = Math.random() > 0.6 ? enemyConfigs.scout : enemyConfigs.basic;
    } else {
      config = enemyConfigs.basic;
    }

    const angle = Math.atan2(CENTER_Y - y, CENTER_X - x);
    
    const newEnemy: Enemy = {
      id: generateId(),
      word: getRandomWord(config.wordDifficulty),
      typedWord: '',
      x,
      y,
      health: config.health,
      maxHealth: config.health,
      speed: config.speed * (1 + wave.number * 0.1),
      type: config.type,
      points: config.points,
      angle
    };

    setEnemies(prev => [...prev, newEnemy]);
    setWave(prev => ({ ...prev, enemiesSpawned: prev.enemiesSpawned + 1 }));
  }, [gameState, wave.number, wave.isBossWave, wave.enemiesSpawned]);

  const createParticles = (x: number, y: number, color: string, count: number = 8) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      newParticles.push({
        id: generateId(),
        x,
        y,
        vx: Math.cos(angle) * 3,
        vy: Math.sin(angle) * 3,
        life: 30,
        maxLife: 30,
        color,
        size: Math.random() * 4 + 2
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  const createFloatingText = (x: number, y: number, text: string, color: string) => {
    setFloatingTexts(prev => [...prev, {
      id: generateId(),
      x,
      y,
      text,
      color,
      life: 40,
      maxLife: 40
    }]);
  };

  const updateGame = useCallback((deltaTime: number) => {
    // Update enemies
    setEnemies(prev => {
      const updated = prev.map(enemy => {
        const newX = enemy.x + Math.cos(enemy.angle) * enemy.speed * deltaTime;
        const newY = enemy.y + Math.sin(enemy.angle) * enemy.speed * deltaTime;
        return { ...enemy, x: newX, y: newY };
      });

      // Check collisions with center
      const reachedCenter = updated.filter(e => {
        const dist = Math.sqrt((e.x - CENTER_X) ** 2 + (e.y - CENTER_Y) ** 2);
        return dist < 50;
      });

      if (reachedCenter.length > 0) {
        const damage = reachedCenter.reduce((sum, e) => sum + (e.type === 'boss' ? 30 : e.type === 'tank' ? 15 : 10), 0);
        setPlayer(p => ({ 
          ...p, 
          health: Math.max(0, p.health - damage),
          streak: 0,
          multiplier: 1
        }));
        reachedCenter.forEach(e => createParticles(e.x, e.y, '#ff0000', 12));
      }

      return updated.filter(e => {
        const dist = Math.sqrt((e.x - CENTER_X) ** 2 + (e.y - CENTER_Y) ** 2);
        return dist >= 50;
      });
    });

    // Update particles
    setParticles(prev => prev
      .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 }))
      .filter(p => p.life > 0)
    );

    // Update floating texts
    setFloatingTexts(prev => prev
      .map(t => ({ ...t, y: t.y - 1, life: t.life - 1 }))
      .filter(t => t.life > 0)
    );

    // Check wave completion
    setWave(prev => {
      if (prev.enemiesKilled >= prev.totalEnemies && enemies.length === 0) {
        const newWaveNum = prev.number + 1;
        return {
          number: newWaveNum,
          enemiesSpawned: 0,
          enemiesKilled: 0,
          totalEnemies: 10 + newWaveNum * 3,
          spawnRate: Math.max(500, 2000 - newWaveNum * 100),
          isBossWave: newWaveNum % 5 === 0
        };
      }
      return prev;
    });

    // Check game over
    setPlayer(prev => {
      if (prev.health <= 0 && gameState === 'playing') {
        setGameState('gameover');
      }
      return prev;
    });
  }, [enemies.length, gameState]);

  const gameLoop = useCallback((timestamp: number) => {
    if (lastTimeRef.current === 0) lastTimeRef.current = timestamp;
    const deltaTime = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;

    if (gameState === 'playing') {
      updateGame(deltaTime * 0.06);
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, updateGame]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameLoop]);

  useEffect(() => {
    if (gameState === 'playing') {
      spawnTimerRef.current = window.setInterval(() => {
        if (wave.enemiesSpawned < wave.totalEnemies) {
          spawnEnemy();
        }
      }, wave.spawnRate);
    }
    return () => {
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    };
  }, [gameState, wave.spawnRate, wave.enemiesSpawned, wave.totalEnemies, spawnEnemy]);

  const handleInput = (key: string) => {
    if (gameState !== 'playing') return;

    if (key === 'Backspace') {
      setCurrentInput(prev => prev.slice(0, -1));
      return;
    }

    if (key === 'Escape') {
      setGameState('paused');
      return;
    }

    if (!/^[a-zA-ZäöüÄÖÜß]$/.test(key)) return;

    const newInput = currentInput + key.toLowerCase();
    setCurrentInput(newInput);

    // Find matching enemy
    let matchedEnemy = enemies.find(e => e.word.toLowerCase().startsWith(newInput));
    
    if (!matchedEnemy) {
      // No match - reset
      setCurrentInput('');
      setPlayer(prev => ({ ...prev, streak: 0, multiplier: 1 }));
      setTargetEnemy(null);
      return;
    }

    setTargetEnemy(matchedEnemy);

    // Check if word is complete
    if (matchedEnemy.word.toLowerCase() === newInput) {
      // Word completed!
      const points = Math.floor(matchedEnemy.points * player.multiplier);
      setPlayer(prev => ({
        ...prev,
        score: prev.score + points,
        streak: prev.streak + 1,
        multiplier: Math.min(5, 1 + prev.streak * 0.1)
      }));

      createParticles(matchedEnemy.x, matchedEnemy.y, enemyConfigs[matchedEnemy.type].color);
      createFloatingText(matchedEnemy.x, matchedEnemy.y, `+${points}`, '#ffff00');

      setEnemies(prev => prev.filter(e => e.id !== matchedEnemy.id));
      setWave(prev => ({ ...prev, enemiesKilled: prev.enemiesKilled + 1 }));
      setCurrentInput('');
      setTargetEnemy(null);
    }
  };

  const startGame = () => {
    setGameState('playing');
    setPlayer({ health: 100, maxHealth: 100, score: 0, streak: 0, multiplier: 1 });
    setEnemies([]);
    setWave({
      number: 1,
      enemiesSpawned: 0,
      enemiesKilled: 0,
      totalEnemies: 10,
      spawnRate: 2000,
      isBossWave: false
    });
    setCurrentInput('');
    setTargetEnemy(null);
    setParticles([]);
    setFloatingTexts([]);
    lastTimeRef.current = 0;
  };

  const pauseGame = () => setGameState('paused');
  const resumeGame = () => setGameState('playing');
  const restartGame = () => startGame();
  const goToMenu = () => setGameState('menu');

  return {
    gameState,
    player,
    enemies,
    wave,
    particles,
    floatingTexts,
    currentInput,
    targetEnemy,
    gameWidth: GAME_WIDTH,
    gameHeight: GAME_HEIGHT,
    centerX: CENTER_X,
    centerY: CENTER_Y,
    handleInput,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMenu
  };
}
