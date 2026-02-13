import { Play, RotateCcw, Home } from 'lucide-react';

interface PauseScreenProps {
  onResume: () => void;
  onRestart: () => void;
  onQuit: () => void;
}

const PauseScreen: React.FC<PauseScreenProps> = ({ onResume, onRestart, onQuit }) => {
  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-cyan-500/30 max-w-md w-full mx-4">
        <h2 className="text-4xl font-black text-white text-center mb-8">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            PAUSE
          </span>
        </h2>

        <div className="space-y-4">
          <button
            onClick={onResume}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold text-xl py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <Play className="w-6 h-6" />
            <span>WEITER</span>
          </button>

          <button
            onClick={onRestart}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-white font-bold text-xl py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <RotateCcw className="w-6 h-6" />
            <span>NEUSTART</span>
          </button>

          <button
            onClick={onQuit}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-500 hover:to-gray-400 text-white font-bold text-xl py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <Home className="w-6 h-6" />
            <span>MENÜ</span>
          </button>
        </div>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Drücke <kbd className="bg-gray-700 px-2 py-1 rounded text-gray-300">ESC</kbd> zum Fortfahren
        </p>
      </div>
    </div>
  );
};

export default PauseScreen;
