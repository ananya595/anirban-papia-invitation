import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Traditional Bengali Alpona corner flourish (inspired by rice-paste kalka & lotus patterns)
 */
export const AlponaCorner: React.FC<
  MotifProps & { position?: 'tl' | 'tr' | 'bl' | 'br' }
> = ({ className = 'w-20 h-20 text-[#C89F45]', position = 'tl' }) => {
  const rotation =
    position === 'tr'
      ? 'scale(-1, 1)'
      : position === 'bl'
        ? 'scale(1, -1)'
        : position === 'br'
          ? 'scale(-1, -1)'
          : '';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      style={rotation ? { transform: rotation } : undefined}
    >
      {/* Outer framing L-filigree */}
      <path
        d="M8 104 V24 C8 14 14 8 24 8 H104"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15 94 V28 C15 20 20 15 28 15 H94"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 3"
        opacity="0.75"
      />
      {/* Traditional Kalka (Paisley) Curve */}
      <path
        d="M22 68 C22 40 40 22 68 22 C54 32 48 44 46 58 C44 44 34 36 22 68 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M20 46 C26 30 34 24 48 20"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Lotus Petal Corner Fan */}
      <path
        d="M15 15 C28 16 36 24 38 38 C24 36 16 28 15 15 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M15 15 C22 15 32 15 44 21 C34 26 24 27 15 15 Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.85"
      />
      <path
        d="M15 15 C15 22 15 32 21 44 C26 34 27 24 15 15 Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.85"
      />
      {/* Auspicious Alpona Dots */}
      <circle cx="52" cy="14" r="2" fill="currentColor" />
      <circle cx="62" cy="14" r="1.4" fill="currentColor" opacity="0.75" />
      <circle cx="72" cy="14" r="1.1" fill="currentColor" opacity="0.55" />
      <circle cx="14" cy="52" r="2" fill="currentColor" />
      <circle cx="14" cy="62" r="1.4" fill="currentColor" opacity="0.75" />
      <circle cx="14" cy="72" r="1.1" fill="currentColor" opacity="0.55" />
      <circle cx="42" cy="42" r="2.2" fill="currentColor" opacity="0.85" />
    </svg>
  );
};

/**
 * Large concentric Bengali Alpona Lotus Mandala
 */
