import { Play, RotateCcw, Home, Volume2, VolumeX } from 'lucide-react';

interface PauseScreenProps {
  onResume: () => void;
  onRestart: () => void;
  onQuit: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => boolean;
}

const PauseScreen: React.FC<PauseScreenProps> = ({ 
  onResume, 
  onRestart, 
  onQuit,
  soundEnabled = true,
  onToggleSound
}) => {
  return (
    <div className="absolute inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border-2 border-cyan-500/40 max-w-md w-full mx-4 shadow-2xl shadow-cyan-500/20">
        <h2 className="text-5xl font-black text-white text-center mb-8">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            PAUSE
          </span>
        </h2>

        <div className="space-y-4">
          <button
            onClick={onResume}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            <Play className="w-6 h-6" />
            <span>WEITER</span>
          </button>

          <button
            onClick={onRestart}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform" />
            <span>NEUSTART</span>
          </button>

          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-6 h-6" />
                  <span>TON AUS</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-6 h-6" />
                  <span>TON AN</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={onQuit}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-500 hover:to-gray-400 text-white font-bold text-xl py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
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
