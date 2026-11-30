import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Heart,
  History,
  LifeBuoy,
  Settings,
} from 'lucide-react';
import { CategoryView } from './components/screens/CategoryView';
import { EmotionalHelpView } from './components/screens/EmotionalHelpView';
import { FavoritesView } from './components/screens/FavoritesView';
import { HistoryView } from './components/screens/HistoryView';
import { SettingsView } from './components/screens/SettingsView';
import { UnRespiroLogo, VisualBackdrop } from './components/VisualBackdrop';
import { useLocalUnRespiroStore } from './hooks/useLocalUnRespiroStore';
import type { AppScreen, Quote } from './types/unrespiro';
import {
  CategoryRandomEngine,
  getCategories,
  getCategoryById,
  getQuoteById,
} from './utils/quoteEngine';

export default function App() {
  const categories = useMemo(() => getCategories(), []);
  const engineRef = useRef<CategoryRandomEngine>(new CategoryRandomEngine());

  const {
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
  } = useLocalUnRespiroStore();

  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(
    () => !preferences.reduceAnimations
  );
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('home');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('tristeza');
  const [activeQuote, setActiveQuote] = useState<Quote | null>(null);

  useEffect(() => {
    if (!isInitialLoading) return;
    const timer = window.setTimeout(() => {
      setIsInitialLoading(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isInitialLoading]);

  const navigateTo = (next: AppScreen) => {
    setPreviousScreen(screen);
    setScreen(next);
  };

  const openCategoryRandom = (categoryId: string) => {
    const nextQuote = engineRef.current.nextQuote(categoryId);
    if (!nextQuote) return;
    setActiveCategoryId(categoryId);
    setActiveQuote(nextQuote);
    recordHistory(nextQuote.id);
    setPreviousScreen('home');
    setScreen('category');
  };

  const openSpecificQuote = (categoryId: string, quoteId: string) => {
    const found = getQuoteById(quoteId);
    if (!found) {
      openCategoryRandom(categoryId);
      return;
    }
    engineRef.current.markShown(categoryId, found.id);
    setActiveCategoryId(categoryId);
    setActiveQuote(found);
    setPreviousScreen(screen);
    setScreen('category');
  };

  const handleAnotherQuote = () => {
    const nextQuote = engineRef.current.nextQuote(activeCategoryId);
    if (!nextQuote) return;
    setActiveQuote(nextQuote);
    recordHistory(nextQuote.id);
  };

  if (isInitialLoading) {
    return (
      <div
        className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC] flex flex-col items-center justify-center px-6 py-12"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center text-center max-w-xs">
          <UnRespiroLogo className="h-36 w-36 sm:h-40 sm:w-40 rounded-3xl shadow-lg ring-1 ring-black/10 dark:ring-white/15" />
          <h1 className="mt-6 font-display text-3xl font-medium tracking-tight">
            Un Respiro
          </h1>
          <div className="mt-4 w-36 h-1.5 rounded-full bg-[#EEEBE3] dark:bg-[#262B29] overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-[#2F5E5B] dark:bg-[#9AC9C3] animate-pulse" />
          </div>
          <p className="mt-3 text-sm text-[#535954] dark:text-[#B5BCB7]">
            Cargando tu espacio de calma…
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC] flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg text-center flex flex-col items-center">
          <UnRespiroLogo className="h-32 w-32 sm:h-36 sm:w-36 rounded-3xl shadow-md ring-1 ring-black/10 dark:ring-white/15" />

          <h1 className="mt-6 font-display text-4xl sm:text-5xl font-medium tracking-tight text-balance">
            Un Respiro
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#535954] dark:text-[#B5BCB7] leading-relaxed text-balance">
            Un espacio tranquilo para acompañarte según lo que sientes hoy, sin prisas y sin conexión.
          </p>

          <p className="mt-3 text-sm sm:text-base text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
            Elige una categoría emocional para leer una frase original acompañada de un fondo sereno. Todo permanece guardado de forma privada en tu dispositivo.
          </p>

          <button
            type="button"
            onClick={() => setScreen('home')}
            className="mt-9 w-full max-w-xs min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#2F5E5B] hover:bg-[#254B49] dark:bg-[#9AC9C3] dark:hover:bg-[#82B8B1] text-white dark:text-[#0E2F2D] font-semibold text-base shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            Comenzar
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'category' && activeQuote) {
    const category = getCategoryById(activeCategoryId) || categories[0];
    return (
      <CategoryView
        category={category}
        quote={activeQuote}
        isFavorite={isFavorite(activeQuote.id)}
        fontScale={preferences.fontScale}
        reduceAnimations={preferences.reduceAnimations}
        highContrast={preferences.highContrast}
        onAnotherQuote={handleAnotherQuote}
        onToggleFavorite={() => toggleFavorite(activeQuote.id)}
        onBack={() =>
          setScreen(
            previousScreen === 'favorites' || previousScreen === 'history'
              ? previousScreen
              : 'home'
          )
        }
        onNeedSupport={() => navigateTo('help')}
      />
    );
  }

  if (screen === 'favorites') {
    return (
      <FavoritesView
        categories={categories}
        favorites={favorites}
        fontScale={preferences.fontScale}
        onBack={() => setScreen('home')}
        onOpenQuote={openSpecificQuote}
        onRemoveFavorite={removeFavorite}
      />
    );
  }

  if (screen === 'history') {
    return (
      <HistoryView
        categories={categories}
        history={history}
        fontScale={preferences.fontScale}
        onBack={() => setScreen('home')}
        onOpenQuote={openSpecificQuote}
        onRemoveItem={removeHistoryItem}
        onClearHistory={clearHistory}
      />
    );
  }

  if (screen === 'help') {
    return (
      <EmotionalHelpView
        onBack={() =>
          setScreen(previousScreen === 'category' && activeQuote ? 'category' : 'home')
        }
      />
    );
  }

  if (screen === 'settings') {
    return (
      <SettingsView
        preferences={preferences}
        favoritesCount={favorites.length}
        historyCount={history.length}
        onBack={() => setScreen('home')}
        onThemeChange={setThemeMode}
        onFontScaleChange={setFontScale}
        onReduceAnimationsChange={setReduceAnimations}
        onHighContrastChange={setHighContrast}
        onClearHistory={clearHistory}
        onClearAllData={() => {
          clearAllLocalData();
          engineRef.current.resetAll();
        }}
        onShowWelcome={() => setScreen('welcome')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC]">
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-[#F9F7F3]/90 dark:bg-[#121514]/90 backdrop-blur-md border-b border-[#D6D2C9] dark:border-[#343A37]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="flex items-center gap-2.5 text-lg font-display font-medium tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UnRespiroLogo className="h-8 w-8 rounded-lg shadow-xs ring-1 ring-black/10 dark:ring-white/15 shrink-0" />
            <span>Un Respiro</span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#535954] dark:text-[#B5BCB7]">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="text-[#1A1D1B] dark:text-[#F1F0EC] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Categorías
            </button>
            <button
              type="button"
              onClick={() => navigateTo('favorites')}
              className="hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Favoritos
            </button>
            <button
              type="button"
              onClick={() => navigateTo('history')}
              className="hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Historial
            </button>
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Configuración
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors cursor-pointer"
              aria-label="Configuración"
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('help')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2F5E5B] hover:bg-[#254B49] dark:bg-[#9AC9C3] dark:hover:bg-[#82B8B1] text-white dark:text-[#0E2F2D] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Ayuda emocional
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-24 md:pb-14">
        <div className="max-w-2xl mb-7">
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-balance">
            ¿Cómo te sientes hoy?
          </h1>
          <p className="mt-2.5 text-base text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
            Selecciona una categoría emocional para leer una frase pensada para acompañarte.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => openCategoryRandom(category.id)}
              className="group relative h-52 sm:h-56 rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-md transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2F5E5B]"
            >
              <VisualBackdrop
                categoryId={category.id}
                highContrast={preferences.highContrast}
                className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full p-5 flex flex-col justify-end">
                <h2 className="font-display text-xl xl:text-2xl font-semibold text-white tracking-tight drop-shadow-sm">
                  {category.name}
                </h2>
                <p className="mt-1.5 text-sm text-white/92 leading-snug line-clamp-2 drop-shadow-sm">
                  {category.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <section className="mt-8 rounded-2xl bg-[#EEEBE3] dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold">Si necesitas hablar con alguien</h2>
            <p className="mt-1 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
              Esta aplicación es un espacio de acompañamiento y no sustituye la atención médica ni psicológica profesional.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('help')}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white dark:bg-[#262B29] border border-[#D6D2C9] dark:border-[#343A37] text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 hover:bg-[#F9F7F3] dark:hover:bg-[#313835] transition-colors cursor-pointer"
          >
            <LifeBuoy className="h-4 w-4 text-[#2F5E5B] dark:text-[#9AC9C3]" aria-hidden="true" />
            <span>Ir a ayuda emocional</span>
          </button>
        </section>
      </main>

      <nav
        aria-label="Navegación principal"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-[#1B1F1E]/95 backdrop-blur-md border-t border-[#D6D2C9] dark:border-[#343A37] grid grid-cols-4"
      >
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="flex flex-col items-center justify-center text-[#2F5E5B] dark:text-[#9AC9C3] cursor-pointer"
        >
          <Compass className="h-5 w-5" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-semibold">Categorías</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('favorites')}
          className="flex flex-col items-center justify-center text-[#535954] dark:text-[#B5BCB7] cursor-pointer"
        >
          <Heart className="h-5 w-5" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-medium">Favoritos</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('history')}
          className="flex flex-col items-center justify-center text-[#535954] dark:text-[#B5BCB7] cursor-pointer"
        >
          <History className="h-5 w-5" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-medium">Historial</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('help')}
          className="flex flex-col items-center justify-center text-[#535954] dark:text-[#B5BCB7] cursor-pointer"
        >
          <LifeBuoy className="h-5 w-5" aria-hidden="true" />
          <span className="mt-1 text-[11px] font-medium">Ayuda</span>
        </button>
      </nav>
    </div>
  );
}