export const AlponaMandala: React.FC<MotifProps> = ({
  className = 'w-72 h-72 text-[#D6B05A]',
}) => {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      <circle cx="120" cy="120" r="110" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.55" />
      <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />
      <circle cx="120" cy="120" r="52" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      <circle cx="120" cy="120" r="24" stroke="currentColor" strokeWidth="1" opacity="0.85" />

      {petals12.map((angle) => (
        <g key={`p12-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 26 C128 42 128 58 120 68 C112 58 112 42 120 26 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <circle cx="120" cy="18" r="2.2" fill="currentColor" opacity="0.7" />
        </g>
      ))}

      {petals8.map((angle) => (
        <g key={`p8-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 68 C129 80 129 90 120 96 C111 90 111 80 120 68 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <circle cx="120" cy="60" r="1.6" fill="currentColor" opacity="0.75" />
        </g>
      ))}

      <circle cx="120" cy="120" r="8" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
};

/**
 * Ornamental horizontal filigree divider with central lotus jewel
 */
export const OrnamentalDivider: React.FC<MotifProps & { variant?: 'gold' | 'maroon' }> = ({
  className = 'w-full max-w-md mx-auto',
  variant = 'gold',
}) => {
  const colorClass = variant === 'maroon' ? 'text-[#7A182E]' : 'text-[#C29638]';

  return (
    <div className={`flex items-center justify-center ${colorClass} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 44" fill="none" className="w-full h-8">
        {/* Left filigree lines */}
        <path d="M12 22 H152" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
        <path d="M40 17 H144" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
        <path d="M40 27 H144" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
        <circle cx="12" cy="22" r="2.2" fill="currentColor" opacity="0.75" />
        <circle cx="80" cy="22" r="1.8" fill="currentColor" opacity="0.55" />
        <path
          d="M148 22 C156 14 166 13 176 22 C166 31 156 30 148 22 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.14"
        />

        {/* Central Lotus Crest */}
        <g transform="translate(210 22)">
          <path
            d="M0 -15 C4.5 -8 4.5 -1 0 5 C-4.5 -1 -4.5 -8 0 -15 Z"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <path
            d="M-3 -11 C-10 -9 -13 -2 -6 4 C-3 1 -2 -5 -3 -11 Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <path
            d="M3 -11 C10 -9 13 -2 6 4 C3 1 2 -5 3 -11 Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <path
            d="M-7 -4 C-16 -4 -19 4 -10 8 C-5 7 -4 2 -7 -4 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <path
            d="M7 -4 C16 -4 19 4 10 8 C5 7 4 2 7 -4 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <ellipse cx="0" cy="10" rx="14" ry="1.8" fill="currentColor" opacity="0.7" />
        </g>

        {/* Right filigree lines */}
        <path
          d="M272 22 C264 14 254 13 244 22 C254 31 264 30 272 22 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path d="M268 22 H408" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
        <path d="M276 17 H380" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
        <path d="M276 27 H380" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
        <circle cx="340" cy="22" r="1.8" fill="currentColor" opacity="0.55" />
        <circle cx="408" cy="22" r="2.2" fill="currentColor" opacity="0.75" />
      </svg>
    </div>
  );
};

/**
 * Auspicious Bengali Shankha, Shakha-Pola & Lotus Illustration
 */
export const ShankhaPalaMotif: React.FC<MotifProps> = ({
  className = 'w-44 h-24',
}) => (
  <svg viewBox="0 0 260 110" fill="none" aria-hidden="true" className={className}>
    {/* Subtle Alpona Halo */}
    <ellipse
      cx="130"
      cy="58"
      rx="92"
      ry="38"
      stroke="#D4AE54"
      strokeWidth="0.9"
      strokeDasharray="3 4"
      opacity="0.55"
    />

    {/* Left: Conch Shell (Shankha) */}
    <g transform="translate(46 28)">
      <path
        d="M12 28 C12 12 28 4 44 10 C54 14 60 22 56 30 C52 38 36 42 20 38 C13 36 12 32 12 28 Z"
        fill="#FBF6EB"
        stroke="#C59B3B"
        strokeWidth="1.6"
      />
      <path d="M22 14 C28 20 30 30 25 38" stroke="#C59B3B" strokeWidth="1.1" opacity="0.75" />
      <path d="M32 11 C38 19 40 29 34 38" stroke="#C59B3B" strokeWidth="1.1" opacity="0.75" />
      <path d="M42 12 C48 18 49 27 44 35" stroke="#C59B3B" strokeWidth="1.1" opacity="0.75" />
      <path d="M56 26 C63 24 67 27 62 31 C58 34 53 33 50 31" fill="#F3E9D2" stroke="#C59B3B" strokeWidth="1.2" />
      <circle cx="16" cy="28" r="2.2" fill="#8C182F" opacity="0.65" />
    </g>

    {/* Center: Sacred Lotus & Vermilion Dot */}
    <g transform="translate(130 56)">
      <path
        d="M0 -30 C7 -18 7 -4 0 8 C-7 -4 -7 -18 0 -30 Z"
        fill="#D6B05A"
        stroke="#9A7222"
        strokeWidth="1.1"
      />
      <path
        d="M-5 -23 C-16 -20 -20 -6 -10 7 C-4 2 -3 -12 -5 -23 Z"
        fill="#E5C572"
        stroke="#9A7222"
        strokeWidth="1"
      />
      <path
        d="M5 -23 C16 -20 20 -6 10 7 C4 2 3 -12 5 -23 Z"
        fill="#E5C572"
        stroke="#9A7222"
        strokeWidth="1"
      />
      <path
        d="M-12 -11 C-26 -11 -29 3 -16 11 C-9 9 -8 0 -12 -11 Z"
        fill="#C99D3E"
        fillOpacity="0.85"
      />
      <path
        d="M12 -11 C26 -11 29 3 16 11 C9 9 8 0 12 -11 Z"
        fill="#C99D3E"
        fillOpacity="0.85"
      />
      <circle cx="0" cy="-35" r="3" fill="#B71C36" />
      <path d="M-24 14 Q0 22 24 14" stroke="#C59B3B" strokeWidth="1.3" strokeLinecap="round" />
    </g>

    {/* Right: Intertwined Shakha & Pola Bangles */}
    <g transform="translate(178 46)">
      <circle cx="14" cy="14" r="14" fill="none" stroke="#FBF6EB" strokeWidth="4.2" />
      <circle cx="14" cy="14" r="14" fill="none" stroke="#C59B3B" strokeWidth="1.1" />
      <circle cx="28" cy="16" r="14" fill="none" stroke="#9B142C" strokeWidth="4.2" />
      <circle cx="28" cy="16" r="14" fill="none" stroke="#E2BE68" strokeWidth="1" />
      <circle cx="21" cy="15" r="2" fill="#E5C572" />
    </g>
  </svg>
);

/**
 * Traditional Bengali Brass Mangal Pradip (Evening Ceremonial Lamp)
 */
export const MangalPradip: React.FC<MotifProps> = ({
  className = 'w-20 h-20',
}) => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
    {/* Soft Flame Glow */}
    <circle cx="50" cy="28" r="19" fill="#E8B94B" fillOpacity="0.18" />
    <circle cx="50" cy="28" r="12" fill="#F6D87B" fillOpacity="0.28" />
    {/* Flame */}
    <path
      d="M50 12 C56 22 57 32 50 38 C43 32 44 22 50 12 Z"
      fill="#F5A623"
      stroke="#FFE28A"
      strokeWidth="1"
    />
    <path
      d="M50 20 C53 25 53 31 50 35 C47 31 47 25 50 20 Z"
      fill="#FFF5CC"
    />
    {/* Brass Oil Bowl */}
    <path
      d="M22 44 C26 56 38 62 50 62 C62 62 74 56 78 44 C68 48 32 48 22 44 Z"
      fill="#C59B3B"
      stroke="#7E5B13"
      strokeWidth="1.2"
    />
    <path
      d="M18 42 Q50 50 82 42"
      stroke="#E5C572"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Stem & Base */}
    <path d="M46 62 L44 76 H56 L54 62 Z" fill="#B5892D" stroke="#7E5B13" strokeWidth="1" />
    <ellipse cx="50" cy="79" rx="18" ry="4.5" fill="#C59B3B" stroke="#7E5B13" strokeWidth="1.1" />
    {/* Alpona Base Dots */}
    <circle cx="28" cy="86" r="1.6" fill="#C59B3B" opacity="0.7" />
    <circle cx="50" cy="88" r="2" fill="#C59B3B" opacity="0.85" />
    <circle cx="72" cy="86" r="1.6" fill="#C59B3B" opacity="0.7" />
  </svg>
);

/**
 * Detailed Bengali Groom's Sholapith Topor (বরের টোপর)
 */
export const BorToporMotif: React.FC<MotifProps> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 88 88" fill="none" aria-hidden="true" className={className}>
    {/* Conical Shola Crown */}
    <path
      d="M44 8 C48 24 58 38 66 64 H22 C30 38 40 24 44 8 Z"
      fill="#FFFBF0"
      stroke="#C59B3B"
      strokeWidth="1.6"
    />
    {/* Shola Lotus Spire */}
    <circle cx="44" cy="7" r="3" fill="#E5C36C" stroke="#9A7222" strokeWidth="0.9" />
    <path d="M44 14 V52" stroke="#E5C36C" strokeWidth="0.9" strokeDasharray="2 2" />
    {/* Intricate Gold Zari Kalka Band */}
    <path
      d="M25 53 Q44 46 63 53 L66 64 Q44 70 22 64 Z"
      fill="#F4E2B3"
      stroke="#B88C2E"
      strokeWidth="1.3"
    />
    <path d="M27 59 Q44 54 61 59" stroke="#8F142B" strokeWidth="1.4" />
    {/* Zari Diamonds & Sindoor Dots */}
    <circle cx="34" cy="58" r="1.6" fill="#B71C36" />
    <circle cx="44" cy="57" r="2" fill="#B71C36" />
    <circle cx="54" cy="58" r="1.6" fill="#B71C36" />
    {/* Delicate Jhalor (Hanging Shola Tassels) */}
    {[25, 31, 37, 44, 51, 57, 63].map((x, i) => (
      <g key={x}>
        <line
          x1={x}
          y1="66"
          x2={x}
          y2={i % 2 === 0 ? 74 : 72}
          stroke="#C59B3B"
          strokeWidth="1"
        />
        <circle
          cx={x}
          cy={i % 2 === 0 ? 75.5 : 73.5}
          r="1.4"
          fill="#FFF8E6"
          stroke="#C59B3B"
          strokeWidth="0.8"
        />
      </g>
    ))}
  </svg>
);

/**
 * Detailed Bengali Bride's Sholapith Mukut (কনের মুকুট)
 */
export const BouMukutMotif: React.FC<MotifProps> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 88 88" fill="none" aria-hidden="true" className={className}>
    {/* Scalloped Sholapith Floral Tiara Base */}
    <path
      d="M16 60 C18 42 26 30 34 26 C37 18 41 14 44 12 C47 14 51 18 54 26 C62 30 70 42 72 60 Q44 68 16 60 Z"
      fill="#FFFBF0"
      stroke="#C59B3B"
      strokeWidth="1.6"
    />
    {/* Floral Shola Petals along Crown */}
    <path
      d="M44 16 C48 24 48 34 44 40 C40 34 40 24 44 16 Z"
      fill="#F5E4B8"
      stroke="#B88C2E"
      strokeWidth="1"
    />
    <path
      d="M32 28 C36 33 38 40 34 46 C28 42 28 34 32 28 Z"
      fill="#F5E4B8"
      stroke="#B88C2E"
      strokeWidth="0.9"
    />
    <path
      d="M56 28 C52 33 50 40 54 46 C60 42 60 34 56 28 Z"
      fill="#F5E4B8"
      stroke="#B88C2E"
      strokeWidth="0.9"
    />
    {/* Gold Zari Band & Crimson Sindoor Forehead Jewel */}
    <path
      d="M17 55 Q44 62 71 55"
      stroke="#8F142B"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M19 51 Q44 57 69 51" stroke="#C59B3B" strokeWidth="1.2" />
    <circle cx="44" cy="44" r="3.4" fill="#B71C36" stroke="#E5C36C" strokeWidth="1" />
    <circle cx="30" cy="49" r="1.7" fill="#C59B3B" />
    <circle cx="58" cy="49" r="1.7" fill="#C59B3B" />
    {/* Pearl Droplets */}
    {[22, 30, 38, 44, 50, 58, 66].map((x) => (
      <circle
        key={x}
        cx={x}
        cy={x === 44 ? 66 : 64}
        r="1.4"
        fill="#FFFDF6"
        stroke="#C59B3B"
        strokeWidth="0.8"
      />
    ))}
  </svg>
);

/**
 * Traditional Bengali Boron Kulo (বরণ কুলো) with Pradip, Dhan-Durba & Sindoor
 */
export const BoronKuloMotif: React.FC<MotifProps> = ({
  className = 'w-28 h-24',
}) => (
  <svg viewBox="0 0 150 120" fill="none" aria-hidden="true" className={className}>
    {/* Woven Bamboo Winnowing Tray (Kulo) */}
    <path
      d="M28 84 L20 34 C20 22 44 16 75 16 C106 16 130 22 130 34 L122 84 C118 98 100 106 75 106 C50 106 32 98 28 84 Z"
      fill="#EDD49B"
      stroke="#9E7121"
      strokeWidth="1.8"
    />
    {/* Crimson & Gold Alpona Painted Rim on Kulo */}
    <path
      d="M32 82 L25 36 C25 27 46 22 75 22 C104 22 125 27 125 36 L118 82 C114 93 98 100 75 100 C52 100 36 93 32 82 Z"
      fill="#FBF3DF"
      stroke="#9B142C"
      strokeWidth="2.2"
    />
    <path
      d="M36 78 L30 39 C30 31 48 27 75 27 C102 27 120 31 120 39 L114 78 C110 88 96 94 75 94 C54 94 40 88 36 78 Z"
      fill="none"
      stroke="#C59B3B"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    {/* Woven Bamboo Crosshatch Subtle Lines */}
    <path d="M40 54 H110 M38 64 H112 M42 74 H108" stroke="#D4B26B" strokeWidth="0.6" opacity="0.55" />

    {/* Green Durva Grass & Golden Dhan (Paddy) Sheaves on Left */}
    <g transform="translate(46 58)">
      <path d="M0 16 Q-8 0 -12 -14" stroke="#2D6A3E" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 16 Q-2 -2 -3 -16" stroke="#3C8750" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M5 16 Q10 0 13 -12" stroke="#C59B3B" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="12" cy="-9" rx="2" ry="3.5" fill="#D8AA40" transform="rotate(20 12 -9)" />
      <ellipse cx="9" cy="-3" rx="2" ry="3.5" fill="#D8AA40" transform="rotate(15 9 -3)" />
    </g>

    {/* Center Brass Pradip (Oil Lamp) */}
    <g transform="translate(75 56)">
      <circle cx="0" cy="-14" r="9" fill="#F5C758" fillOpacity="0.28" />
      <path d="M0 -22 C4 -16 4 -10 0 -6 C-4 -10 -4 -16 0 -22 Z" fill="#F5A623" />
      <path d="M0 -17 C2 -14 2 -10 0 -8 C-2 -10 -2 -14 0 -17 Z" fill="#FFF7D4" />
      <path d="M-12 -2 C-9 6 9 6 12 -2 Q0 2 -12 -2 Z" fill="#C59B3B" stroke="#7E5B13" strokeWidth="1" />
      <ellipse cx="0" cy="8" rx="7" ry="2" fill="#B5892D" />
    </g>

    {/* Right: Sindoor Kouto (Vermilion Bowl) & Swastik-free Alpona Dots */}
    <g transform="translate(101 66)">
      <path d="M-9 0 C-9 7 9 7 9 0 Z" fill="#B88C2E" stroke="#7E5B13" strokeWidth="1" />
      <ellipse cx="0" cy="0" rx="9" ry="3.2" fill="#B71C36" stroke="#E5C36C" strokeWidth="0.9" />
    </g>

    {/* Auspicious Red Sindoor Dots on Tray */}
    <circle cx="75" cy="83" r="2.2" fill="#B71C36" />
    <circle cx="62" cy="81" r="1.4" fill="#B71C36" opacity="0.8" />
    <circle cx="88" cy="81" r="1.4" fill="#B71C36" opacity="0.8" />
  </svg>
);

/**
 * Traditional Bengali Paan & Supari (পান ও সুপারি) Auspicious Motif
 */
export const PaanSupariMotif: React.FC<MotifProps> = ({
  className = 'w-28 h-20',
}) => (
  <svg viewBox="0 0 150 100" fill="none" aria-hidden="true" className={className}>
    {/* Back Left Betel Leaf (Paan Pata) */}
    <g transform="translate(52 48) rotate(-22)">
      <path
        d="M0 -30 C16 -22 24 -4 18 14 C13 24 4 30 0 34 C-4 30 -13 24 -18 14 C-24 -4 -16 -22 0 -30 Z"
        fill="#2E6F3E"
        stroke="#C59B3B"
        strokeWidth="1.2"
      />
      <path d="M0 -24 V36" stroke="#7EC289" strokeWidth="1" opacity="0.7" />
      <path d="M0 -12 L-10 -2 M0 -2 L-12 8 M0 -12 L10 -2 M0 -2 L12 8" stroke="#7EC289" strokeWidth="0.8" opacity="0.6" />
    </g>

    {/* Front Right Betel Leaf (Paan Pata) */}
    <g transform="translate(88 48) rotate(22)">
      <path
        d="M0 -30 C16 -22 24 -4 18 14 C13 24 4 30 0 34 C-4 30 -13 24 -18 14 C-24 -4 -16 -22 0 -30 Z"
        fill="#39834B"
        stroke="#D4AF5A"
        strokeWidth="1.2"
      />
      <path d="M0 -24 V36" stroke="#8FD19B" strokeWidth="1" opacity="0.75" />
      <path d="M0 -12 L-10 -2 M0 -2 L-12 8 M0 -12 L10 -2 M0 -2 L12 8" stroke="#8FD19B" strokeWidth="0.8" opacity="0.65" />
    </g>

    {/* Pair of Whole Supari (Betel Nuts) at Center */}
    <g transform="translate(65 66) rotate(-14)">
      <ellipse cx="0" cy="0" rx="8.5" ry="10.5" fill="#9E6334" stroke="#E5C36C" strokeWidth="1.1" />
      <path d="M-4 -6 Q0 0 -3 7 M1 -7 Q4 0 2 7" stroke="#6E3E19" strokeWidth="0.9" opacity="0.75" />
    </g>
    <g transform="translate(82 68) rotate(16)">
      <ellipse cx="0" cy="0" rx="8" ry="10" fill="#B0723F" stroke="#E5C36C" strokeWidth="1.1" />
      <path d="M-3 -6 Q0 0 -2 6 M2 -6 Q4 0 2 6" stroke="#6E3E19" strokeWidth="0.9" opacity="0.75" />
    </g>

    {/* Auspicious Sindoor Dot */}
    <circle cx="74" cy="48" r="3" fill="#B71C36" stroke="#F6E8C3" strokeWidth="0.8" />
  </svg>
);

/**
 * Banarasi Gold Zari Embroidery Border Strip (জরি পাড়)
 */
export const ZariBorderStrip: React.FC<MotifProps> = ({
  className = 'w-full h-5 text-[#D8B256]',
}) => (
  <svg
    viewBox="0 0 600 24"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <line x1="0" y1="2" x2="600" y2="2" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
    <line x1="0" y1="22" x2="600" y2="22" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
    {Array.from({ length: 25 }, (_, i) => i * 24 + 12).map((cx) => (
      <g key={cx}>
        <path
          d={`M${cx - 10} 12 L${cx} 5 L${cx + 10} 12 L${cx} 19 Z`}
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <circle cx={cx} cy="12" r="1.8" fill="currentColor" opacity="0.9" />
        <circle cx={cx - 12} cy="12" r="1.1" fill="currentColor" opacity="0.6" />
      </g>
    ))}
  </svg>
);

/**
 * Traditional Bengali Topor & Mukut Wedding Crest for Couple Section
 */
export const ToporWeddingCrest: React.FC<MotifProps> = ({
  className = 'w-44 h-20',
}) => (
  <svg viewBox="0 0 220 96" fill="none" aria-hidden="true" className={className}>
    {/* Groom's Topor (left) */}
    <g transform="translate(22 4)">
      <path
        d="M36 8 C40 22 48 34 54 58 H18 C24 34 32 22 36 8 Z"
        fill="#FFFBF0"
        stroke="#C59B3B"
        strokeWidth="1.5"
      />
      <circle cx="36" cy="7" r="2.6" fill="#E5C36C" stroke="#9A7222" strokeWidth="0.9" />
      <path d="M20 50 Q36 45 52 50 L54 58 Q36 63 18 58 Z" fill="#F4E2B3" stroke="#B88C2E" strokeWidth="1.1" />
      <path d="M22 54 Q36 50 50 54" stroke="#8F142B" strokeWidth="1.2" />
      {[22, 29, 36, 43, 50].map((x) => (
        <circle key={x} cx={x} cy="64" r="1.2" fill="#FFFDF6" stroke="#C59B3B" strokeWidth="0.8" />
      ))}
    </g>

    {/* Connecting Auspicious Zari Knot */}
    <g transform="translate(110 46)">
      <path d="M-26 0 H-10" stroke="#C59B3B" strokeWidth="1.3" />
      <path d="M10 0 H26" stroke="#C59B3B" strokeWidth="1.3" />
      <circle cx="0" cy="0" r="8.5" fill="#6D1025" stroke="#E5C36C" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="3.2" fill="#F6E8C3" />
    </g>

    {/* Bride's Mukut (right) */}
    <g transform="translate(128 8)">
      <path
        d="M12 52 C14 36 21 26 28 22 C31 15 34 12 36 10 C38 12 41 15 44 22 C51 26 58 36 60 52 Q36 60 12 52 Z"
        fill="#FFFBF0"
        stroke="#C59B3B"
        strokeWidth="1.5"
      />
      <path d="M36 14 C39 21 39 29 36 35 C33 29 33 21 36 14 Z" fill="#F5E4B8" stroke="#B88C2E" strokeWidth="0.9" />
      <path d="M13 48 Q36 55 59 48" stroke="#8F142B" strokeWidth="1.8" />
      <circle cx="36" cy="39" r="2.8" fill="#B71C36" stroke="#E5C36C" strokeWidth="0.9" />
      {[18, 27, 36, 45, 54].map((x) => (
        <circle key={x} cx={x} cy={x === 36 ? 58 : 56} r="1.2" fill="#FFFDF6" stroke="#C59B3B" strokeWidth="0.8" />
      ))}
    </g>
  </svg>
);

/**
 * Traditional Bengali Bonedi Bari Architectural Cusped Arch (Khilan) & Hanging Toran Festoon
 */
export const BonediArchBackdrop: React.FC<MotifProps> = ({
  className = 'w-full h-full text-[#E5C36C]',
}) => (
  <svg
    viewBox="0 0 900 700"
    fill="none"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
    className={className}
  >
    {/* Grand Bonedi Bari Cusped (Multi-foil) Arch */}
    <path
      d="M90 690 V280 C90 195 140 155 185 148 C215 110 270 105 315 115 C355 72 415 58 450 38 C485 58 545 72 585 115 C630 105 685 110 715 148 C760 155 810 195 810 280 V690"
      stroke="currentColor"
      strokeWidth="1.4"
      opacity="0.32"
    />
    <path
      d="M112 690 V288 C112 212 158 175 200 168 C228 134 278 128 322 138 C360 98 415 84 450 66 C485 84 540 98 578 138 C622 128 672 134 700 168 C742 175 788 212 788 288 V690"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="4 4"
      opacity="0.25"
    />
    {/* Hanging Pearl / Lotus Toran Swags */}
    <path
      d="M185 148 Q250 185 315 115 M315 115 Q382 148 450 38 M450 38 Q518 148 585 115 M585 115 Q650 185 715 148"
      stroke="currentColor"
      strokeWidth="0.85"
      opacity="0.28"
    />
    {/* Hanging Chandelier / Lamp Drops */}
    {[250, 382, 450, 518, 650].map((cx, idx) => (
      <g key={cx} opacity={idx === 2 ? 0.38 : 0.25}>
        <line
          x1={cx}
          y1={idx === 2 ? 38 : idx === 1 || idx === 3 ? 124 : 164}
          x2={cx}
          y2={idx === 2 ? 82 : idx === 1 || idx === 3 ? 156 : 196}
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle
          cx={cx}
          cy={idx === 2 ? 86 : idx === 1 || idx === 3 ? 160 : 200}
          r={idx === 2 ? 4 : 2.8}
          fill="currentColor"
        />
      </g>
    ))}
  </svg>
);


