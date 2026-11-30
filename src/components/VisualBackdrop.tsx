import React, { useState } from 'react';

const CATEGORY_IMAGE_MAP: Record<string, string> = {
  tristeza: '/src/assets/images/bg_tristeza_lluvia_1796052327004.jpg',
  depresion_alegre: '/src/assets/images/bg_depresion_alegre_amanecer_1796052327447.jpg',
  melancolia: '/src/assets/images/bg_melancolia_atardecer_1796052327358.jpg',
  amor: '/src/assets/images/bg_amor_luz_calida_1796052329063.jpg',
  soledad: '/src/assets/images/bg_soledad_ventana_1796052328936.jpg',
  ansiedad: '/src/assets/images/bg_ansiedad_agua_calma_1796052330367.jpg',
  alegria: '/src/assets/images/bg_alegria_sol_1796058876707.jpg',
};

const ATMOSPHERE_OVERLAYS: Record<string, string> = {
  tristeza_lluvia: 'from-[#1C2A38]/45 via-[#182532]/55 to-[#0E1721]/80',
  tristeza_cielo: 'from-[#283C4F]/45 via-[#1E2E3E]/55 to-[#121D29]/80',
  tristeza_valle: 'from-[#2A4047]/45 via-[#1D3036]/55 to-[#101C20]/80',
  depresion_alegre_amanecer: 'from-[#5A3622]/35 via-[#3F2417]/50 to-[#25150D]/78',
  depresion_alegre_luz: 'from-[#6B4326]/35 via-[#4A2D1A]/50 to-[#2B190E]/78',
  depresion_alegre_horizonte: 'from-[#4F3630]/40 via-[#38231E]/55 to-[#211310]/80',
  melancolia_atardecer: 'from-[#2B2042]/45 via-[#211835]/58 to-[#120D1E]/84',
  melancolia_noche: 'from-[#1B1530]/55 via-[#151026]/65 to-[#0B0815]/88',
  melancolia_horizonte: 'from-[#3B2E54]/45 via-[#2A203E]/58 to-[#171124]/82',
  amor_luz_calida: 'from-[#5E3235]/35 via-[#472427]/50 to-[#2B1417]/78',
  amor_durazno: 'from-[#613A2F]/35 via-[#492A22]/50 to-[#2C1813]/78',
  amor_rosa: 'from-[#5E2E3B]/38 via-[#47212C]/52 to-[#2B1219]/80',
  soledad_ventana: 'from-[#162533]/48 via-[#101C28]/62 to-[#091018]/86',
  soledad_noche: 'from-[#101B26]/55 via-[#0B141D]/68 to-[#060B10]/88',
  soledad_refugio: 'from-[#1C2E38]/45 via-[#14222A]/60 to-[#0B1318]/84',
  agradecimiento_jardin: 'from-[#3B4A2E]/35 via-[#2C3A22]/48 to-[#1A2414]/76',
  agradecimiento_manana: 'from-[#4A4728]/35 via-[#38361E]/48 to-[#222112]/76',
  agradecimiento_dorado: 'from-[#56411E]/38 via-[#403016]/50 to-[#261C0C]/78',
  ansiedad_agua_calma: 'from-[#1D3B37]/38 via-[#152D2A]/52 to-[#0C1B19]/78',
  ansiedad_bosque: 'from-[#1E3B2E]/40 via-[#162D23]/54 to-[#0C1B14]/80',
  ansiedad_brisa: 'from-[#1E3840]/40 via-[#152A30]/54 to-[#0B191D]/80',
  alegria_sol: 'from-[#4F471C]/35 via-[#3B3514]/48 to-[#221F0B]/76',
  alegria_pradera: 'from-[#364926]/35 via-[#28371C]/48 to-[#172110]/76',
  alegria_luz: 'from-[#5A441A]/35 via-[#423213]/48 to-[#261D0B]/76',
};

