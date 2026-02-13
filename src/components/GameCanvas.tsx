import { useEffect, useRef } from 'react';
import type { Enemy, Particle, FloatingText } from '../types/game';
import { enemyConfigs } from '../data/germanWords';

interface GameCanvasProps {
  enemies: Enemy[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  targetEnemy: Enemy | null;
  currentInput: string;
  centerX: number;
  centerY: number;
  playerHealth: number;
  playerMaxHealth: number;
  onEnemyDestroy?: (enemyType: string, streak: number) => void;
  onPlayerDamage?: () => void;
  playerStreak?: number;
}

const GameCanvas: React.FC<GameCanvasProps> = ({
  enemies,
  particles,
  floatingTexts,
  targetEnemy,
  currentInput,
  centerX,
  centerY,
  playerHealth,
  playerMaxHealth,
  onEnemyDestroy,
  onPlayerDamage,
  playerStreak = 0
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prevEnemiesRef = useRef<Enemy[]>([]);
  const prevHealthRef = useRef(playerHealth);

  // Track enemy destruction for sound effects
  useEffect(() => {
    const prevEnemies = prevEnemiesRef.current;
    const currentIds = new Set(enemies.map(e => e.id));
    
    // Find destroyed enemies
    prevEnemies.forEach(prevEnemy => {
      if (!currentIds.has(prevEnemy.id)) {
        // Enemy was destroyed
        onEnemyDestroy?.(prevEnemy.type, playerStreak);
      }
    });
    
    prevEnemiesRef.current = enemies;
  }, [enemies, onEnemyDestroy, playerStreak]);

  // Track player damage for sound effects
  useEffect(() => {
    if (playerHealth < prevHealthRef.current) {
      onPlayerDamage?.();
    }
    prevHealthRef.current = playerHealth;
  }, [playerHealth, onPlayerDamage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid background with pulse effect
    const time = Date.now() / 1000;
    const gridAlpha = 0.1 + Math.sin(time * 2) * 0.05;
    ctx.strokeStyle = `rgba(26, 26, 46, ${gridAlpha + 0.1})`;
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw player (center orb)
    const healthPercent = playerHealth / playerMaxHealth;
    const playerColor = healthPercent > 0.5 ? '#00ffff' : healthPercent > 0.25 ? '#ffff00' : '#ff0000';
    
    // Pulsing outer glow
    const pulseSize = 60 + Math.sin(time * 4) * 5;
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseSize);
    gradient.addColorStop(0, playerColor);
    gradient.addColorStop(0.5, playerColor + '40');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2);
    ctx.fill();

    // Inner orb with rotation effect
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(time);
    ctx.fillStyle = playerColor + '80';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const x = Math.cos(angle) * 20;
      const y = Math.sin(angle) * 20;
      ctx.moveTo(x + 5, y);
      ctx.arc(x, y, 5, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();

    // Core orb
    ctx.fillStyle = playerColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, Math.PI * 2);
    ctx.fill();

    // Core highlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX - 4, centerY - 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw particles
    particles.forEach(p => {
      const alpha = p.life / p.maxLife;
      ctx.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw enemies
    enemies.forEach(enemy => {
      const config = enemyConfigs[enemy.type];
      const isTarget = targetEnemy?.id === enemy.id;
      
      // Enemy body glow
      const enemyGradient = ctx.createRadialGradient(
        enemy.x, enemy.y, 0, enemy.x, enemy.y, config.size
      );
      enemyGradient.addColorStop(0, config.color);
      enemyGradient.addColorStop(0.5, config.color + '60');
      enemyGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = enemyGradient;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, config.size, 0, Math.PI * 2);
      ctx.fill();

      // Enemy body with shape based on type
      ctx.fillStyle = config.color;
      ctx.beginPath();
      if (enemy.type === 'scout') {
        // Triangle for scout
        ctx.moveTo(enemy.x, enemy.y - config.size * 0.5);
        ctx.lineTo(enemy.x + config.size * 0.4, enemy.y + config.size * 0.3);
        ctx.lineTo(enemy.x - config.size * 0.4, enemy.y + config.size * 0.3);
        ctx.closePath();
      } else if (enemy.type === 'tank') {
        // Square for tank
        ctx.rect(
          enemy.x - config.size * 0.35,
          enemy.y - config.size * 0.35,
          config.size * 0.7,
          config.size * 0.7
        );
      } else if (enemy.type === 'boss') {
        // Star for boss
        for (let i = 0; i < 10; i++) {
          const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
          const radius = i % 2 === 0 ? config.size * 0.5 : config.size * 0.25;
          const x = enemy.x + Math.cos(angle) * radius;
          const y = enemy.y + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else {
        // Circle for basic
        ctx.arc(enemy.x, enemy.y, config.size * 0.4, 0, Math.PI * 2);
      }
      ctx.fill();

      // Inner detail
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, config.size * 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Health indicator for multi-health enemies
      if (enemy.maxHealth > 1) {
        const healthWidth = 50;
        const healthHeight = 8;
        ctx.fillStyle = '#333';
        ctx.fillRect(enemy.x - healthWidth / 2, enemy.y - config.size - 20, healthWidth, healthHeight);
        
        const healthGradient = ctx.createLinearGradient(
          enemy.x - healthWidth / 2, 0, enemy.x + healthWidth / 2, 0
        );
        healthGradient.addColorStop(0, '#ff4444');
        healthGradient.addColorStop(0.5, '#ffff00');
        healthGradient.addColorStop(1, '#00ff00');
        ctx.fillStyle = healthGradient;
        ctx.fillRect(
          enemy.x - healthWidth / 2,
          enemy.y - config.size - 20,
          healthWidth * (enemy.health / enemy.maxHealth),
          healthHeight
        );
      }

      // Word text background
      const wordY = enemy.y + config.size + 25;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.beginPath();
      ctx.roundRect(enemy.x - 60, wordY - 15, 120, 30, 5);
      ctx.fill();

      // Word text
      ctx.font = `bold ${isTarget ? 22 : 18}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      if (isTarget) {
        // Highlight typed portion
        const typed = currentInput;
        const remaining = enemy.word.slice(typed.length);
        
        const totalWidth = ctx.measureText(enemy.word).width;
        const startX = enemy.x - totalWidth / 2;
        
        // Typed portion (green)
        ctx.fillStyle = '#00ff88';
        ctx.shadowColor = '#00ff88';
        ctx.shadowBlur = 10;
        ctx.fillText(typed, startX + ctx.measureText(typed).width / 2, wordY);
        
        // Remaining portion (white)
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 5;
        const remainingX = startX + ctx.measureText(typed).width + ctx.measureText(remaining).width / 2;
        ctx.fillText(remaining, remainingX, wordY);
        ctx.shadowBlur = 0;
      } else {
        // Normal word display
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = config.color;
        ctx.shadowBlur = 8;
        ctx.fillText(enemy.word, enemy.x, wordY);
        ctx.shadowBlur = 0;
      }
    });

    // Draw floating texts
    floatingTexts.forEach(ft => {
      const alpha = ft.life / ft.maxLife;
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'center';
      ctx.shadowColor = ft.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = ft.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.shadowBlur = 0;
    });

    // Draw target line if targeting
    if (targetEnemy) {
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 4]);
      ctx.lineDashOffset = -time * 20;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(targetEnemy.x, targetEnemy.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    }

  }, [enemies, particles, floatingTexts, targetEnemy, currentInput, centerX, centerY, playerHealth, playerMaxHealth]);

  return (
    <canvas
      ref={canvasRef}
      width={1200}
      height={800}
      className="w-full h-full object-contain"
    />
  );
};

export default GameCanvas;
