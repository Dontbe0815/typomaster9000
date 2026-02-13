import { Keyboard, Play, Trophy } from 'lucide-react';

interface TitleScreenProps {
  onStart: () => void;
  highScore: number;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, highScore }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        {/* Logo Animation */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
          <h1 className="relative text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-gradient tracking-tighter">
            TYPO MASTER
          </h1>
          <div className="relative flex items-center justify-center gap-2 mt-2">
            <span className="text-4xl md:text-5xl font-black text-yellow-400 animate-pulse">9000</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xl text-gray-300 mb-8 font-mono">
          Das ultimative deutsche Tipp-Survival-Spiel
        </p>

        {/* High Score */}
        {highScore > 0 && (
          <div className="flex items-center justify-center gap-3 mb-8 bg-black/40 rounded-lg px-6 py-3 border border-yellow-500/30 inline-flex">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-yellow-300">Rekord:</span>
            <span className="text-white font-mono font-bold text-xl">{highScore.toLocaleString()}</span>
          </div>
        )}

        {/* Start Button */}
        <button
          onClick={onStart}
          className="group relative w-full max-w-md mx-auto mb-6"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
          <div className="relative flex items-center justify-center gap-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold text-2xl py-5 px-8 rounded-lg transition-all transform group-hover:scale-105">
            <Play className="w-8 h-8" />
            <span>SPIEL STARTEN</span>
          </div>
        </button>

        {/* Instructions */}
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/20">
            <Keyboard className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
            <h3 className="text-cyan-300 font-bold mb-1">Tippen</h3>
            <p className="text-gray-400 text-sm">Tippe die Wörter auf den Gegnern, um sie zu zerstören</p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-purple-500/20">
            <div className="w-8 h-8 rounded-full bg-purple-500 mx-auto mb-2 flex items-center justify-center">
              <span className="text-white font-bold">⚡</span>
            </div>
            <h3 className="text-purple-300 font-bold mb-1">Serie</h3>
            <p className="text-gray-400 text-sm">Je schneller du tippst, desto höher dein Multiplikator</p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-pink-500/20">
            <div className="w-8 h-8 rounded-full bg-pink-500 mx-auto mb-2 flex items-center justify-center">
              <span className="text-white font-bold">🛡️</span>
            </div>
            <h3 className="text-pink-300 font-bold mb-1">Überleben</h3>
            <p className="text-gray-400 text-sm">Lass keine Gegner die Mitte erreichen!</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-gray-500 text-sm">
          <p>Drücke <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300">ESC</kbd> zum Pausieren</p>
        </div>
      </div>
    </div>
  );
};

export default TitleScreen;