const FALLBACK_GRADIENTS: Record<string, string> = {
  tristeza: 'from-[#5C7994] via-[#415A72] to-[#233445]',
  depresion_alegre: 'from-[#E2A174] via-[#B46E4B] to-[#593424]',
  melancolia: 'from-[#6D5B8E] via-[#483A66] to-[#211936]',
  amor: 'from-[#D69294] via-[#A35E64] to-[#592F34]',
  soledad: 'from-[#4A667D] via-[#2B3F52] to-[#131E29]',
  agradecimiento: 'from-[#D9B872] via-[#7A986F] to-[#3B5237]',
  ansiedad: 'from-[#7BA8A0] via-[#44736D] to-[#203D3A]',
  alegria: 'from-[#E9C46A] via-[#9AB56D] to-[#465E32]',
};

interface VisualBackdropProps {
  categoryId: string;
  backgroundId?: string;
  highContrast?: boolean;
  className?: string;
}

export const VisualBackdrop: React.FC<VisualBackdropProps> = ({
  categoryId,
  backgroundId,
  highContrast = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = CATEGORY_IMAGE_MAP[categoryId];
  const overlayClass =
    (backgroundId && ATMOSPHERE_OVERLAYS[backgroundId]) ||
    'from-black/40 via-black/50 to-black/75';
  const fallbackGradient = FALLBACK_GRADIENTS[categoryId] || 'from-slate-600 to-slate-900';

  const hasExplicitPosition = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div
      className={`${hasExplicitPosition ? '' : 'relative'} overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      {categoryId === 'agradecimiento' ? (
        <MorningGardenArtwork backgroundId={backgroundId} />
      ) : imageSrc && !imgError ? (
        <img
          src={imageSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-b ${fallbackGradient}`} />
      )}

      <div
        className={`absolute inset-0 bg-gradient-to-b ${overlayClass} ${
          highContrast ? 'opacity-95' : 'opacity-85'
        }`}
      />
      {highContrast && <div className="absolute inset-0 bg-black/35" />}
    </div>
  );
};

const MorningGardenArtwork: React.FC<{ backgroundId?: string }> = ({ backgroundId }) => {
  const isGolden = backgroundId === 'agradecimiento_dorado';
  const isMorning = backgroundId === 'agradecimiento_manana';
  const skyTop = isGolden ? '#FCE8BA' : isMorning ? '#FAF4E1' : '#FDF6E4';
  const skyMid = isGolden ? '#EDD08E' : isMorning ? '#E8ECD7' : '#EFE5C8';
  const hillBack = isGolden ? '#95AE7A' : '#A4BE96';
  const hillFront = isGolden ? '#6F8D60' : '#76976E';

  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="55%" stopColor={skyMid} />
          <stop offset="100%" stopColor="#D3E0CB" />
        </linearGradient>
        <radialGradient id="morningSun" cx="76%" cy="18%" r="42%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#F5CE73" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F5CE73" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="800" fill="url(#gardenSky)" />
      <rect width="600" height="800" fill="url(#morningSun)" />
      <path
        d="M0 570 Q160 510 340 565 T600 540 L600 800 L0 800 Z"
        fill={hillBack}
        opacity="0.72"
      />
      <path
        d="M0 645 Q210 595 420 645 T600 625 L600 800 L0 800 Z"
        fill={hillFront}
        opacity="0.85"
      />
      <path
        d="M84 615 C64 530 112 440 172 402 C148 470 128 545 112 618 Z"
        fill="#5D7D57"
        opacity="0.55"
      />
      <path
        d="M142 622 C158 552 196 492 246 468 C216 520 186 575 166 625 Z"
        fill="#769A6B"
        opacity="0.45"
      />
      <path
        d="M495 628 C520 548 486 468 428 428 C450 492 466 560 474 632 Z"
        fill="#698B5F"
        opacity="0.48"
      />
    </svg>
  );
};

export const APP_ICON_SRC = '/assets/aistudio/Un_Respiro_en_el_Jard_n_Zen_f1991245.png';

export const UnRespiroLogo: React.FC<{ className?: string }> = ({ className = 'h-16 w-16 rounded-2xl' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-[#2F5E5B] text-white flex items-center justify-center font-display font-semibold ${className}`}
        role="img"
        aria-label="Icono de Un Respiro"
      >
        UR
      </div>
    );
  }

  return (
    <img
      src={APP_ICON_SRC}
      alt="Icono de Un Respiro"
      onError={() => setFailed(true)}
      className={`object-cover select-none ${className}`}
    />
  );
};
