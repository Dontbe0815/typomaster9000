import { RotateCcw, Home, Trophy, Target, Zap, TrendingUp, Medal, BarChart3 } from 'lucide-react';
import type { Player, Wave } from '../types/game';

interface GameOverScreenProps {
  player: Player;
  wave: Wave;
  highScore: number;
  isNewRecord: boolean;
  rank: number;
  onRestart: () => void;
  onQuit: () => void;
  onShowHighScores: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({
  player,
  wave,
  highScore,
  isNewRecord,
  rank,
  onRestart,
  onQuit,
  onShowHighScores
}) => {
  const beatRecord = player.score > highScore;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900/90 via-slate-900 to-purple-900/90 flex items-center justify-center p-8">
      <div className="max-w-xl w-full">
        {/* Game Over Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mb-4 drop-shadow-lg">
            GAME OVER
          </h1>
          
          {isNewRecord && (
            <div className="inline-flex items-center gap-2 bg-yellow-500/30 border-2 border-yellow-500/70 rounded-full px-6 py-2 animate-bounce">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <span className="text-yellow-400 font-black text-lg">NEUER REKORD! Platz {rank}!</span>
            </div>
          )}
          
          {beatRecord && !isNewRecord && (
            <div className="inline-flex items-center gap-2 bg-green-500/30 border-2 border-green-500/70 rounded-full px-6 py-2">
              <Medal className="w-6 h-6 text-green-400" />
              <span className="text-green-400 font-bold text-lg">Persönlicher Rekord!</span>
            </div>
          )}
        </div>

        {/* Stats Card */}
        <div className="bg-black/70 backdrop-blur-xl rounded-2xl p-6 border border-gray-700 mb-6 shadow-2xl">
          <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-5 text-center font-bold">Deine Statistiken</h2>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Score */}
            <div className={`rounded-xl p-4 border-2 ${beatRecord ? 'bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 border-yellow-500/70' : 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border-yellow-500/40'}`}>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-300 text-sm font-bold">Punkte</span>
              </div>
              <div className="text-white font-mono font-bold text-3xl">{player.score.toLocaleString()}</div>
              {beatRecord && (
                <div className="text-yellow-400 text-xs mt-1">+{(player.score - highScore).toLocaleString()}</div>
              )}
            </div>

            {/* Wave */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl p-4 border-2 border-purple-500/40">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-5 h-5 text-purple-400" />
                <span className="text-purple-300 text-sm font-bold">Welle</span>
              </div>
              <div className="text-white font-mono font-bold text-3xl">{wave.number}</div>
            </div>

            {/* Streak */}
            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-xl p-4 border-2 border-orange-500/40">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-5 h-5 text-orange-400" />
                <span className="text-orange-300 text-sm font-bold">Max. Serie</span>
              </div>
              <div className="text-white font-mono font-bold text-3xl">{player.streak}</div>
            </div>

            {/* High Score */}
            <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 rounded-xl p-4 border-2 border-cyan-500/40">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-300 text-sm font-bold">Rekord</span>
              </div>
              <div className="text-white font-mono font-bold text-3xl">{Math.max(player.score, highScore).toLocaleString()}</div>
            </div>
          </div>

          {/* Rank info */}
          {rank > 0 && (
            <div className="mt-4 text-center">
              <span className="text-gray-400">Platz </span>
              <span className="text-2xl font-black text-cyan-400">#{rank}</span>
              <span className="text-gray-400"> in der Bestenliste</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-xl shadow-cyan-500/20"
          >
            <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform" />
            <span>NOCHMAL SPIELEN</span>
          </button>

          <button
            onClick={onShowHighScores}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-xl"
          >
            <BarChart3 className="w-6 h-6" />
            <span>BESTENLISTE ANSEHEN</span>
          </button>

          <button
            onClick={onQuit}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-500 hover:to-gray-400 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105"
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
