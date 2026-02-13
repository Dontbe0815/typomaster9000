import { useState } from 'react';
import { X, Trophy, Medal, Award, User, Calendar, TrendingUp, Zap, Target } from 'lucide-react';
import type { HighScoreEntry } from '../hooks/useHighScore';

interface HighScoreModalProps {
  scores: HighScoreEntry[];
  playerName: string;
  onClose: () => void;
  onNameChange: (name: string) => void;
  highlightScore?: number;
}

const HighScoreModal: React.FC<HighScoreModalProps> = ({
  scores,
  playerName,
  onClose,
  onNameChange,
  highlightScore
}) => {
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(playerName);

  const handleSaveName = () => {
    onNameChange(newName);
    setEditingName(false);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-300" />;
      case 3: return <Award className="w-6 h-6 text-amber-600" />;
      default: return <span className="w-6 h-6 flex items-center justify-center text-gray-400 font-bold">{rank}</span>;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 border-yellow-500/50';
      case 2: return 'bg-gradient-to-r from-gray-400/20 to-gray-500/10 border-gray-400/50';
      case 3: return 'bg-gradient-to-r from-amber-600/20 to-amber-700/10 border-amber-600/50';
      default: return 'bg-black/40 border-gray-700/50';
    }
  };

  // Calculate stats
  const totalGames = scores.length;
  const averageScore = totalGames > 0 ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / totalGames) : 0;
  const highestWave = totalGames > 0 ? Math.max(...scores.map(s => s.wave)) : 0;
  const bestStreak = totalGames > 0 ? Math.max(...scores.map(s => s.streak)) : 0;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-cyan-500/30 max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl shadow-cyan-500/20">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600/20 to-purple-600/20 p-6 border-b border-cyan-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-400" />
              <h2 className="text-3xl font-black text-white">BESTENLISTE</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-400 hover:text-white" />
            </button>
          </div>

          {/* Player Name */}
          <div className="mt-4 flex items-center gap-3">
            <User className="w-5 h-5 text-cyan-400" />
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  className="bg-black/50 border border-cyan-500/50 rounded px-3 py-1 text-white font-mono focus:outline-none focus:border-cyan-400"
                  maxLength={15}
                  autoFocus
                />
                <button
                  onClick={handleSaveName}
                  className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-sm font-bold transition-colors"
                >
                  Speichern
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-cyan-300 font-mono">Spieler:</span>
                <span className="text-white font-bold">{playerName}</span>
                <button
                  onClick={() => setEditingName(true)}
                  className="text-xs text-cyan-400 hover:text-cyan-300 underline"
                >
                  Ändern
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-4 gap-3 p-4 bg-black/30">
          <div className="text-center">
            <div className="text-gray-400 text-xs uppercase">Spiele</div>
            <div className="text-white font-mono font-bold text-xl">{totalGames}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-400 text-xs uppercase">Ø Punkte</div>
            <div className="text-cyan-400 font-mono font-bold text-xl">{averageScore.toLocaleString()}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-400 text-xs uppercase">Max. Welle</div>
            <div className="text-purple-400 font-mono font-bold text-xl">{highestWave}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-400 text-xs uppercase">Beste Serie</div>
            <div className="text-orange-400 font-mono font-bold text-xl">{bestStreak}</div>
          </div>
        </div>

        {/* Scores List */}
        <div className="overflow-y-auto max-h-[50vh] p-4 space-y-2">
          {scores.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Noch keine Einträge!</p>
              <p className="text-sm mt-2">Spiele dein erstes Spiel, um die Bestenliste zu füllen.</p>
            </div>
          ) : (
            scores.map((score, index) => {
              const rank = index + 1;
              const isHighlighted = highlightScore && score.score === highlightScore && score.name === playerName;
              
              return (
                <div
                  key={`${score.name}-${score.date}-${index}`}
                  className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${
                    getRankStyle(rank)
                  } ${isHighlighted ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900 animate-pulse' : ''}`}
                >
                  {/* Rank */}
                  <div className="flex-shrink-0 w-10 flex justify-center">
                    {getRankIcon(rank)}
                  </div>

                  {/* Name */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{score.name}</span>
                      {score.name === playerName && (
                        <span className="text-xs bg-cyan-500/30 text-cyan-300 px-2 py-0.5 rounded-full">Du</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {score.date}
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1" title="Punkte">
                      <TrendingUp className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-mono font-bold">{score.score.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1" title="Welle">
                      <Target className="w-4 h-4 text-purple-400" />
                      <span className="text-gray-300 font-mono">{score.wave}</span>
                    </div>
                    <div className="flex items-center gap-1" title="Serie">
                      <Zap className="w-4 h-4 text-orange-400" />
                      <span className="text-gray-300 font-mono">{score.streak}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-black/50 border-t border-gray-700/50 text-center">
          <p className="text-gray-500 text-sm">
            Die Bestenliste wird lokal in deinem Browser gespeichert.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HighScoreModal;
