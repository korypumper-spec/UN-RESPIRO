import quotesBankRaw from '../data/quotes_bank.json';
import type { Category, Quote, QuotesBankData } from '../types/unrespiro';

export const QUOTES_BANK: QuotesBankData = quotesBankRaw as QuotesBankData;

export function getCategories(): Category[] {
  return QUOTES_BANK.categories;
}

export function getCategoryById(categoryId: string): Category | undefined {
  return QUOTES_BANK.categories.find((c) => c.id === categoryId);
}

export function getQuotesByCategory(categoryId: string): Quote[] {
  return QUOTES_BANK.quotes.filter((q) => q.categoryId === categoryId);
}

export function getQuoteById(quoteId: string): Quote | undefined {
  return QUOTES_BANK.quotes.find((q) => q.id === quoteId);
}

interface DeckState {
  remaining: Quote[];
  lastShownId: string | null;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Independent random quote engine per category.
 * Avoids immediate repetition and completes all 200 phrases before resetting.
 */
export class CategoryRandomEngine {
  private decks = new Map<string, DeckState>();

  nextQuote(categoryId: string): Quote | null {
    const allQuotes = getQuotesByCategory(categoryId);
    if (allQuotes.length === 0) return null;

    let deck = this.decks.get(categoryId);
    if (!deck) {
      deck = {
        remaining: shuffleArray(allQuotes),
        lastShownId: null,
      };
      this.decks.set(categoryId, deck);
    }

    if (deck.remaining.length === 0) {
      deck.remaining = shuffleArray(allQuotes);
      if (deck.remaining.length > 1 && deck.remaining[0].id === deck.lastShownId) {
        const swapIdx = 1 + Math.floor(Math.random() * (deck.remaining.length - 1));
        [deck.remaining[0], deck.remaining[swapIdx]] = [
          deck.remaining[swapIdx],
          deck.remaining[0],
        ];
      }
    }

    let nextIdx = 0;
    if (deck.remaining.length > 1 && deck.remaining[0].id === deck.lastShownId) {
      nextIdx = 1;
    }

    const [chosen] = deck.remaining.splice(nextIdx, 1);
    deck.lastShownId = chosen.id;
    return chosen;
  }

  markShown(categoryId: string, quoteId: string): void {
    const allQuotes = getQuotesByCategory(categoryId);
    if (allQuotes.length === 0) return;

    let deck = this.decks.get(categoryId);
    if (!deck) {
      deck = {
        remaining: shuffleArray(allQuotes),
        lastShownId: null,
      };
      this.decks.set(categoryId, deck);
    }

    deck.remaining = deck.remaining.filter((q) => q.id !== quoteId);
    deck.lastShownId = quoteId;
  }

  resetAll(): void {
    this.decks.clear();
  }
}
