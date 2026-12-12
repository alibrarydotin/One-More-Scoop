import type { MenuItem } from '../types/store';
import { SafeImage } from './BrandMark';

interface MenuMediaProps {
  item: MenuItem;
  className?: string;
}

function DishSvgIllustration({ item }: { item: MenuItem }) {
  const art = item.artwork ?? {
    bgFrom: '#F9F3EB',
    bgTo: '#F4DED5',
    accent: '#5C2E14',
    secondary: '#E86A82',
    motif: 'scoop',
    note: item.categoryLabel,
  };

  const uid = item.id.replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <div
      className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center p-4 select-none"
      style={{
        background: `radial-gradient(circle at 30% 20%, #FFFFFF 0%, ${art.bgFrom} 42%, ${art.bgTo} 100%)`,
      }}
      role="img"
      aria-label={item.name}
    >
      {/* Ambient studio lighting & tabletop warmth */}
      <div
        className="w-48 h-48 rounded-full opacity-25 blur-2xl absolute -top-12 -right-10 pointer-events-none"
        style={{ backgroundColor: art.secondary }}
      />
      <div
        className="w-44 h-44 rounded-full opacity-20 blur-xl absolute -bottom-14 -left-10 pointer-events-none"
        style={{ backgroundColor: art.accent }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#411902]/10 to-transparent pointer-events-none" />

      <svg
        viewBox="0 0 220 160"
        className="w-44 h-32 relative z-10 drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`bowl-${uid}`} cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F9F3EB" />
            <stop offset="100%" stopColor="#DFCEC2" />
          </radialGradient>
          <radialGradient id={`main-${uid}`} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="45%" stopColor={art.accent} />
            <stop offset="100%" stopColor="#261004" stopOpacity="0.88" />
          </radialGradient>
          <radialGradient id={`sec-${uid}`} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="50%" stopColor={art.secondary} />
            <stop offset="100%" stopColor={art.accent} />
          </radialGradient>
          <linearGradient id={`cup-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#EAE0D5" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {art.motif === 'scoop' && (
          <>
            <ellipse cx="110" cy="134" rx="68" ry="12" fill="#411902" fillOpacity="0.16" />
            <ellipse cx="110" cy="126" rx="64" ry="14" fill={`url(#bowl-${uid})`} stroke="#D7C2B9" strokeWidth="1.5" />
            <path d="M56 96C56 116 79 128 110 128C141 128 164 116 164 96H56Z" fill={`url(#bowl-${uid})`} stroke="#5C2E14" strokeWidth="1.8" />
            {/* Crisp waffle wafer fan */}
            <path d="M132 52L162 42L172 86L136 90Z" fill="#DFAA68" stroke="#9C5D24" strokeWidth="1.4" />
            <path d="M138 56L164 78M144 49L168 68M136 72L165 56M145 84L168 68" stroke="#9C5D24" strokeOpacity="0.45" strokeWidth="1.2" />
            {/* Layered gelato scoops */}
            <circle cx="88" cy="84" r="28" fill={art.secondary} />
            <circle cx="88" cy="84" r="28" fill={`url(#sec-${uid})`} fillOpacity="0.7" />
            <circle cx="130" cy="85" r="26" fill={art.accent} />
            <circle cx="130" cy="85" r="26" fill={`url(#main-${uid})`} fillOpacity="0.65" />
            <circle cx="109" cy="58" r="29" fill={art.accent} />
            <circle cx="109" cy="58" r="29" fill={`url(#main-${uid})`} fillOpacity="0.72" />
            {/* Creamy texture highlights & garnish */}
            <path d="M92 43C99 35 113 34 122 40" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
            <path d="M72 74C76 68 83 66 89 68" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
            <path d="M98 48C107 58 118 50 126 62" stroke={art.secondary} strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.75" />
            <circle cx="109" cy="27" r="6" fill={art.secondary} />
            <circle cx="107" cy="25" r="2" fill="#FFFFFF" fillOpacity="0.7" />
            <circle cx="96" cy="56" r="2.2" fill="#FFFDF9" fillOpacity="0.85" />
            <circle cx="121" cy="64" r="2.5" fill="#411902" fillOpacity="0.45" />
            <circle cx="82" cy="89" r="2" fill="#FFFDF9" fillOpacity="0.8" />
          </>
        )}

        {art.motif === 'coffee' && (
          <>
            <ellipse cx="110" cy="142" rx="46" ry="9" fill="#411902" fillOpacity="0.18" />
            {/* Brass straw */}
            <path d="M132 14L116 56" stroke="#B6803C" strokeWidth="4.5" strokeLinecap="round" />
            {/* Fluted glass silhouette */}
            <path d="M76 46H144L135 132C134.4 137 130 140 125 140H95C90 140 85.6 137 85 132L76 46Z" fill={`url(#cup-${uid})`} stroke="#411902" strokeWidth="1.8" />
            {/* Iced coffee body + caramel swirl */}
            <path d="M80 62H140L132 130C131.6 133.5 128.5 136 125 136H95C91.5 136 88.4 133.5 88 130L80 62Z" fill={art.accent} />
            <path d="M82 78C96 68 114 89 138 74L135 104C118 115 98 94 85 106L82 78Z" fill={art.secondary} fillOpacity="0.65" />
            {/* Ice cubes */}
            <rect x="92" y="68" width="14" height="13" rx="3" transform="rotate(-12 92 68)" fill="#FFFFFF" fillOpacity="0.28" stroke="#FFFFFF" strokeOpacity="0.45" />
            <rect x="113" y="72" width="13" height="12" rx="3" transform="rotate(14 113 72)" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeOpacity="0.4" />
            {/* Fluted vertical highlights */}
            <path d="M91 58L96 132M110 58V134M129 58L124 132" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
            {/* Whipped cold foam dome */}
            <path d="M77 48C77 32 92 25 110 25C128 25 143 32 143 48C143 56 128 60 110 60C92 60 77 56 77 48Z" fill="#FFFDF9" stroke="#D7C2B9" strokeWidth="1.4" />
            <path d="M89 41C98 34 111 45 123 36C128 33 133 38 136 42" stroke={art.accent} strokeWidth="3" strokeLinecap="round" />
            <circle cx="104" cy="36" r="2" fill="#411902" fillOpacity="0.5" />
            <circle cx="117" cy="34" r="1.8" fill="#411902" fillOpacity="0.5" />
          </>
        )}

        {art.motif === 'pasta' && (
          <>
            <ellipse cx="110" cy="134" rx="78" ry="14" fill="#411902" fillOpacity="0.16" />
            <ellipse cx="110" cy="116" rx="74" ry="22" fill={`url(#bowl-${uid})`} stroke="#D7C2B9" strokeWidth="1.5" />
            <path d="M40 94C40 120 71 136 110 136C149 136 180 120 180 94H40Z" fill={`url(#bowl-${uid})`} stroke="#411902" strokeWidth="1.8" />
            {/* Sauce bed */}
            <ellipse cx="110" cy="92" rx="60" ry="20" fill={art.accent} />
            {/* Layered pasta ribbons & penne shapes */}
            <path d="M62 91C75 76 94 82 106 89C118 96 138 94 154 84" stroke={art.secondary} strokeWidth="8" strokeLinecap="round" />
            <path d="M70 100C85 88 103 102 122 93C134 87 146 93 153 98" stroke="#FFF4DF" strokeWidth="6" strokeLinecap="round" />
            <path d="M78 82C92 75 110 73 128 80C136 83 143 81 148 79" stroke="#F8E2B0" strokeWidth="5.5" strokeLinecap="round" />
            {/* Cherry tomatoes, olives & herb garnish */}
            <circle cx="88" cy="84" r="7" fill="#C93B2B" />
            <circle cx="86" cy="82" r="2" fill="#FFFFFF" fillOpacity="0.55" />
            <circle cx="132" cy="88" r="6.5" fill="#D94B2B" />
            <circle cx="130" cy="86" r="1.8" fill="#FFFFFF" fillOpacity="0.55" />
            <ellipse cx="111" cy="79" rx="6" ry="3.5" transform="rotate(-22 111 79)" fill="#2D6A3E" />
            <ellipse cx="119" cy="94" rx="5.5" ry="3" transform="rotate(28 119 94)" fill="#2D6A3E" />
            <circle cx="99" cy="95" r="3" fill="#2A2421" />
            <circle cx="141" cy="82" r="2.8" fill="#2A2421" />
            {/* Rising subtle steam wisps */}
            <path d="M94 56C91 46 99 38 95 28" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M122 52C125 42 117 34 121 24" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {art.motif === 'cake' && (
          <>
            <ellipse cx="110" cy="136" rx="64" ry="12" fill="#411902" fillOpacity="0.17" />
            <ellipse cx="110" cy="126" rx="58" ry="13" fill={`url(#bowl-${uid})`} stroke="#D7C2B9" strokeWidth="1.5" />
            {/* Frosted cake body */}
            <rect x="64" y="54" width="92" height="68" rx="10" fill={art.accent} stroke="#411902" strokeWidth="1.8" />
            <rect x="64" y="54" width="92" height="68" rx="10" fill={`url(#main-${uid})`} fillOpacity="0.35" />
            {/* Sponge & cream layers */}
            <path d="M65 80H155" stroke={art.secondary} strokeWidth="9" />
            <path d="M65 102H155" stroke="#FFFDF9" strokeWidth="6" />
            {/* Glossy top icing drip */}
            <path d="M64 58C71 69 78 58 86 67C94 76 101 57 110 66C119 75 127 58 135 67C142 74 149 62 156 58V54C156 50 152 46 146 46H74C68 46 64 50 64 54V58Z" fill="#FFFDF9" />
            {/* Berries / rosettes on crown */}
            <circle cx="92" cy="43" r="8" fill={art.secondary} />
            <circle cx="110" cy="39" r="9.5" fill={art.secondary} />
            <circle cx="128" cy="43" r="8" fill={art.secondary} />
            <circle cx="107" cy="36" r="2.8" fill="#FFFFFF" fillOpacity="0.6" />
            <circle cx="89" cy="40" r="2.2" fill="#FFFFFF" fillOpacity="0.55" />
            <ellipse cx="118" cy="34" rx="5" ry="2.8" transform="rotate(-25 118 34)" fill="#2D6A3E" />
          </>
        )}

        {art.motif === 'waffle' && (
          <>
            <ellipse cx="110" cy="134" rx="70" ry="13" fill="#411902" fillOpacity="0.16" />
            <ellipse cx="110" cy="122" rx="66" ry="16" fill={`url(#bowl-${uid})`} stroke="#D7C2B9" strokeWidth="1.5" />
            {/* Golden crisp Belgian waffle */}
            <rect x="62" y="74" width="96" height="38" rx="8" fill="#D48C46" stroke="#5C2E14" strokeWidth="1.8" />
            <rect x="68" y="80" width="84" height="26" rx="4" fill={art.accent} fillOpacity="0.82" />
            <path d="M74 89H146M74 98H146M86 78V108M102 78V108M118 78V108M134 78V108" stroke="#411902" strokeOpacity="0.32" strokeWidth="2.4" />
            {/* Topped cream/gelato scoop & glossy sauce */}
            <circle cx="110" cy="58" r="22" fill="#FFFDF9" stroke="#D7C2B9" strokeWidth="1.5" />
            <path d="M90 54C99 45 121 45 130 56C125 67 115 64 110 76C104 64 95 66 90 54Z" fill={art.secondary} />
            <path d="M84 82C96 92 104 78 116 90C125 99 135 84 144 92" stroke={art.secondary} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="110" cy="34" r="5" fill="#C93B2B" />
          </>
        )}
      </svg>

      <div className="relative z-10 mt-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#D7C2B9]/60 shadow-xs flex items-center gap-1.5 max-w-full">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: art.accent }}
        />
        <span className="font-label text-[11px] font-semibold text-[#411902] truncate">
          {art.note}
        </span>
      </div>
    </div>
  );
}

export function MenuMedia({ item, className = 'w-full h-full object-cover' }: MenuMediaProps) {
  if (item.image) {
    return <SafeImage src={item.image} alt={item.name} className={className} />;
  }
  return <DishSvgIllustration item={item} />;
}
