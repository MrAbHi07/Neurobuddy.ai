export type GameType = 'Memory Game' | 'Reaction Time' | 'Pattern Recognition' | 'Reading Assessment';

export type GameResult = {
  id: string;
  gameType: GameType;
  score: number | string;
  details?: string;
  date: string;
};

export const saveGameResult = (result: Omit<GameResult, 'id' | 'date'>) => {
  if (typeof window === 'undefined') return;
  const history = getGameHistory();
  const newResult: GameResult = {
    ...result,
    id: Math.random().toString(36).substring(2, 9),
    date: new Date().toISOString(),
  };
  history.push(newResult);
  localStorage.setItem('neurobuddy_progress', JSON.stringify(history));
  // Dispatch event so active tabs viewing analytics can refresh instantly
  window.dispatchEvent(new Event('neurobuddy_progress_updated'));
};

export const getGameHistory = (): GameResult[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('neurobuddy_progress');
  return stored ? JSON.parse(stored) : [];
};
