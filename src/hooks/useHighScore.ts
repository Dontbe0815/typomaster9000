import { useState, useCallback, useEffect } from 'react';

export interface HighScoreEntry {
  name: string;
  score: number;
  wave: number;
  date: string;
  streak: number;
}

const STORAGE_KEY = 'typoMaster9000_highScores';
const PLAYER_NAME_KEY = 'typoMaster9000_playerName';

export function useHighScore() {
  const [highScores, setHighScores] = useState<HighScoreEntry[]>([]);
  const [playerName, setPlayerName] = useState<string>('Spieler');
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Load high scores and player name from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem(STORAGE_KEY);
    if (savedScores) {
      try {
        const parsed = JSON.parse(savedScores);
        setHighScores(parsed);
      } catch (e) {
        console.error('Failed to parse high scores:', e);
      }
    }

    const savedName = localStorage.getItem(PLAYER_NAME_KEY);
    if (savedName) {
      setPlayerName(savedName);
    }
  }, []);

  // Save high scores to localStorage
  const saveHighScores = useCallback((scores: HighScoreEntry[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    setHighScores(scores);
  }, []);

  // Save player name
  const savePlayerName = useCallback((name: string) => {
    const trimmed = name.trim() || 'Spieler';
    localStorage.setItem(PLAYER_NAME_KEY, trimmed);
    setPlayerName(trimmed);
  }, []);

  // Add new score and check if it's a record
  const addScore = useCallback((score: number, wave: number, streak: number): { rank: number; isTop3: boolean } => {
    const newEntry: HighScoreEntry = {
      name: playerName,
      score,
      wave,
      streak,
      date: new Date().toLocaleDateString('de-DE')
    };

    const newScores = [...highScores, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20); // Keep top 20 scores

    saveHighScores(newScores);

    const rank = newScores.findIndex(s => s === newEntry) + 1;
    const isTop3 = rank <= 3 && rank > 0;
    setIsNewRecord(isTop3);

    return { rank, isTop3 };
  }, [highScores, playerName, saveHighScores]);

  // Check if score would be a high score
  const wouldBeHighScore = useCallback((score: number): boolean => {
    if (highScores.length < 10) return true;
    return score > (highScores[highScores.length - 1]?.score || 0);
  }, [highScores]);

  // Get top scores
  const getTopScores = useCallback((count: number = 10): HighScoreEntry[] => {
    return highScores.slice(0, count);
  }, [highScores]);

  // Get player's best score
  const getPersonalBest = useCallback((): HighScoreEntry | null => {
    return highScores.find(s => s.name === playerName) || null;
  }, [highScores, playerName]);

  // Get rank for a score
  const getRank = useCallback((score: number): number => {
    return highScores.filter(s => s.score > score).length + 1;
  }, [highScores]);

  // Clear all scores (for testing)
  const clearScores = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHighScores([]);
  }, []);

  // Get statistics
  const getStats = useCallback(() => {
    if (highScores.length === 0) {
      return {
        totalGames: 0,
        averageScore: 0,
        highestWave: 0,
        bestStreak: 0
      };
    }

    const totalGames = highScores.length;
    const averageScore = Math.round(highScores.reduce((sum, s) => sum + s.score, 0) / totalGames);
    const highestWave = Math.max(...highScores.map(s => s.wave));
    const bestStreak = Math.max(...highScores.map(s => s.streak));

    return { totalGames, averageScore, highestWave, bestStreak };
  }, [highScores]);

  return {
    highScores,
    playerName,
    isNewRecord,
    addScore,
    savePlayerName,
    wouldBeHighScore,
    getTopScores,
    getPersonalBest,
    getRank,
    clearScores,
    getStats,
    setIsNewRecord
  };
}
