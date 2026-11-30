import React, { useState } from 'react';
import { ArrowLeft, Check, Heart, LifeBuoy, RefreshCw, Share2 } from 'lucide-react';
import { SUPPORT_CATEGORY_IDS, type Category, type FontScaleOption, type Quote } from '../../types/unrespiro';
import { UnRespiroLogo, VisualBackdrop } from '../VisualBackdrop';

interface CategoryViewProps {
  category: Category;
  quote: Quote;
  isFavorite: boolean;
  fontScale: FontScaleOption;
  reduceAnimations: boolean;
  highContrast: boolean;
  onAnotherQuote: () => void;
  onToggleFavorite: () => void;
  onBack: () => void;
  onNeedSupport: () => void;
}

const QUOTE_TEXT_SIZE: Record<FontScaleOption, string> = {
  small: 'text-xl sm:text-2xl leading-relaxed',
  normal: 'text-2xl sm:text-3xl leading-relaxed',
  large: 'text-3xl sm:text-4xl leading-relaxed',
  xlarge: 'text-3xl sm:text-[2.5rem] leading-snug',
};

export const CategoryView: React.FC<CategoryViewProps> = ({
  category,
  quote,
  isFavorite,
  fontScale,
  reduceAnimations,
  highContrast,
  onAnotherQuote,
  onToggleFavorite,
  onBack,
  onNeedSupport,
}) => {
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const showSupportButton = SUPPORT_CATEGORY_IDS.has(category.id);

  const handleShare = async () => {
    const shareText = `«${quote.text}»\n\n— ${category.name} · Un Respiro`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Un Respiro · ${category.name}`,
          text: shareText,
        });
        setShareFeedback('Frase compartida');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setShareFeedback('Copiada al portapapeles');
      } else {
        setShareFeedback('Lista para compartir');
      }
    } catch {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(shareText);
          setShareFeedback('Copiada al portapapeles');
        }
      } catch {
        setShareFeedback(null);
      }
    }
    window.setTimeout(() => setShareFeedback(null), 2400);
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden">
      <VisualBackdrop
        categoryId={category.id}
        backgroundId={quote.backgroundId}
        highContrast={highContrast}
        className="absolute inset-0 h-full w-full"
      />

      <header className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 shrink-0">
          <UnRespiroLogo className="h-8 w-8 rounded-xl shrink-0 border border-white/25 shadow-sm" />
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-black/45 hover:bg-black/60 text-white text-sm font-medium backdrop-blur-md flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver</span>
          </button>
        </div>

        {showSupportButton && (
          <button
            type="button"
            onClick={onNeedSupport}
            className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBEAE6] hover:bg-[#F7DBD4] text-[#6B2418] text-sm font-semibold shadow-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>Necesito apoyo</span>
          </button>
        )}
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6">
        <div className="w-full max-w-2xl text-center">
          <h1 className="text-lg sm:text-xl font-semibold text-white/90 tracking-tight mb-5">
            {category.name}
          </h1>

          <div
            key={quote.id}
            className={`rounded-3xl bg-black/45 backdrop-blur-md px-6 py-9 sm:px-10 sm:py-12 border border-white/15 shadow-xl ${
              reduceAnimations ? '' : 'transition-opacity duration-300'
            }`}
          >
            <blockquote
              className={`font-display text-white ${QUOTE_TEXT_SIZE[fontScale]} text-balance`}
            >
              {quote.text}
            </blockquote>
          </div>

          {shareFeedback && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white bg-black/55 px-3.5 py-1.5 rounded-xl"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{shareFeedback}</span>
            </p>
          )}
        </div>
      </main>

      <footer className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 pb-7 pt-2 space-y-3">
        <button
          type="button"
          onClick={onAnotherQuote}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-white hover:bg-[#F3F1EC] active:scale-[0.99] text-[#182220] text-base font-semibold shadow-lg flex items-center justify-center gap-2.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
          <span>Otra frase</span>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onToggleFavorite}
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-black/50 hover:bg-black/65 text-white text-sm font-medium backdrop-blur-md border border-white/15 flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-[#F2B3A6] text-[#F2B3A6]' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Guardada en favoritos' : 'Guardar en favoritos'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-black/50 hover:bg-black/65 text-white text-sm font-medium backdrop-blur-md border border-white/15 flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Compartir</span>
          </button>
        </div>
      </footer>
    </section>
  );
};
