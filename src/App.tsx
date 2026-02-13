import { useEffect, useState, useCallback } from 'react';
import { useGame } from './hooks/useGame';
import GameCanvas from './components/GameCanvas';
import GameUI from './components/GameUI';
import TitleScreen from './components/TitleScreen';
import PauseScreen from './components/PauseScreen';
import GameOverScreen from './components/GameOverScreen';
import './App.css';

function App() {
  const game = useGame();
  const [highScore, setHighScore] = useState(0);

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('typoMaster9000_highScore');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  // Save high score when game ends
  useEffect(() => {
    if (game.gameState === 'gameover' && game.player.score > highScore) {
      setHighScore(game.player.score);
      localStorage.setItem('typoMaster9000_highScore', game.player.score.toString());
    }
  }, [game.gameState, game.player.score, highScore]);

  // Keyboard input handler
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (game.gameState === 'playing') {
      game.handleInput(e.key);
    } else if (game.gameState === 'paused' && e.key === 'Escape') {
      game.resumeGame();
    }
  }, [game]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Render different screens based on game state
  if (game.gameState === 'menu') {
    return <TitleScreen onStart={game.startGame} highScore={highScore} />;
  }

  if (game.gameState === 'gameover') {
    return (
      <GameOverScreen
        player={game.player}
        wave={game.wave}
        highScore={highScore}
        isNewRecord={game.player.score >= highScore && game.player.score > 0}
        onRestart={game.restartGame}
        onQuit={game.goToMenu}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div 
        className="relative bg-black rounded-lg overflow-hidden shadow-2xl border-2 border-cyan-500/30"
        style={{ 
          width: '100%', 
          maxWidth: 1200,
          aspectRatio: '3/2'
        }}
      >
        <GameCanvas
          enemies={game.enemies}
          particles={game.particles}
          floatingTexts={game.floatingTexts}
          targetEnemy={game.targetEnemy}
          currentInput={game.currentInput}
          centerX={game.centerX}
          centerY={game.centerY}
          playerHealth={game.player.health}
          playerMaxHealth={game.player.maxHealth}
        />
        
        <GameUI
          player={game.player}
          wave={game.wave}
          currentInput={game.currentInput}
          onPause={game.pauseGame}
        />

        {game.gameState === 'paused' && (
          <PauseScreen
            onResume={game.resumeGame}
            onRestart={game.restartGame}
            onQuit={game.goToMenu}
          />
        )}
      </div>
    </div>
  );
}

export default App;
