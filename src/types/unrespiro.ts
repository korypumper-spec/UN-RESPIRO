export interface Category {
  id: string;
  name: string;
  description: string;
  theme: string;
}

export interface Quote {
  id: string;
  categoryId: string;
  text: string;
  backgroundId: string;
  tags: string;
}

export interface QuotesBankData {
  version: number;
  categories: Category[];
  quotes: Quote[];
}

export interface FavoriteRecord {
  quoteId: string;
  createdAt: number;
}

export interface HistoryRecord {
  historyId: string;
  quoteId: string;
  viewedAt: number;
}

export type ThemeMode = 'system' | 'light' | 'dark';
export type FontScaleOption = 'small' | 'normal' | 'large' | 'xlarge';

export interface UserPreferences {
  themeMode: ThemeMode;
  fontScale: FontScaleOption;
  reduceAnimations: boolean;
  highContrast: boolean;
}

export type AppScreen =
  | 'welcome'
  | 'home'
  | 'category'
  | 'favorites'
  | 'history'
  | 'help'
  | 'settings';

export const SUPPORT_CATEGORY_IDS = new Set([
  'tristeza',
  'depresion_alegre',
  'soledad',
  'ansiedad',
]);
