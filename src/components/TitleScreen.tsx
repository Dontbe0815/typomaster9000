import { Keyboard, Play, Trophy, BarChart3 } from 'lucide-react';

interface TitleScreenProps {
  onStart: () => void;
  onShowHighScores: () => void;
  highScore: number;
  stats: {
    totalGames: number;
    averageScore: number;
    highestWave: number;
    bestStreak: number;
  };
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onShowHighScores, highScore, stats }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      <div className="max-w-3xl w-full text-center">
        {/* Logo Animation */}
        <div className="mb-10 relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
          <h1 className="relative text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-gradient tracking-tighter drop-shadow-2xl">
            TYPO MASTER
          </h1>
          <div className="relative flex items-center justify-center gap-2 mt-2">
            <span className="text-5xl md:text-6xl font-black text-yellow-400 animate-pulse drop-shadow-lg">9000</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-2xl text-gray-300 mb-8 font-mono">
          Das ultimative deutsche Tipp-Survival-Spiel
        </p>

        {/* Stats Bar */}
        {stats.totalGames > 0 && (
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="bg-black/50 backdrop-blur-sm rounded-xl px-5 py-3 border border-yellow-500/30">
              <div className="text-yellow-300 text-xs uppercase tracking-wider">Dein Rekord</div>
              <div className="text-white font-mono font-bold text-2xl">{highScore.toLocaleString()}</div>
            </div>
            <div className="bg-black/50 backdrop-blur-sm rounded-xl px-5 py-3 border border-purple-500/30">
              <div className="text-purple-300 text-xs uppercase tracking-wider">Spiele</div>
              <div className="text-white font-mono font-bold text-2xl">{stats.totalGames}</div>
            </div>
            <div className="bg-black/50 backdrop-blur-sm rounded-xl px-5 py-3 border border-cyan-500/30">
              <div className="text-cyan-300 text-xs uppercase tracking-wider">Max. Welle</div>
              <div className="text-white font-mono font-bold text-2xl">{stats.highestWave}</div>
            </div>
          </div>
        )}

        {/* Main Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button
            onClick={onStart}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
            <div className="relative flex items-center justify-center gap-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold text-2xl py-5 px-10 rounded-xl transition-all transform group-hover:scale-105 shadow-2xl">
              <Play className="w-8 h-8" />
              <span>SPIEL STARTEN</span>
            </div>
          </button>

          <button
            onClick={onShowHighScores}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative flex items-center justify-center gap-4 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold text-xl py-5 px-8 rounded-xl transition-all transform group-hover:scale-105 shadow-xl">
              <Trophy className="w-6 h-6" />
              <span>BESTENLISTE</span>
            </div>
          </button>
        </div>

        {/* Instructions */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-5 border border-cyan-500/30 hover:border-cyan-500/60 transition-colors">
            <Keyboard className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
            <h3 className="text-cyan-300 font-bold text-lg mb-2">Tippen</h3>
            <p className="text-gray-400 text-sm">Tippe die Wörter auf den Gegnern, um sie zu zerstören</p>
          </div>
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-5 border border-purple-500/30 hover:border-purple-500/60 transition-colors">
            <div className="w-10 h-10 rounded-full bg-purple-500 mx-auto mb-3 flex items-center justify-center">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <h3 className="text-purple-300 font-bold text-lg mb-2">Serie</h3>
            <p className="text-gray-400 text-sm">Je schneller du tippst, desto höher dein Multiplikator</p>
          </div>
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-5 border border-pink-500/30 hover:border-pink-500/60 transition-colors">
            <div className="w-10 h-10 rounded-full bg-pink-500 mx-auto mb-3 flex items-center justify-center">
              <span className="text-white font-bold text-xl">🛡️</span>
            </div>
            <h3 className="text-pink-300 font-bold text-lg mb-2">Überleben</h3>
            <p className="text-gray-400 text-sm">Lass keine Gegner die Mitte erreichen!</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-gray-500 text-sm flex items-center justify-center gap-6">
          <span>Drücke <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300 mx-1">ESC</kbd> zum Pausieren</span>
          <span className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Mit Soundeffekten!
          </span>
        </div>
      </div>
    </div>
  );
};

export default TitleScreen;
