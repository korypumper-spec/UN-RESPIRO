import React, { useMemo, useState } from 'react';
import { ArrowLeft, History, Trash2 } from 'lucide-react';
import type { Category, FontScaleOption, HistoryRecord } from '../../types/unrespiro';
import { getQuoteById } from '../../utils/quoteEngine';
import { UnRespiroLogo } from '../VisualBackdrop';

interface HistoryViewProps {
  categories: Category[];
  history: HistoryRecord[];
  fontScale: FontScaleOption;
  onBack: () => void;
  onOpenQuote: (categoryId: string, quoteId: string) => void;
  onRemoveItem: (historyId: string) => void;
  onClearHistory: () => void;
}

const CARD_TEXT_SIZE: Record<FontScaleOption, string> = {
  small: 'text-sm leading-relaxed',
  normal: 'text-base leading-relaxed',
  large: 'text-lg leading-relaxed',
  xlarge: 'text-xl leading-relaxed',
};

export const HistoryView: React.FC<HistoryViewProps> = ({
  categories,
  history,
  fontScale,
  onBack,
  onOpenQuote,
  onRemoveItem,
  onClearHistory,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  const enrichedHistory = useMemo(() => {
    return history
      .map((entry) => {
        const quote = getQuoteById(entry.quoteId);
        if (!quote) return null;
        return {
          ...entry,
          quote,
          categoryName: categoryNameMap.get(quote.categoryId) || quote.categoryId,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [history, categoryNameMap]);

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    []
  );

  return (
    <div className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC]">
      <header className="sticky top-0 z-30 h-14 bg-[#F9F7F3]/90 dark:bg-[#121514]/90 backdrop-blur-md border-b border-[#D6D2C9] dark:border-[#343A37]">
        <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors cursor-pointer"
              aria-label="Volver"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <UnRespiroLogo className="h-7 w-7 rounded-lg shrink-0" />
            <h1 className="text-lg font-semibold">Historial</h1>
          </div>

          {enrichedHistory.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="min-h-[40px] px-3 text-sm font-medium text-[#8C3B2B] dark:text-[#F2B3A6] hover:bg-[#FBEAE6] dark:hover:bg-[#522219] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Borrar todo
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 pb-24 space-y-4">
        {confirmClear && (
          <div className="rounded-2xl bg-[#FBEAE6] dark:bg-[#522219] border border-[#E5B8AF] dark:border-[#7A3528] p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#5C1F14] dark:text-[#FCE8E4]">
              ¿Borrar todo el historial de frases consultadas? Tus favoritos no se eliminarán.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="min-h-[40px] px-4 rounded-xl bg-[#8C3B2B] text-white text-sm font-medium cursor-pointer"
              >
                Borrar
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[40px] px-4 rounded-xl bg-white dark:bg-[#1B1F1E] text-sm font-medium cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {enrichedHistory.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-10 text-center max-w-lg mx-auto mt-8">
            <History className="h-10 w-10 mx-auto text-[#535954] dark:text-[#B5BCB7]" aria-hidden="true" />
            <h2 className="mt-4 text-base font-semibold">Tu historial está vacío</h2>
            <p className="mt-2 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
              Las frases que consultes en cada categoría aparecerán aquí para que puedas volver a leerlas cuando quieras.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {enrichedHistory.map((item) => (
              <article
                key={item.historyId}
                className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-5 flex items-start justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenQuote(item.quote.categoryId, item.quote.id)}
                  className="text-left flex-1 cursor-pointer group"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#535954] dark:text-[#B5BCB7]">
                    <span className="font-semibold text-[#2F5E5B] dark:text-[#9AC9C3]">
                      {item.categoryName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatter.format(item.viewedAt)}</span>
                  </div>
                  <p className={`mt-2 text-[#1A1D1B] dark:text-[#F1F0EC] group-hover:underline decoration-[#D6D2C9] underline-offset-4 ${CARD_TEXT_SIZE[fontScale]}`}>
                    {item.quote.text}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.historyId)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#535954] dark:text-[#B5BCB7] hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors shrink-0 cursor-pointer"
                  aria-label="Eliminar del historial"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
