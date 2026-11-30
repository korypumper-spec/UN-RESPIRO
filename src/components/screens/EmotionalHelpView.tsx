import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, Check, HeartHandshake, Phone, Stethoscope, UserCheck } from 'lucide-react';
import { UnRespiroLogo } from '../VisualBackdrop';

interface EmotionalHelpViewProps {
  onBack: () => void;
}

export const EmotionalHelpView: React.FC<EmotionalHelpViewProps> = ({ onBack }) => {
  const [contactCopied, setContactCopied] = useState(false);

  const trustedMessage =
    'Hola, hoy no me he sentido del todo bien y me ayudaría mucho hablar un rato o sentir compañía cuando tengas un momento.';

  const handleContactTrustedPerson = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Un momento para conversar',
          text: trustedMessage,
        });
        setContactCopied(true);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(trustedMessage);
        setContactCopied(true);
      }
    } catch {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(trustedMessage);
          setContactCopied(true);
        }
      } catch {
        // Ignore
      }
    }
    window.setTimeout(() => setContactCopied(false), 2600);
  };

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
          <h1 className="text-lg font-semibold">Ayuda emocional</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 pb-20 space-y-5">
        <div className="rounded-2xl bg-[#D7EAE7] dark:bg-[#1F4441] text-[#0E2B29] dark:text-[#D7EAE7] p-6">
          <div className="flex items-start gap-3">
            <HeartHandshake className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-medium">
                No tienes que cargar todo en silencio
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed opacity-95">
                Si estás pasando por un momento pesado, hablar con alguien de confianza o con un profesional de salud mental puede brindarte escucha y orientación real. Un Respiro es una herramienta de acompañamiento; no realiza diagnósticos ni sustituye la atención psicológica o médica.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#535954] dark:text-[#B5BCB7]">
                Recurso oficial en México · CONASAMA
              </p>
              <h3 className="mt-1 text-lg font-semibold">Línea de la Vida</h3>
              <p className="mt-2 text-3xl font-bold tracking-tight text-[#2F5E5B] dark:text-[#9AC9C3] tabular-nums">
                800 911 2000
              </p>
              <p className="mt-2.5 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
                Servicio oficial, gratuito y confidencial de la Secretaría de Salud (CONASAMA), disponible las 24 horas los 365 días del año en toda la República Mexicana.
              </p>
            </div>
            <a
              href="tel:8009112000"
              className="mt-5 min-h-[48px] w-full rounded-xl bg-[#2F5E5B] hover:bg-[#254B49] dark:bg-[#9AC9C3] dark:hover:bg-[#82B8B1] text-white dark:text-[#0E2F2D] font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Llamar a 800 911 2000</span>
            </a>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#2F5E5B] dark:text-[#9AC9C3]">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-[#1A1D1B] dark:text-[#F1F0EC]">
                  Contactar a una persona de confianza
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
                Si tienes en mente a un familiar o amistad cercana, puedes enviarle un mensaje breve para pedir un momento de escucha o compañía.
              </p>
              <p className="mt-3 text-sm italic text-[#1A1D1B] dark:text-[#F1F0EC] bg-[#F9F7F3] dark:bg-[#262B29] p-3.5 rounded-xl border border-[#D6D2C9]/60 dark:border-[#343A37]">
                «{trustedMessage}»
              </p>
            </div>
            <button
              type="button"
              onClick={handleContactTrustedPerson}
              className="mt-4 min-h-[48px] w-full rounded-xl bg-[#EEEBE3] hover:bg-[#E2DED3] dark:bg-[#262B29] dark:hover:bg-[#313835] text-[#1A1D1B] dark:text-[#F1F0EC] font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {contactCopied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Mensaje listo / copiado</span>
                </>
              ) : (
                <span>Preparar mensaje para alguien cercano</span>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#1B1F1E] border border-[#D6D2C9] dark:border-[#343A37] p-6">
          <div className="flex items-start gap-3">
            <Stethoscope className="h-5 w-5 text-[#2F5E5B] dark:text-[#9AC9C3] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">Orientación profesional en salud mental</h3>
              <p className="mt-2 text-sm text-[#535954] dark:text-[#B5BCB7] leading-relaxed">
                Si el desánimo, la tristeza persistente, la ansiedad o el agotamiento llevan semanas contigo o interfieren con tu descanso y rutina, acercarte a tu centro de salud, clínica comunitaria o especialista en psicología o psiquiatría te brinda acompañamiento serio, ético y personalizado.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FBEAE6] dark:bg-[#522219] border border-[#E5B8AF] dark:border-[#7A3528] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[#8C3B2B] dark:text-[#F2B3A6] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-[#5C1F14] dark:text-[#FCE8E4]">
                Si existe peligro inmediato
              </h3>
              <p className="mt-2 text-sm text-[#5C1F14]/90 dark:text-[#FCE8E4]/90 leading-relaxed">
                Si tú o alguien cercano está en peligro físico inmediato o tiene pensamientos de hacerse daño, llama al <strong>911</strong> (en México y gran parte de América) o al número de emergencias de tu país, o acude al servicio de urgencias médicas más cercano acompañado si es posible.
              </p>
              <a
                href="tel:911"
                className="mt-4 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 rounded-xl border border-[#8C3B2B] dark:border-[#F2B3A6] text-[#8C3B2B] dark:text-[#F2B3A6] font-semibold text-sm hover:bg-[#8C3B2B]/10 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Llamar a emergencias: 911</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
