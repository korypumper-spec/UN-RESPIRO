import { useCallback, useEffect, useState } from 'react';
import type {
  FavoriteRecord,
  FontScaleOption,
  HistoryRecord,
  ThemeMode,
  UserPreferences,
} from '../types/unrespiro';

const FAVORITES_KEY = 'un_respiro_favorites_v1';
const HISTORY_KEY = 'un_respiro_history_v1';
const PREFS_KEY = 'un_respiro_prefs_v1';

const DEFAULT_PREFS: UserPreferences = {
  themeMode: 'system',
  fontScale: 'normal',
  reduceAnimations: false,
  highContrast: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useLocalUnRespiroStore() {
  const [favorites, setFavorites] = useState<FavoriteRecord[]>(() =>
    readJson<FavoriteRecord[]>(FAVORITES_KEY, [])
  );
  const [history, setHistory] = useState<HistoryRecord[]>(() =>
    readJson<HistoryRecord[]>(HISTORY_KEY, [])
  );
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    readJson<UserPreferences>(PREFS_KEY, DEFAULT_PREFS)
  );

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Storage unavailable
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Storage unavailable
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
    } catch {
      // Storage unavailable
    }
  }, [preferences]);

  useEffect(() => {
    const applyTheme = () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark =
        preferences.themeMode === 'dark' ||
        (preferences.themeMode === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    };
    applyTheme();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', applyTheme);
    return () => mq.removeEventListener('change', applyTheme);
  }, [preferences.themeMode]);

  const isFavorite = useCallback(
    (quoteId: string) => favorites.some((f) => f.quoteId === quoteId),
    [favorites]
  );

  const toggleFavorite = useCallback((quoteId: string) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.quoteId === quoteId);
      if (exists) {
        return prev.filter((f) => f.quoteId !== quoteId);
      }
      return [{ quoteId, createdAt: Date.now() }, ...prev];
    });
  }, []);

  const removeFavorite = useCallback((quoteId: string) => {
    setFavorites((prev) => prev.filter((f) => f.quoteId !== quoteId));
  }, []);

  const recordHistory = useCallback((quoteId: string) => {
    setHistory((prev) => {
      const entry: HistoryRecord = {
        historyId: `${quoteId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        quoteId,
        viewedAt: Date.now(),
      };
      return [entry, ...prev].slice(0, 200);
    });
  }, []);

  const removeHistoryItem = useCallback((historyId: string) => {
    setHistory((prev) => prev.filter((item) => item.historyId !== historyId));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const setThemeMode = useCallback((themeMode: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, themeMode }));
  }, []);

  const setFontScale = useCallback((fontScale: FontScaleOption) => {
    setPreferences((prev) => ({ ...prev, fontScale }));
  }, []);

  const setReduceAnimations = useCallback((reduceAnimations: boolean) => {
    setPreferences((prev) => ({ ...prev, reduceAnimations }));
  }, []);

  const setHighContrast = useCallback((highContrast: boolean) => {
    setPreferences((prev) => ({ ...prev, highContrast }));
  }, []);

  const clearAllLocalData = useCallback(() => {
    setFavorites([]);
    setHistory([]);
    setPreferences(DEFAULT_PREFS);
    try {
      localStorage.removeItem(FAVORITES_KEY);
      localStorage.removeItem(HISTORY_KEY);
      localStorage.removeItem(PREFS_KEY);
    } catch {
      // Ignore storage cleanup errors
    }
  }, []);

  return {
    favorites,
    history,
    preferences,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    recordHistory,
    removeHistoryItem,
    clearHistory,
    setThemeMode,
    setFontScale,
    setReduceAnimations,
    setHighContrast,
    clearAllLocalData,
  };
}
