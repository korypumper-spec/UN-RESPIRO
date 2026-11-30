import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Share2, Trash2 } from 'lucide-react';
import type { Category, FavoriteRecord, FontScaleOption } from '../../types/unrespiro';
import { getQuoteById } from '../../utils/quoteEngine';
import { UnRespiroLogo } from '../VisualBackdrop';

interface FavoritesViewProps {
  categories: Category[];
  favorites: FavoriteRecord[];
  fontScale: FontScaleOption;
  onBack: () => void;
  onOpenQuote: (categoryId: string, quoteId: string) => void;
  onRemoveFavorite: (quoteId: string) => void;
}

const CARD_TEXT_SIZE: Record<FontScaleOption, string> = {
  small: 'text-sm leading-relaxed',
  normal: 'text-base leading-relaxed',
  large: 'text-lg leading-relaxed',
  xlarge: 'text-xl leading-relaxed',
};

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  categories,
  favorites,
  fontScale,
  onBack,
  onOpenQuote,
  onRemoveFavorite,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  const enrichedFavorites = useMemo(() => {
    return favorites
      .map((fav) => {
        const quote = getQuoteById(fav.quoteId);
        if (!quote) return null;
        return {
          ...fav,
          quote,
          categoryName: categoryNameMap.get(quote.categoryId) || quote.categoryId,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .filter((item) => selectedCategoryId === 'all' || item.quote.categoryId === selectedCategoryId);
  }, [favorites, categoryNameMap, selectedCategoryId]);

  const handleShare = async (quoteId: string, text: string, categoryName: string) => {
    const payload = `«${text}»\n\n— ${categoryName} · Un Respiro`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Un Respiro · ${categoryName}`, text: payload });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(payload);
      }
      setCopiedId(quoteId);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // User cancelled share
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC]">
      <header className="sticky top-0 z-30 h-14 bg-[#F9F7F3]/90 dark:bg-[#121514]/90 backdrop-blur-md border-b border-[#D6D2C9] dark:border-[#343A37]">
        <div className="max-w-5xl mx-auto h-full px-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors cursor-pointer"
            aria-label="Volver"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <UnRespiroLogo className="h-7 w-7 rounded-lg shrink-0" />
          <h1 className="text-lg font-semibold">Favoritos</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 pb-24">
        <div
          role="tablist"
          aria-label="Filtrar favoritos por categoría"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => setSelectedCategoryId('all')}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-[#2F5E5B] text-white dark:bg-[#9AC9C3] dark:text-[#0E2F2D]'
                : 'bg-[#EEEBE3] dark:bg-[#262B29] text-[#535954] dark:text-[#B5BCB7] hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC]'
            }`}
          >
            Todas
          </button>
          {categories.map((cat) => {
            const active = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2F5E5B] text-white dark:bg-[#9AC9C3] dark:text-[#0E2F2D]'
                    : 'bg-[#EEEBE3] dark:bg-[#262B29] text-[#535954] dark:text-[#B5BCB7] hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {enrichedFavorites.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-10 text-center max-w-lg mx-auto mt-8">
            <Heart className="h-10 w-10 mx-auto text-[#535954] dark:text-[#B5BCB7]" aria-hidden="true" />
            <h2 className="mt-4 text-base font-semibold">
              Aún no tienes frases guardadas aquí
            </h2>
            <p className="mt-2 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
              Cuando una frase te acompañe bien, pulsa «Guardar en favoritos» para tenerla siempre a mano.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrichedFavorites.map((item) => (
              <article
                key={item.quoteId}
                className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-5 flex flex-col justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenQuote(item.quote.categoryId, item.quote.id)}
                  className="text-left cursor-pointer group"
                >
                  <p className="text-xs font-semibold text-[#2F5E5B] dark:text-[#9AC9C3]">
                    {item.categoryName}
                  </p>
                  <p className={`mt-2.5 text-[#1A1D1B] dark:text-[#F1F0EC] group-hover:underline decoration-[#D6D2C9] underline-offset-4 ${CARD_TEXT_SIZE[fontScale]}`}>
                    {item.quote.text}
                  </p>
                </button>

                <div className="flex items-center justify-end gap-1 border-t border-[#EEEBE3] dark:border-[#262B29] pt-2">
                  <button
                    type="button"
                    onClick={() => handleShare(item.quoteId, item.quote.text, item.categoryName)}
                    className="min-h-[44px] min-w-[44px] px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-[#535954] dark:text-[#B5BCB7] hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors cursor-pointer"
                    aria-label="Compartir frase"
                  >
                    {copiedId === item.quoteId ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F5E5B] dark:text-[#9AC9C3]" aria-hidden="true" />
                        <span>Lista</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                        <span>Compartir</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(item.quoteId)}
                    className="min-h-[44px] min-w-[44px] px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-[#8C3B2B] dark:text-[#F2B3A6] hover:bg-[#FBEAE6] dark:hover:bg-[#522219] transition-colors cursor-pointer"
                    aria-label="Eliminar de favoritos"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
