import { RotateCcw, Home, Trophy, Target, Zap, TrendingUp } from 'lucide-react';
import type { Player, Wave } from '../types/game';

interface GameOverScreenProps {
  player: Player;
  wave: Wave;
  highScore: number;
  isNewRecord: boolean;
  onRestart: () => void;
  onQuit: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({
  player,
  wave,
  highScore,
  isNewRecord,
  onRestart,
  onQuit
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900/90 via-slate-900 to-purple-900/90 flex items-center justify-center p-8">
      <div className="max-w-lg w-full">
        {/* Game Over Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mb-2">
            GAME OVER
          </h1>
          {isNewRecord && (
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full px-4 py-1">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-bold">NEUER REKORD!</span>
            </div>
          )}
        </div>

        {/* Stats Card */}
        <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
          <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-4 text-center">Deine Statistiken</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 rounded-lg p-4 border border-yellow-500/30">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-300 text-sm">Punkte</span>
              </div>
              <div className="text-white font-mono font-bold text-2xl">{player.score.toLocaleString()}</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-lg p-4 border border-purple-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-5 h-5 text-purple-400" />
                <span className="text-purple-300 text-sm">Welle</span>
              </div>
              <div className="text-white font-mono font-bold text-2xl">{wave.number}</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-lg p-4 border border-orange-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-5 h-5 text-orange-400" />
                <span className="text-orange-300 text-sm">Max. Serie</span>
              </div>
              <div className="text-white font-mono font-bold text-2xl">{player.streak}</div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 rounded-lg p-4 border border-cyan-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-300 text-sm">Rekord</span>
              </div>
              <div className="text-white font-mono font-bold text-2xl">{highScore.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={onRestart}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold text-xl py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <RotateCcw className="w-6 h-6" />
            <span>NOCHMAL SPIELEN</span>
          </button>

          <button
            onClick={onQuit}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-500 hover:to-gray-400 text-white font-bold text-xl py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <Home className="w-6 h-6" />
            <span>ZUM MENÜ</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;
