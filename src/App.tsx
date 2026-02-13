import { useEffect, useState, useCallback } from 'react';
import { useGame } from './hooks/useGame';
import { useSound } from './hooks/useSound';
import { useHighScore } from './hooks/useHighScore';
import GameCanvas from './components/GameCanvas';
import GameUI from './components/GameUI';
import TitleScreen from './components/TitleScreen';
import PauseScreen from './components/PauseScreen';
import GameOverScreen from './components/GameOverScreen';
import HighScoreModal from './components/HighScoreModal';
import './App.css';

function App() {
  const game = useGame();
  const sound = useSound();
  const highScore = useHighScore();
  const [showHighScores, setShowHighScores] = useState(false);
  const [lastGameStats, setLastGameStats] = useState<{ score: number; wave: number; streak: number; rank: number; isTop3: boolean } | null>(null);

  // Handle game over - save score and play sound
  useEffect(() => {
    if (game.gameState === 'gameover' && game.player.score > 0) {
      sound.playGameOverSound();
      const result = highScore.addScore(game.player.score, game.wave.number, game.player.streak);
      setLastGameStats({
        score: game.player.score,
        wave: game.wave.number,
        streak: game.player.streak,
        rank: result.rank,
        isTop3: result.isTop3
      });
    }
  }, [game.gameState, game.player.score, game.player.streak, game.wave.number, highScore, sound]);

  // Play wave start sound
  useEffect(() => {
    if (game.gameState === 'playing' && game.wave.enemiesSpawned === 0) {
      sound.playWaveStartSound();
    }
  }, [game.gameState, game.wave.number, game.wave.enemiesSpawned, sound]);

  // Keyboard input handler
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (game.gameState === 'playing') {
      if (e.key === 'Backspace') {
        game.handleInput(e.key);
        return;
      }
      if (e.key === 'Escape') {
        game.pauseGame();
        return;
      }
      if (/^[a-zA-ZäöüÄÖÜß]$/.test(e.key)) {
        game.handleInput(e.key);
        sound.playTypeSound();
      }
    } else if (game.gameState === 'paused' && e.key === 'Escape') {
      game.resumeGame();
    }
  }, [game, sound]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Handle enemy destruction sound
  const handleEnemyDestroy = useCallback((enemyType: string, streak: number) => {
    sound.playDestroySound(enemyType);
    sound.playStreakSound(streak);
  }, [sound]);

  // Handle player damage sound
  const handlePlayerDamage = useCallback(() => {
    sound.playDamageSound();
  }, [sound]);

  // Start game
  const startGame = () => {
    highScore.setIsNewRecord(false);
    setLastGameStats(null);
    game.startGame();
  };

  // Render different screens based on game state
  if (game.gameState === 'menu') {
    return (
      <>
        <TitleScreen 
          onStart={startGame} 
          onShowHighScores={() => setShowHighScores(true)}
          highScore={highScore.getPersonalBest()?.score || 0}
          stats={highScore.getStats()}
        />
        {showHighScores && (
          <HighScoreModal
            scores={highScore.getTopScores()}
            playerName={highScore.playerName}
            onClose={() => setShowHighScores(false)}
            onNameChange={highScore.savePlayerName}
          />
        )}
      </>
    );
  }

  if (game.gameState === 'gameover') {
    return (
      <>
        <GameOverScreen
          player={game.player}
          wave={game.wave}
          highScore={highScore.getPersonalBest()?.score || 0}
          isNewRecord={lastGameStats?.isTop3 || false}
          rank={lastGameStats?.rank || 0}
          onRestart={startGame}
          onQuit={game.goToMenu}
          onShowHighScores={() => setShowHighScores(true)}
        />
        {showHighScores && (
          <HighScoreModal
            scores={highScore.getTopScores()}
            playerName={highScore.playerName}
            onClose={() => setShowHighScores(false)}
            onNameChange={highScore.savePlayerName}
            highlightScore={lastGameStats?.score}
          />
        )}
      </>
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
          onEnemyDestroy={handleEnemyDestroy}
          onPlayerDamage={handlePlayerDamage}
          playerStreak={game.player.streak}
        />
        
        <GameUI
          player={game.player}
          wave={game.wave}
          currentInput={game.currentInput}
          onPause={game.pauseGame}
          soundEnabled={sound.isEnabled()}
          onToggleSound={sound.toggleSound}
        />

        {game.gameState === 'paused' && (
          <PauseScreen
            onResume={game.resumeGame}
            onRestart={startGame}
            onQuit={game.goToMenu}
            soundEnabled={sound.isEnabled()}
            onToggleSound={sound.toggleSound}
          />
        )}
      </div>
    </div>
  );
}

export default App;
