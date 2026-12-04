import React, { useState } from 'react';
import { shehnaiPlayer } from '../audio/shehnaiPlayer';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaCorner,
  AlponaMandala,
  BonediArchBackdrop,
  BoronKuloMotif,
  OrnamentalDivider,
  PaanSupariMotif,
  ShankhaPalaMotif,
  ZariBorderStrip,
} from './BengaliMotifs';

interface EnvelopeOpenerProps {
  onOpened: () => void;
}

export const EnvelopeOpener: React.FC<EnvelopeOpenerProps> = ({ onOpened }) => {
  const [stage, setStage] = useState<'closed' | 'opening' | 'fading'>('closed');

  const handleOpen = () => {
    if (stage !== 'closed') return;
    shehnaiPlayer.start();
    setStage('opening');
    window.setTimeout(() => {
      setStage('fading');
    }, 1150);
    window.setTimeout(() => {
      onOpened();
    }, 1900);
  };

  const isOpening = stage !== 'closed';
  const isFading = stage === 'fading';

  return (
    <main
      className={`envelope-stage-exit relative min-h-dvh w-full bg-royal-silk flex flex-col items-center justify-center px-4 py-8 sm:px-6 overflow-hidden select-none ${
        isFading ? 'is-fading' : ''
      }`}
    >
      {/* Outer Royal Ornamental Gold Frame */}
      <div
        className="pointer-events-none fixed inset-3 sm:inset-5 border border-[#D4AF5A]/35 rounded-sm"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-4 sm:inset-7 border border-[#D4AF5A]/20 rounded-sm"
        aria-hidden="true"
      />

      {/* Four Corner Alpona Flourishes */}
      <AlponaCorner
        position="tl"
        className="pointer-events-none fixed top-3 left-3 sm:top-5 sm:left-5 w-14 h-14 sm:w-20 sm:h-20 text-[#D9B45D]/70"
      />
      <AlponaCorner
        position="tr"
        className="pointer-events-none fixed top-3 right-3 sm:top-5 sm:right-5 w-14 h-14 sm:w-20 sm:h-20 text-[#D9B45D]/70"
      />
      <AlponaCorner
        position="bl"
        className="pointer-events-none fixed bottom-3 left-3 sm:bottom-5 sm:left-5 w-14 h-14 sm:w-20 sm:h-20 text-[#D9B45D]/70"
      />
      <AlponaCorner
        position="br"
        className="pointer-events-none fixed bottom-3 right-3 sm:bottom-5 sm:right-5 w-14 h-14 sm:w-20 sm:h-20 text-[#D9B45D]/70"
      />

      {/* Bonedi Bari Cusped Arch & Warm Golden Aura Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute w-[620px] h-[620px] rounded-full blur-3xl opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(229,195,108,0.28) 0%, rgba(138,20,46,0.22) 55%, transparent 75%)',
          }}
        />
        <BonediArchBackdrop className="w-[960px] max-w-[130vw] h-[720px] text-[#E5C36C] opacity-85" />
      </div>

      {/* Background Alpona Mandala Halo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <AlponaMandala className="w-[460px] h-[460px] sm:w-[660px] sm:h-[660px] text-[#E5C36C]" />
      </div>

      {/* Top Sacred Invocation above Envelope */}
      <div className="relative z-20 text-center mb-5 sm:mb-7 px-2">
        <div className="inline-flex items-center gap-3">
          <PaanSupariMotif className="hidden sm:block w-14 h-10 opacity-90" />
          <p className="text-gold-metallic text-base sm:text-xl font-semibold tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
            {INVITATION_DATA.invocation}
          </p>
          <BoronKuloMotif className="hidden sm:block w-14 h-11 opacity-90" />
        </div>
        <div className="mt-1.5">
          <OrnamentalDivider className="w-48 sm:w-64 mx-auto opacity-85" />
        </div>
      </div>

      {/* Interactive Luxury Envelope */}
      <div
        role="button"
        tabIndex={0}
        aria-label={INVITATION_DATA.envelopeButton}
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        className="envelope-perspective relative z-20 w-full max-w-[460px] cursor-pointer group focus:outline-none"
      >
        <div className="relative w-full min-h-[415px] sm:min-h-[445px] rounded-md shadow-[0_28px_70px_-14px_rgba(0,0,0,0.78)] transition-transform duration-500 group-hover:-translate-y-1">
          {/* Layer 1 (z-10): Envelope Back Interior */}
          <div
            className="absolute inset-0 z-10 rounded-md bg-gradient-to-b from-[#2A030B] via-[#3A0510] to-[#4A0817] border border-[#D4AF5A]/60"
            style={{ transform: 'translateZ(0px)' }}
          />

          {/* Layer 2 (z-20): Inner Ivory Card nestled INSIDE the envelope (between back & front V-pocket) */}
          <div
            className={`envelope-letter-peek absolute inset-x-4 sm:inset-x-6 top-6 bottom-6 rounded-sm bg-ivory-paper border-2 border-[#C89F45] shadow-[0_12px_35px_rgba(0,0,0,0.55)] flex flex-col items-center justify-start pt-5 px-4 text-center ${
              isOpening ? 'is-rising opacity-100' : 'opacity-0'
            }`}
          >
            <div className="pointer-events-none absolute inset-1.5 border border-[#C89F45]/50 rounded-sm" />
            <p className="relative z-10 text-xs sm:text-sm font-semibold text-[#741227]">
              {INVITATION_DATA.invocation}
            </p>
            <h2 className="relative z-10 mt-1 text-lg sm:text-xl font-bold text-[#4A0817]">
              {INVITATION_DATA.title}
            </h2>
            <OrnamentalDivider variant="maroon" className="w-40 mt-2 opacity-80" />
            <p className="relative z-10 mt-2 text-xs sm:text-sm font-medium text-[#3E1B22] leading-relaxed">
              {INVITATION_DATA.page1.greeting}
            </p>
            <p className="relative z-10 mt-1.5 text-[11px] sm:text-xs text-[#6D3B44] line-clamp-2 max-w-xs">
              {INVITATION_DATA.page1.paragraphs[0]}
            </p>
          </div>

          {/* Layer 3 (z-30): Envelope Front Pocket with V-notch cutout so card sits inside */}
          <div
            className="absolute inset-0 z-30 rounded-md overflow-hidden bg-gradient-to-br from-[#610D20] via-[#4C0817] to-[#36040F]"
            style={{
              transform: 'translateZ(4px)',
              clipPath: 'polygon(0 0, 50% 41%, 100% 0, 100% 100%, 0 100%)',
              boxShadow:
                'inset 0 0 0 6px rgba(212, 175, 90, 0.14), inset 0 1px 24px rgba(0,0,0,0.45)',
            }}
          >
            {/* Gold V-cutout Rim & Subtle Pocket Seam Lines */}
            <svg
              viewBox="0 0 460 445"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M1 1 L230 182 L459 1"
                fill="none"
                stroke="#E5C36C"
                strokeWidth="2.4"
                opacity="0.88"
              />
              <path
                d="M1 444 L178 216 M459 444 L282 216"
                fill="none"
                stroke="#D4AF5A"
                strokeWidth="0.9"
                strokeDasharray="4 4"
                opacity="0.38"
              />
              <path
                d="M1 1 V444 H459 V1"
                fill="none"
                stroke="#DFB95E"
                strokeWidth="2"
                opacity="0.7"
              />
            </svg>

            {/* Decorative Inner Gold Zari Border on Envelope Front */}
            <div className="pointer-events-none absolute inset-3 border border-[#DFB95E]/60 rounded-sm" />
            <ZariBorderStrip className="pointer-events-none absolute inset-x-3 bottom-3 h-4 text-[#E5C36C]/70" />
            <AlponaCorner
              position="bl"
              className="pointer-events-none absolute bottom-3 left-3 w-12 h-12 text-[#E5C36C]/75"
            />
            <AlponaCorner
              position="br"
              className="pointer-events-none absolute bottom-3 right-3 w-12 h-12 text-[#E5C36C]/75"
            />

            {/* Envelope Front Typography & Motif */}
            <div className="relative z-10 h-full flex flex-col items-center justify-end pb-6 sm:pb-8 pt-44 sm:pt-48 px-4 sm:px-6 text-center">
              <ShankhaPalaMotif className="w-32 h-14 sm:w-40 sm:h-16 mb-1.5 opacity-95" />

              <h1 className="text-gold-metallic text-[22px] sm:text-[28px] font-bold leading-snug tracking-wide">
                {INVITATION_DATA.title}
              </h1>

              <p className="mt-1 text-xs sm:text-sm text-[#F5E6BC]/90 tracking-wide">
                অনির্বাণ ও পাপিয়া
              </p>

              <div className="mt-4 sm:mt-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpen();
                  }}
                  disabled={isOpening}
                  className="gold-shimmer-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 sm:px-7 sm:py-3 text-sm sm:text-base font-bold text-[#2C050D] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.55)] border border-[#FFF2CC]/75 cursor-pointer disabled:opacity-80"
                >
                  <span>{INVITATION_DATA.envelopeButton}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Layer 4 (z-40 -> z-15 when open): Top 3D Animated Envelope Flap */}
          <div
            className={`envelope-flap absolute inset-x-0 top-0 h-[43%] pointer-events-none ${
              isOpening ? 'is-open' : ''
            }`}
          >
            <svg
              viewBox="0 0 460 190"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.48)]"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6E1125" />
                  <stop offset="100%" stopColor="#460715" />
                </linearGradient>
                <linearGradient id="flapGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5E6BC" />
                  <stop offset="50%" stopColor="#D4AF5A" />
                  <stop offset="100%" stopColor="#A67C24" />
                </linearGradient>
              </defs>
              <path
                d="M2 2 H458 L230 182 Z"
                fill="url(#flapGrad)"
                stroke="url(#flapGold)"
                strokeWidth="2"
              />
              <path
                d="M18 10 H442 L230 168 Z"
                fill="none"
                stroke="#E5C36C"
                strokeWidth="0.9"
                strokeDasharray="3 3"
                opacity="0.7"
              />
            </svg>

            {/* Flap Corner Alponas */}
            <AlponaCorner
              position="tl"
              className="absolute top-2.5 left-2.5 w-11 h-11 text-[#E5C36C]/70"
            />
            <AlponaCorner
              position="tr"
              className="absolute top-2.5 right-2.5 w-11 h-11 text-[#E5C36C]/70"
            />

            {/* Central Embossed Gold Alpona Seal */}
            <div
              className={`envelope-seal absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/3 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-gradient-to-br from-[#F6E4AC] via-[#CFA242] to-[#986B17] border-2 border-[#FFF3D1] shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center ${
                isOpening ? 'is-broken' : ''
              }`}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#5B0A1B]/45 flex items-center justify-center">
                <AlponaMandala className="w-10 h-10 sm:w-11 sm:h-11 text-[#4B0715]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Helper Text */}
      <p className="relative z-20 mt-6 text-xs sm:text-sm text-[#F5E6BC]/75 tracking-wide text-center">
        খামে স্পর্শ করুন অথবা উপরের বোতামে ক্লিক করুন
      </p>
    </main>
  );
};

