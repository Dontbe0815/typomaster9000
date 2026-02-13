import type { Player, Wave } from '../types/game';
import { Heart, Zap, Target, TrendingUp, Pause } from 'lucide-react';

interface GameUIProps {
  player: Player;
  wave: Wave;
  currentInput: string;
  onPause: () => void;
}

const GameUI: React.FC<GameUIProps> = ({ player, wave, currentInput, onPause }) => {
  const healthPercent = (player.health / player.maxHealth) * 100;
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Bar - Stats */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
        {/* Health */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-cyan-500/30">
          <Heart className={`w-6 h-6 ${healthPercent > 50 ? 'text-green-400' : healthPercent > 25 ? 'text-yellow-400' : 'text-red-500'} animate-pulse`} />
          <div className="w-32 h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-600">
            <div 
              className={`h-full transition-all duration-300 ${healthPercent > 50 ? 'bg-gradient-to-r from-green-500 to-green-400' : healthPercent > 25 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`}
              style={{ width: `${healthPercent}%` }}
            />
          </div>
          <span className="text-white font-mono font-bold">{Math.ceil(player.health)}/100</span>
        </div>

        {/* Wave Info */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-purple-500/30">
          <Target className="w-6 h-6 text-purple-400" />
          <div className="text-center">
            <div className="text-purple-300 text-xs uppercase tracking-wider">Welle</div>
            <div className="text-white font-mono font-bold text-xl">{wave.number}</div>
          </div>
          {wave.isBossWave && (
            <span className="text-red-500 font-bold animate-pulse">BOSS!</span>
          )}
        </div>

        {/* Score */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-yellow-500/30">
          <TrendingUp className="w-6 h-6 text-yellow-400" />
          <div className="text-center">
            <div className="text-yellow-300 text-xs uppercase tracking-wider">Punkte</div>
            <div className="text-white font-mono font-bold text-xl">{player.score.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Streak & Multiplier */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
        {/* Streak */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-orange-500/30">
          <Zap className="w-6 h-6 text-orange-400" />
          <div>
            <div className="text-orange-300 text-xs uppercase tracking-wider">Serie</div>
            <div className="text-white font-mono font-bold text-xl">{player.streak}</div>
          </div>
        </div>

        {/* Current Input Display */}
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-sm rounded-lg px-6 py-3 border-2 border-cyan-500/50">
          <span className="text-cyan-400 font-mono text-lg uppercase tracking-wider">Eingabe:</span>
          <span className="text-white font-mono font-bold text-2xl tracking-widest min-w-[150px] text-center">
            {currentInput || <span className="text-gray-500">...</span>}
          </span>
        </div>

        {/* Multiplier */}
        <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-pink-500/30">
          <div>
            <div className="text-pink-300 text-xs uppercase tracking-wider">Multiplikator</div>
            <div className="text-white font-mono font-bold text-xl">x{player.multiplier.toFixed(1)}</div>
          </div>
        </div>
      </div>

      {/* Pause Button */}
      <button
        onClick={onPause}
        className="absolute top-4 right-4 pointer-events-auto bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-lg p-2 border border-gray-500/30 transition-all hover:scale-110"
      >
        <Pause className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default GameUI;
