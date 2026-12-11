import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  KendoPreferences,
  KendoProgressState,
  MasteryEntry,
} from '../types';

const STORAGE_KEY = 'kendo-dojo-v1';

// Leitner review intervals in milliseconds: Box 0 -> immediate, 1 -> 12h, 2 -> 2d, 3 -> 5d, 4 -> 14d
const BOX_INTERVAL_MS = [
  0,
  12 * 60 * 60 * 1000,
  2 * 24 * 60 * 60 * 1000,
  5 * 24 * 60 * 60 * 1000,
  14 * 24 * 60 * 60 * 1000,
];

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DEFAULT_STATE: KendoProgressState = {
  mastery: {},
  activeKataIds: ['tachi-1', 'tachi-2'],
  stats: {
    dailyStreak: 0,
    lastPracticeDate: null,
    totalAnswered: 0,
    totalCorrect: 0,
    bestReflexStreak: 0,
    bestNumberStreak: 0,
  },
  preferences: {
    audioEnabled: true,
    speechRate: 0.95,
  },
};

function loadInitialState(): KendoProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<KendoProgressState>;
    return {
      mastery: parsed.mastery ?? {},
      activeKataIds:
        Array.isArray(parsed.activeKataIds) && parsed.activeKataIds.length > 0
          ? parsed.activeKataIds
          : DEFAULT_STATE.activeKataIds,
      stats: {
        ...DEFAULT_STATE.stats,
        ...(parsed.stats ?? {}),
      },
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(parsed.preferences ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export type AnswerQuality = 'again' | 'hard' | 'good';

interface KendoContextValue {
  state: KendoProgressState;
  toast: string | null;
  showToast: (msg: string) => void;
  recordAnswer: (termId: string, quality: AnswerQuality) => void;
  recordPracticeRound: (correct: boolean) => void;
  toggleActiveKata: (kataId: string) => void;
  updateBestStreak: (mode: 'reflex' | 'number', streak: number) => void;
  setPreferences: (partial: Partial<KendoPreferences>) => void;
  resetProgress: () => void;
}

const KendoContext = createContext<KendoContextValue | null>(null);

function bumpDailyStats(
  stats: KendoProgressState['stats'],
  isCorrect: boolean
): KendoProgressState['stats'] {
  const today = getTodayIso();
  const yesterday = getYesterdayIso();
  let nextStreak = stats.dailyStreak;

  if (stats.lastPracticeDate === today) {
    nextStreak = Math.max(1, stats.dailyStreak);
  } else if (stats.lastPracticeDate === yesterday) {
    nextStreak = stats.dailyStreak + 1;
  } else {
    nextStreak = 1;
  }

  return {
    ...stats,
    dailyStreak: nextStreak,
    lastPracticeDate: today,
    totalAnswered: stats.totalAnswered + 1,
    totalCorrect: stats.totalCorrect + (isCorrect ? 1 : 0),
  };
}

export const KendoProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<KendoProgressState>(loadInitialState);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const recordAnswer = useCallback((termId: string, quality: AnswerQuality) => {
    const now = Date.now();
    setState((prev) => {
      const current: MasteryEntry = prev.mastery[termId] ?? {
        box: 0,
        nextReviewAt: now,
        correctCount: 0,
        wrongCount: 0,
        lastSeenAt: now,
      };

      let nextBox = current.box;
      if (quality === 'again') {
        nextBox = 0;
      } else if (quality === 'hard') {
        nextBox = Math.max(1, current.box);
      } else {
        nextBox = Math.min(4, current.box + 1);
      }

      const interval =
        quality === 'hard'
          ? 4 * 60 * 60 * 1000
          : BOX_INTERVAL_MS[nextBox] ?? BOX_INTERVAL_MS[4];

      const updated: MasteryEntry = {
        box: nextBox,
        nextReviewAt: now + interval,
        correctCount: current.correctCount + (quality === 'again' ? 0 : 1),
        wrongCount: current.wrongCount + (quality === 'again' ? 1 : 0),
        lastSeenAt: now,
      };

      return {
        ...prev,
        mastery: {
          ...prev.mastery,
          [termId]: updated,
        },
        stats: bumpDailyStats(prev.stats, quality !== 'again'),
      };
    });
  }, []);

  const recordPracticeRound = useCallback((correct: boolean) => {
    setState((prev) => ({
      ...prev,
      stats: bumpDailyStats(prev.stats, correct),
    }));
  }, []);

  const toggleActiveKata = useCallback((kataId: string) => {
    setState((prev) => {
      const exists = prev.activeKataIds.includes(kataId);
      const next = exists
        ? prev.activeKataIds.filter((id) => id !== kataId)
        : [...prev.activeKataIds, kataId];
      return {
        ...prev,
        activeKataIds: next,
      };
    });
  }, []);

  const updateBestStreak = useCallback(
    (mode: 'reflex' | 'number', streak: number) => {
      setState((prev) => {
        if (mode === 'reflex' && streak > prev.stats.bestReflexStreak) {
          return {
            ...prev,
            stats: { ...prev.stats, bestReflexStreak: streak },
          };
        }
        if (mode === 'number' && streak > prev.stats.bestNumberStreak) {
          return {
            ...prev,
            stats: { ...prev.stats, bestNumberStreak: streak },
          };
        }
        return prev;
      });
    },
    []
  );

  const setPreferences = useCallback((partial: Partial<KendoPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...partial },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    setToast('Progreso reiniciado');
  }, []);

  return React.createElement(
    KendoContext.Provider,
    {
      value: {
        state,
        toast,
        showToast,
        recordAnswer,
        recordPracticeRound,
        toggleActiveKata,
        updateBestStreak,
        setPreferences,
        resetProgress,
      },
    },
    children
  );
};

export function useKendoStore(): KendoContextValue {
  const ctx = useContext(KendoContext);
  if (!ctx) {
    throw new Error('useKendoStore must be used inside KendoProvider');
  }
  return ctx;
}
