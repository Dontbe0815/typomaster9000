import { Heart, Zap, Target, TrendingUp, Pause, Volume2, VolumeX } from 'lucide-react';
import type { Player, Wave } from '../types/game';

interface GameUIProps {
  player: Player;
  wave: Wave;
  currentInput: string;
  onPause: () => void;
  soundEnabled: boolean;
  onToggleSound: () => boolean;
}

const GameUI: React.FC<GameUIProps> = ({ 
  player, 
  wave, 
  currentInput, 
  onPause,
  soundEnabled,
  onToggleSound
}) => {
  const healthPercent = (player.health / player.maxHealth) * 100;
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Bar - Stats */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
        {/* Health */}
        <div className="flex items-center gap-3 bg-black/70 backdrop-blur-md rounded-xl px-4 py-3 border border-cyan-500/40 shadow-lg shadow-cyan-500/10">
          <Heart className={`w-7 h-7 ${healthPercent > 50 ? 'text-green-400' : healthPercent > 25 ? 'text-yellow-400' : 'text-red-500'} animate-pulse`} />
          <div className="w-36 h-5 bg-gray-800 rounded-full overflow-hidden border border-gray-600">
            <div 
              className={`h-full transition-all duration-300 ${healthPercent > 50 ? 'bg-gradient-to-r from-green-500 to-green-400' : healthPercent > 25 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`}
              style={{ width: `${healthPercent}%` }}
            />
          </div>
          <span className="text-white font-mono font-bold text-lg">{Math.ceil(player.health)}</span>
        </div>

        {/* Wave Info */}
        <div className="flex items-center gap-4 bg-black/70 backdrop-blur-md rounded-xl px-5 py-3 border border-purple-500/40 shadow-lg shadow-purple-500/10">
          <Target className="w-7 h-7 text-purple-400" />
          <div className="text-center">
            <div className="text-purple-300 text-xs uppercase tracking-wider font-bold">Welle</div>
            <div className="text-white font-mono font-bold text-2xl">{wave.number}</div>
          </div>
          {wave.isBossWave && (
            <span className="text-red-500 font-black text-lg animate-pulse ml-2">BOSS!</span>
          )}
        </div>

        {/* Score */}
        <div className="flex items-center gap-4 bg-black/70 backdrop-blur-md rounded-xl px-5 py-3 border border-yellow-500/40 shadow-lg shadow-yellow-500/10">
          <TrendingUp className="w-7 h-7 text-yellow-400" />
          <div className="text-center">
            <div className="text-yellow-300 text-xs uppercase tracking-wider font-bold">Punkte</div>
            <div className="text-white font-mono font-bold text-2xl">{player.score.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Streak & Multiplier */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
        {/* Streak */}
        <div className="flex items-center gap-4 bg-black/70 backdrop-blur-md rounded-xl px-5 py-3 border border-orange-500/40 shadow-lg shadow-orange-500/10">
          <Zap className={`w-7 h-7 ${player.streak > 5 ? 'text-yellow-400 animate-pulse' : 'text-orange-400'}`} />
          <div>
            <div className="text-orange-300 text-xs uppercase tracking-wider font-bold">Serie</div>
            <div className="text-white font-mono font-bold text-2xl">{player.streak}</div>
          </div>
        </div>

        {/* Current Input Display */}
        <div className="flex items-center gap-4 bg-black/80 backdrop-blur-md rounded-xl px-8 py-4 border-2 border-cyan-500/60 shadow-lg shadow-cyan-500/20">
          <span className="text-cyan-400 font-mono text-lg uppercase tracking-wider font-bold">Eingabe:</span>
          <span className="text-white font-mono font-bold text-3xl tracking-widest min-w-[180px] text-center">
            {currentInput || <span className="text-gray-500 animate-pulse">...</span>}
          </span>
          {currentInput.length > 0 && (
            <span className="text-green-400 text-2xl">▌</span>
          )}
        </div>

        {/* Multiplier */}
        <div className="flex items-center gap-4 bg-black/70 backdrop-blur-md rounded-xl px-5 py-3 border border-pink-500/40 shadow-lg shadow-pink-500/10">
          <div>
            <div className="text-pink-300 text-xs uppercase tracking-wider font-bold">Multiplikator</div>
            <div className={`font-mono font-bold text-2xl ${player.multiplier > 1.5 ? 'text-yellow-400' : 'text-white'}`}>
              x{player.multiplier.toFixed(1)}
            </div>
          </div>
        </div>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-4 right-4 flex gap-2">
        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          className="pointer-events-auto bg-black/70 hover:bg-black/90 backdrop-blur-md rounded-xl p-3 border border-gray-500/40 transition-all hover:scale-110 shadow-lg"
          title={soundEnabled ? 'Ton aus' : 'Ton an'}
        >
          {soundEnabled ? (
            <Volume2 className="w-6 h-6 text-green-400" />
          ) : (
            <VolumeX className="w-6 h-6 text-gray-400" />
          )}
        </button>

        {/* Pause Button */}
        <button
          onClick={onPause}
          className="pointer-events-auto bg-black/70 hover:bg-black/90 backdrop-blur-md rounded-xl p-3 border border-gray-500/40 transition-all hover:scale-110 shadow-lg"
          title="Pausieren"
        >
          <Pause className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Wave Progress */}
      <div className="absolute top-24 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-1 border border-purple-500/30">
        <span className="text-purple-300 text-sm font-mono">
          {wave.enemiesKilled} / {wave.totalEnemies} Gegner besiegt
        </span>
      </div>
    </div>
  );
};

export default GameUI;
