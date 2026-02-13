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
  playerMaxHealth
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid background
    ctx.strokeStyle = '#1a1a2e';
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
    
    // Outer glow
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
    gradient.addColorStop(0, playerColor);
    gradient.addColorStop(0.5, playerColor + '40');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 60, 0, Math.PI * 2);
    ctx.fill();

    // Inner orb
    ctx.fillStyle = playerColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
    ctx.fill();

    // Core
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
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

      // Enemy body
      ctx.fillStyle = config.color;
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, config.size * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Health indicator for multi-health enemies
      if (enemy.maxHealth > 1) {
        const healthWidth = 40;
        const healthHeight = 6;
        ctx.fillStyle = '#333';
        ctx.fillRect(enemy.x - healthWidth / 2, enemy.y - config.size - 15, healthWidth, healthHeight);
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(
          enemy.x - healthWidth / 2,
          enemy.y - config.size - 15,
          healthWidth * (enemy.health / enemy.maxHealth),
          healthHeight
        );
      }

      // Word text
      ctx.font = `bold ${isTarget ? 24 : 20}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      if (isTarget) {
        // Highlight typed portion
        const typed = currentInput;
        const remaining = enemy.word.slice(typed.length);
        
        const typedWidth = ctx.measureText(typed).width;
        const totalWidth = ctx.measureText(enemy.word).width;
        
        // Background highlight
        ctx.fillStyle = '#00ff8840';
        ctx.fillRect(
          enemy.x - totalWidth / 2 - 5,
          enemy.y + config.size + 5,
          typedWidth + 10,
          28
        );
        
        // Typed portion
        ctx.fillStyle = '#00ff88';
        ctx.fillText(typed, enemy.x - totalWidth / 2 + typedWidth / 2, enemy.y + config.size + 18);
        
        // Remaining portion
        ctx.fillStyle = '#ffffff';
        ctx.fillText(remaining, enemy.x - totalWidth / 2 + typedWidth + ctx.measureText(remaining).width / 2, enemy.y + config.size + 18);
      } else {
        // Normal word display
        ctx.fillStyle = isTarget ? '#00ff88' : '#ffffff';
        ctx.shadowColor = config.color;
        ctx.shadowBlur = 10;
        ctx.fillText(enemy.word, enemy.x, enemy.y + config.size + 18);
        ctx.shadowBlur = 0;
      }
    });

    // Draw floating texts
    floatingTexts.forEach(ft => {
      const alpha = ft.life / ft.maxLife;
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = ft.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.fillText(ft.text, ft.x, ft.y);
    });

    // Draw target line if targeting
    if (targetEnemy) {
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(targetEnemy.x, targetEnemy.y);
      ctx.stroke();
      ctx.setLineDash([]);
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
