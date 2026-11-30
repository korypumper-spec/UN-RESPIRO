import React, { useState } from 'react';
import { ArrowLeft, Smartphone, Trash2 } from 'lucide-react';
import type { FontScaleOption, ThemeMode, UserPreferences } from '../../types/unrespiro';
import { UnRespiroLogo } from '../VisualBackdrop';

interface SettingsViewProps {
  preferences: UserPreferences;
  favoritesCount: number;
  historyCount: number;
  onBack: () => void;
  onThemeChange: (mode: ThemeMode) => void;
  onFontScaleChange: (scale: FontScaleOption) => void;
  onReduceAnimationsChange: (value: boolean) => void;
  onHighContrastChange: (value: boolean) => void;
  onClearHistory: () => void;
  onClearAllData: () => void;
  onShowWelcome: () => void;
}

const FONT_OPTIONS: { value: FontScaleOption; label: string }[] = [
  { value: 'small', label: 'Pequeña' },
  { value: 'normal', label: 'Normal' },
  { value: 'large', label: 'Grande' },
  { value: 'xlarge', label: 'Muy grande' },
];

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  preferences,
  favoritesCount,
  historyCount,
  onBack,
  onThemeChange,
  onFontScaleChange,
  onReduceAnimationsChange,
  onHighContrastChange,
  onClearHistory,
  onClearAllData,
  onShowWelcome,
}) => {
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F7F3] dark:bg-[#121514] text-[#1A1D1B] dark:text-[#F1F0EC]">
      <header className="sticky top-0 z-30 h-14 bg-[#F9F7F3]/90 dark:bg-[#121514]/90 backdrop-blur-md border-b border-[#D6D2C9] dark:border-[#343A37]">
        <div className="max-w-4xl mx-auto h-full px-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] transition-colors cursor-pointer"
            aria-label="Volver"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <UnRespiroLogo className="h-7 w-7 rounded-lg shrink-0" />
          <h1 className="text-lg font-semibold">Configuración</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 pb-20 space-y-5">
        <section className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6">
          <h2 className="text-base font-semibold">Apariencia</h2>
          <p className="mt-1 text-sm text-[#535954] dark:text-[#B5BCB7]">
            Elige entre modo claro, oscuro o el ajuste de tu dispositivo.
          </p>
          <div className="mt-4 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#EEEBE3] dark:bg-[#262B29]">
            {THEME_OPTIONS.map((opt) => {
              const active = preferences.themeMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onThemeChange(opt.value)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#1B1F1E] text-[#1A1D1B] dark:text-[#F1F0EC] shadow-sm'
                      : 'text-[#535954] dark:text-[#B5BCB7] hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6">
          <h2 className="text-base font-semibold">Tamaño de letra</h2>
          <p className="mt-1 text-sm text-[#535954] dark:text-[#B5BCB7]">
            Ajusta el tamaño de lectura de las frases en pantalla.
          </p>
          <div className="mt-4 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#EEEBE3] dark:bg-[#262B29]">
            {FONT_OPTIONS.map((opt) => {
              const active = preferences.fontScale === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onFontScaleChange(opt.value)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#1B1F1E] text-[#1A1D1B] dark:text-[#F1F0EC] shadow-sm'
                      : 'text-[#535954] dark:text-[#B5BCB7] hover:text-[#1A1D1B] dark:hover:text-[#F1F0EC]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 space-y-5">
          <h2 className="text-base font-semibold">Accesibilidad</h2>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-sm font-medium">Reducir animaciones</span>
              <span className="block text-sm text-[#535954] dark:text-[#B5BCB7]">
                Muestra transiciones instantáneas al cambiar de frase.
              </span>
            </div>
            <input
              type="checkbox"
              checked={preferences.reduceAnimations}
              onChange={(e) => onReduceAnimationsChange(e.target.checked)}
              className="h-5 w-5 accent-[#2F5E5B] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-4 cursor-pointer border-t border-[#EEEBE3] dark:border-[#262B29] pt-4">
            <div>
              <span className="block text-sm font-medium">Alto contraste</span>
              <span className="block text-sm text-[#535954] dark:text-[#B5BCB7]">
                Oscurece ligeramente los fondos visuales para facilitar la lectura.
              </span>
            </div>
            <input
              type="checkbox"
              checked={preferences.highContrast}
              onChange={(e) => onHighContrastChange(e.target.checked)}
              className="h-5 w-5 accent-[#2F5E5B] cursor-pointer"
            />
          </label>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 space-y-4">
          <h2 className="text-base font-semibold">Privacidad y datos locales</h2>
          <p className="text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
            Todo permanece en tu dispositivo: {favoritesCount} frases en favoritos · {historyCount} en historial. No recopilamos nombres, correos, ubicación ni datos médicos.
          </p>

          {!confirmClearHistory ? (
            <button
              type="button"
              onClick={() => setConfirmClearHistory(true)}
              className="min-h-[46px] w-full rounded-xl border border-[#D6D2C9] dark:border-[#343A37] hover:bg-[#EEEBE3] dark:hover:bg-[#262B29] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Borrar historial</span>
            </button>
          ) : (
            <div className="rounded-xl bg-[#EEEBE3] dark:bg-[#262B29] p-4 space-y-3">
              <p className="text-sm">¿Deseas eliminar todo tu historial de consultas?</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClearHistory(false);
                  }}
                  className="min-h-[42px] px-4 rounded-lg bg-[#2F5E5B] text-white text-sm font-medium cursor-pointer"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearHistory(false)}
                  className="min-h-[42px] px-4 rounded-lg bg-white dark:bg-[#1B1F1E] text-sm font-medium cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {!confirmClearAll ? (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="min-h-[46px] w-full rounded-xl border border-[#8C3B2B]/40 dark:border-[#F2B3A6]/40 text-[#8C3B2B] dark:text-[#F2B3A6] hover:bg-[#FBEAE6] dark:hover:bg-[#522219] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Eliminar todos los datos locales</span>
            </button>
          ) : (
            <div className="rounded-xl bg-[#FBEAE6] dark:bg-[#522219] p-4 space-y-3">
              <p className="text-sm text-[#5C1F14] dark:text-[#FCE8E4]">
                Se borrarán favoritos, historial y preferencias visuales guardadas en este dispositivo.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllData();
                    setConfirmClearAll(false);
                  }}
                  className="min-h-[42px] px-4 rounded-lg bg-[#8C3B2B] text-white text-sm font-medium cursor-pointer"
                >
                  Eliminar todo
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="min-h-[42px] px-4 rounded-lg bg-white dark:bg-[#1B1F1E] text-sm font-medium cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-[#EEEBE3] dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-[#2F5E5B] dark:text-[#9AC9C3]" aria-hidden="true" />
            <h2 className="text-base font-semibold">Acerca de Un Respiro</h2>
          </div>
          <p className="text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
            Un Respiro · 8 categorías emocionales · 1,600 frases originales almacenadas localmente para lectura sin conexión.
          </p>
          <p className="text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
            Esta aplicación es un espacio de acompañamiento emocional y no sustituye la atención médica ni psicológica profesional.
          </p>
          <button
            type="button"
            onClick={onShowWelcome}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-[#262B29] text-sm font-medium border border-[#D6D2C9] dark:border-[#343A37] cursor-pointer"
          >
            Ver pantalla de bienvenida
          </button>
        </section>
      </main>
    </div>
  );
};
