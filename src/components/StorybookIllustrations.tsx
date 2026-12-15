import React from 'react';

export type VisualIllustrationType =
  | 'airplane'
  | 'ant'
  | 'apple'
  | 'bag'
  | 'ball'
  | 'balloon'
  | 'banana'
  | 'basket'
  | 'bear'
  | 'bee'
  | 'bird'
  | 'boat'
  | 'book'
  | 'brick'
  | 'bull'
  | 'butterfly'
  | 'cake'
  | 'camel'
  | 'car'
  | 'cart'
  | 'cat'
  | 'clock'
  | 'cloud'
  | 'coconut'
  | 'coin'
  | 'conch'
  | 'cow'
  | 'crow'
  | 'crown'
  | 'datefruit'
  | 'deer'
  | 'dog'
  | 'door'
  | 'dragonfly'
  | 'drum'
  | 'duck'
  | 'eagle'
  | 'egg'
  | 'ektara'
  | 'elephant'
  | 'fish'
  | 'flower'
  | 'flute'
  | 'fox'
  | 'frame'
  | 'frog'
  | 'giraffe'
  | 'glasses'
  | 'goat'
  | 'grapes'
  | 'guava'
  | 'guitar'
  | 'hand'
  | 'hat'
  | 'heart'
  | 'hexagon'
  | 'horse'
  | 'house'
  | 'icecream'
  | 'igloo'
  | 'island'
  | 'jeep'
  | 'jellyfish'
  | 'jug'
  | 'kangaroo'
  | 'key'
  | 'kite'
  | 'lamp'
  | 'lantern'
  | 'leaf'
  | 'lemon'
  | 'lion'
  | 'lock'
  | 'magic'
  | 'mango'
  | 'medicine'
  | 'mirror'
  | 'monkey'
  | 'moon'
  | 'mouse'
  | 'nest'
  | 'net'
  | 'notebook'
  | 'nut'
  | 'octopus'
  | 'orange'
  | 'owl'
  | 'papaya'
  | 'parrot'
  | 'peacock'
  | 'penguin'
  | 'pineapple'
  | 'plate'
  | 'pomegranate'
  | 'python'
  | 'quail'
  | 'quilt'
  | 'rabbit'
  | 'rainbow'
  | 'river'
  | 'rocket'
  | 'scarf'
  | 'sheep'
  | 'shield'
  | 'ship'
  | 'shirt'
  | 'shrimp'
  | 'snail'
  | 'spider'
  | 'star'
  | 'sun'
  | 'swan'
  | 'swing'
  | 'tiger'
  | 'tomato'
  | 'top'
  | 'train'
  | 'treasure'
  | 'tree'
  | 'umbrella'
  | 'unicorn'
  | 'urn'
  | 'van'
  | 'vase'
  | 'violin'
  | 'watch'
  | 'waterlily'
  | 'watermelon'
  | 'wave'
  | 'whale'
  | 'wheat'
  | 'wool'
  | 'xylophone'
  | 'yak'
  | 'yam'
  | 'yoyo'
  | 'zebra'
  | 'zipper';

interface IllustrationProps {
  type: VisualIllustrationType;
  textColor: string;
}

export const StorybookIllustration: React.FC<IllustrationProps> = ({
  type,
  textColor,
}) => {
  const stroke = textColor;

  switch (type) {
    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 24c0-9 7-14 14-14" stroke="#5C4033" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M52 21c8-10 22-8 23 2-8 6-17 4-23-2z" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <path d="M50 28c-16-6-31 6-31 25 0 20 14 35 25 35 4 0 5-2 6-2s2 2 6 2c11 0 25-15 25-35 0-19-15-31-31-25z" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <path d="M32 42c-2 6-2 12 1 18" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ant':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 42L24 28M44 40L38 24" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M46 60l-12 16M54 60l0 18M62 60l12 16M44 56l-16 8M64 56l16 8" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="68" cy="56" rx="14" ry="11" fill="#B91C1C" stroke={stroke} strokeWidth="2.8" />
          <circle cx="50" cy="54" r="9" fill="#DC2626" stroke={stroke} strokeWidth="2.8" />
          <circle cx="34" cy="48" r="10" fill="#EF4444" stroke={stroke} strokeWidth="2.8" />
          <circle cx="31" cy="46" r="2.2" fill="#FFF" />
          <circle cx="31" cy="46" r="1" fill="#111" />
        </svg>
      );
    case 'airplane':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M16 56l16-14h16l14-24h10l-6 24h18l6 10-6 10H66l6 24H62L48 62H32L16 56z" fill="#38BDF8" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="48" cy="52" r="3.5" fill="#FEF08A" stroke={stroke} strokeWidth="1.5" />
          <circle cx="60" cy="52" r="3.5" fill="#FEF08A" stroke={stroke} strokeWidth="1.5" />
          <circle cx="72" cy="52" r="3.5" fill="#FEF08A" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="35" fill="#FBBF24" stroke={stroke} strokeWidth="3" />
          <path d="M22 28c14 14 14 30 0 44" stroke="#EF4444" strokeWidth="6" fill="none" />
          <path d="M78 28c-14 14-14 30 0 44" stroke="#3B82F6" strokeWidth="6" fill="none" />
          <circle cx="50" cy="50" r="35" fill="none" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="32" cy="38" rx="18" ry="16" fill="#F472B6" stroke={stroke} strokeWidth="2.8" />
          <ellipse cx="68" cy="38" rx="18" ry="16" fill="#F472B6" stroke={stroke} strokeWidth="2.8" />
          <ellipse cx="34" cy="64" rx="14" ry="14" fill="#FBBF24" stroke={stroke} strokeWidth="2.8" />
          <ellipse cx="66" cy="64" rx="14" ry="14" fill="#FBBF24" stroke={stroke} strokeWidth="2.8" />
          <rect x="46" y="28" width="8" height="46" rx="4" fill="#4C1D95" stroke={stroke} strokeWidth="2.5" />
          <path d="M48 28c-4-10-10-12-12-10M52 28c4-10 10-12 12-10" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M24 68c18 14 48 6 58-28 2-6-3-10-7-6-10 22-30 28-47 22-5-2-9 8-4 12z" fill="#FACC15" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M74 32l5-6" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M24 42l-4-22 18 12M76 42l4-22-18 12" fill="#FDBA74" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="56" r="27" fill="#FED7AA" stroke={stroke} strokeWidth="3" />
          <circle cx="40" cy="52" r="3.5" fill={stroke} />
          <circle cx="60" cy="52" r="3.5" fill={stroke} />
          <polygon points="50,58 46,63 54,63" fill="#FB7185" />
          <path d="M44 67c3 4 9 4 12 0" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M16 56h14M16 64h14M70 56h14M70 64h14" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 50l10-18h36l10 18H22z" fill="#93C5FD" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <rect x="14" y="50" width="72" height="20" rx="8" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <circle cx="30" cy="72" r="10" fill="#334155" stroke={stroke} strokeWidth="3" />
          <circle cx="30" cy="72" r="4" fill="#CBD5E1" />
          <circle cx="70" cy="72" r="10" fill="#334155" stroke={stroke} strokeWidth="3" />
          <circle cx="70" cy="72" r="4" fill="#CBD5E1" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="47" y="22" width="6" height="16" fill="#FBBF24" stroke={stroke} strokeWidth="2" />
          <path d="M50 10c4 5 4 9 0 11-4-2-4-6 0-11z" fill="#F97316" />
          <rect x="24" y="38" width="52" height="18" rx="6" fill="#FBCFE8" stroke={stroke} strokeWidth="3" />
          <rect x="18" y="54" width="64" height="24" rx="6" fill="#F472B6" stroke={stroke} strokeWidth="3" />
          <path d="M20 56c8 6 14 0 20 5s14 0 20 5 14 0 20 0" stroke="#FFF" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="22" cy="52" rx="10" ry="20" transform="rotate(14 22 52)" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <ellipse cx="78" cy="52" rx="10" ry="20" transform="rotate(-14 78 52)" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="54" r="26" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="64" rx="14" ry="11" fill="#FEF3C7" />
          <circle cx="40" cy="48" r="3.5" fill={stroke} />
          <circle cx="60" cy="48" r="3.5" fill={stroke} />
          <ellipse cx="50" cy="59" rx="5" ry="3.5" fill={stroke} />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="54" cy="62" rx="26" ry="18" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <circle cx="36" cy="38" r="15" fill="#FDE047" stroke={stroke} strokeWidth="3" />
          <path d="M22 38l-12 4 12 5z" fill="#F97316" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="33" cy="35" r="2.8" fill={stroke} />
          <path d="M46 58c8-4 18 0 22 8" stroke="#EAB308" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'drum':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 40v30c0 8 56 8 56 0V40" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="40" rx="28" ry="11" fill="#FEF3C7" stroke={stroke} strokeWidth="3" />
          <path d="M24 46l13 24 13-22 13 22 13-24" stroke="#FBBF24" strokeWidth="3" fill="none" strokeLinejoin="round" />
          <line x1="30" y1="22" x2="46" y2="38" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <line x1="70" y1="22" x2="54" y2="38" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="24" cy="52" rx="16" ry="22" fill="#93C5FD" stroke={stroke} strokeWidth="3" />
          <ellipse cx="76" cy="52" rx="16" ry="22" fill="#93C5FD" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="50" r="24" fill="#BFDBFE" stroke={stroke} strokeWidth="3" />
          <path d="M46 54c0 16 14 22 18 14 3-5-4-8-7-4" stroke={stroke} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M46 54c0 16 14 22 18 14 3-5-4-8-7-4" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="44" r="3.5" fill={stroke} />
          <circle cx="60" cy="44" r="3.5" fill={stroke} />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 16c-18 0-28 24-28 42 0 16 12 26 28 26s28-10 28-26c0-18-10-42-28-42z" fill="#FEF3C7" stroke={stroke} strokeWidth="3" />
          <circle cx="41" cy="36" r="4" fill="#FDE68A" />
        </svg>
      );
    case 'eagle':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M12 44c14-12 28-10 38 2 10-12 24-14 38-2-10 12-20 14-30 14H42c-10 0-20-2-30-14z" fill="#78350F" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="42" r="13" fill="#FFFBEB" stroke={stroke} strokeWidth="3" />
          <path d="M46 44l4 8 4-8z" fill="#F59E0B" stroke={stroke} strokeWidth="2" />
          <circle cx="45" cy="39" r="2.2" fill={stroke} />
          <circle cx="55" cy="39" r="2.2" fill={stroke} />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="74,50 92,34 92,66" fill="#F97316" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="46" cy="50" rx="30" ry="20" fill="#38BDF8" stroke={stroke} strokeWidth="3" />
          <circle cx="30" cy="46" r="4" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
          <circle cx="29" cy="46" r="1.8" fill={stroke} />
          <path d="M46 36c4 8 4 20 0 28" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="34" cy="34" r="11" fill="#4ADE80" stroke={stroke} strokeWidth="3" />
          <circle cx="66" cy="34" r="11" fill="#4ADE80" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="58" rx="30" ry="22" fill="#22C55E" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="64" rx="18" ry="12" fill="#BBF7D0" />
          <circle cx="34" cy="34" r="4" fill="#FFF" />
          <circle cx="34" cy="34" r="2" fill={stroke} />
          <circle cx="66" cy="34" r="4" fill="#FFF" />
          <circle cx="66" cy="34" r="2" fill={stroke} />
          <path d="M36 56c8 7 20 7 28 0" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="50" y1="54" x2="50" y2="90" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx="50" cy="28" r="11" fill="#F472B6" stroke={stroke} strokeWidth="2.5" transform={`rotate(${deg} 50 44)`} />
          ))}
          <circle cx="50" cy="44" r="10" fill="#FACC15" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'grapes':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 14v12" stroke="#5C4033" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 20c8-6 18-4 18 4-7 4-14 2-18-4z" fill="#22C55E" stroke={stroke} strokeWidth="2" />
          {[[36,36],[50,36],[64,36],[42,50],[58,50],[50,64],[50,78]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="10" fill="#9333EA" stroke={stroke} strokeWidth="2.5" />
          ))}
        </svg>
      );
    case 'giraffe':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="42" y="34" width="16" height="52" rx="8" fill="#FBBF24" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="28" r="14" fill="#FCD34D" stroke={stroke} strokeWidth="3" />
          <line x1="44" y1="10" x2="44" y2="18" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="56" y1="10" x2="56" y2="18" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="10" r="3" fill="#92400E" />
          <circle cx="56" cy="10" r="3" fill="#92400E" />
          <circle cx="45" cy="26" r="2.5" fill={stroke} />
          <circle cx="55" cy="26" r="2.5" fill={stroke} />
          <circle cx="48" cy="52" r="4" fill="#B45309" />
          <circle cx="52" cy="68" r="4" fill="#B45309" />
        </svg>
      );
    case 'guitar':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="46" y="14" width="8" height="36" rx="3" fill="#78350F" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="54" r="15" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="70" r="20" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="62" r="7" fill="#451A03" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M28 62V36c0-10 44-10 44 0v26H28z" fill="#3B82F6" stroke={stroke} strokeWidth="3" />
          <rect x="28" y="50" width="44" height="9" fill="#EF4444" stroke={stroke} strokeWidth="2" />
          <ellipse cx="50" cy="64" rx="38" ry="10" fill="#60A5FA" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,16 14,48 86,48" fill="#EF4444" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <rect x="24" y="48" width="52" height="36" rx="3" fill="#FEF3C7" stroke={stroke} strokeWidth="3" />
          <rect x="42" y="58" width="16" height="26" rx="2" fill="#92400E" stroke={stroke} strokeWidth="2.5" />
          <rect x="29" y="55" width="9" height="9" fill="#93C5FD" stroke={stroke} strokeWidth="2" />
          <rect x="62" y="55" width="9" height="9" fill="#93C5FD" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'bee':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="42" cy="30" rx="12" ry="16" transform="rotate(-20 42 30)" fill="#E0F2FE" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="58" cy="30" rx="12" ry="16" transform="rotate(20 58 30)" fill="#E0F2FE" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="50" cy="58" rx="26" ry="18" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <line x1="42" y1="41" x2="42" y2="75" stroke="#1C1917" strokeWidth="6" />
          <line x1="56" y1="41" x2="56" y2="75" stroke="#1C1917" strokeWidth="6" />
          <circle cx="32" cy="54" r="3" fill="#1C1917" />
        </svg>
      );
    case 'icecream':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="34,50 66,50 50,88" fill="#F59E0B" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="38" cy="42" r="14" fill="#F472B6" stroke={stroke} strokeWidth="3" />
          <circle cx="62" cy="42" r="14" fill="#A7F3D0" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="30" r="15" fill="#FEF08A" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="14" r="5" fill="#EF4444" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'igloo':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M16 74c0-26 15-44 34-44s34 18 34 44H16z" fill="#E0F2FE" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 74V56c0-8 24-8 24 0v18H38z" fill="#38BDF8" stroke={stroke} strokeWidth="3" />
          <line x1="22" y1="54" x2="78" y2="54" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="28" y1="42" x2="72" y2="42" stroke="#7DD3FC" strokeWidth="2.5" />
        </svg>
      );
    case 'island':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M12 74h76c-8-14-20-18-38-18s-30 4-38 18z" fill="#FBBF24" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 58c-2-14 0-24 6-34" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M58 24c-12-6-22 0-24 8 10-2 16 0 24-8zM58 24c12-6 22 0 24 8-10-2-16 0-24-8z" fill="#22C55E" stroke={stroke} strokeWidth="2" />
          <path d="M10 80c12-4 20 4 32 0s20 4 32 0 10 2 16 0" stroke="#0284C7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'jug':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M64 36c14 0 16 26 2 28" stroke={stroke} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M34 26h28l-4 14c8 10 10 28 2 40H36c-8-12-6-30 2-40l-4-14z" fill="#38BDF8" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'jellyfish':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 50c0-20 12-32 28-32s28 12 28 32H22z" fill="#E879F9" stroke={stroke} strokeWidth="3" />
          <path d="M30 50c-4 14 4 24 0 34M44 50c4 14-4 24 0 34M56 50c-4 14 4 24 0 34M70 50c4 14-4 24 0 34" stroke="#C026D3" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="38" r="3" fill={stroke} />
          <circle cx="60" cy="38" r="3" fill={stroke} />
        </svg>
      );
    case 'jeep':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="20" y="34" width="52" height="32" rx="4" fill="#22C55E" stroke={stroke} strokeWidth="3" />
          <rect x="46" y="38" width="22" height="14" fill="#BAE6FD" stroke={stroke} strokeWidth="2" />
          <rect x="72" y="48" width="12" height="18" rx="3" fill="#16A34A" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="70" r="10" fill="#1E293B" stroke={stroke} strokeWidth="3" />
          <circle cx="68" cy="70" r="10" fill="#1E293B" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 74c2 10 12 12 18 18" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <polygon points="50,14 78,44 50,74 22,44" fill="#FB7185" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="50,14 78,44 50,44" fill="#FBBF24" />
          <polygon points="22,44 50,44 50,74" fill="#38BDF8" />
          <line x1="50" y1="14" x2="50" y2="74" stroke={stroke} strokeWidth="2" />
          <line x1="22" y1="44" x2="78" y2="44" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'kangaroo':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 76c8 0 14-8 18-16" stroke="#B45309" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="52" cy="58" rx="18" ry="22" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <circle cx="56" cy="30" r="11" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <ellipse cx="52" cy="18" rx="4" ry="9" fill="#F59E0B" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="60" cy="18" rx="4" ry="9" fill="#F59E0B" stroke={stroke} strokeWidth="2.5" />
          <circle cx="60" cy="29" r="2.2" fill={stroke} />
          <path d="M44 62c4 10 16 10 18 0" fill="#FEF3C7" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="34" cy="50" r="16" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <circle cx="34" cy="50" r="6" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <path d="M50 50h34v12h-8v-6h-8v8h-8V50z" fill="#FACC15" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'lion':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="52" r="32" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="52" r="22" fill="#FCD34D" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="48" r="3" fill={stroke} />
          <circle cx="58" cy="48" r="3" fill={stroke} />
          <polygon points="50,55 46,60 54,60" fill="#92400E" />
          <path d="M44 65c3 3 9 3 12 0" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 76c4-34 26-54 58-54-4 34-26 54-58 54z" fill="#22C55E" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 80l50-50" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'lamp':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="32,24 68,24 78,52 22,52" fill="#FDE047" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <rect x="46" y="52" width="8" height="24" fill="#94A3B8" stroke={stroke} strokeWidth="2.5" />
          <rect x="34" y="76" width="32" height="8" rx="4" fill="#64748B" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M62 18c-20 4-32 24-26 44 5 17 22 27 40 23-15-4-25-18-24-34 1-14 10-27 24-31-4-2-9-3-14-2z" fill="#FDE047" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="75,28 77,33 82,33 78,36 79,41 75,38 71,41 72,36 68,33 73,33" fill="#F59E0B" />
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M56 16c2-5 7-8 12-7" stroke="#5C4033" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M56 18c-9-9-22-6-23 3 8 5 17 4 23-3z" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <path d="M57 22c18 4 26 22 20 42-6 19-25 27-39 21-12-5-16-19-11-31 5-13 14-35 30-32z" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <path d="M62 34c3 7 3 15 0 22" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'monkey':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="22" cy="48" r="10" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <circle cx="78" cy="48" r="10" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="50" r="24" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="58" rx="16" ry="12" fill="#FDE68A" />
          <circle cx="42" cy="46" r="3" fill={stroke} />
          <circle cx="58" cy="46" r="3" fill={stroke} />
          <path d="M42 60c5 5 11 5 16 0" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'nest':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="42" cy="46" rx="9" ry="12" fill="#93C5FD" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="58" cy="46" rx="9" ry="12" fill="#FDE047" stroke={stroke} strokeWidth="2.5" />
          <path d="M18 52c0 22 64 22 64 0H18z" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <path d="M22 60h56M28 67h44" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'net':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M24 28h52l-8 40H32l-8-40z" fill="#E0F2FE" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 28l4 40M50 28v40M64 28l-4 40M26 42h48M29 56h42" stroke="#38BDF8" strokeWidth="2.5" />
          <line x1="24" y1="28" x2="14" y2="82" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'nut':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M28 46c0 22 12 34 22 38 10-4 22-16 22-38H28z" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <path d="M22 46c0-16 12-24 28-24s28 8 28 24H22z" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <line x1="50" y1="14" x2="50" y2="22" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="54" r="30" fill="#FB923C" stroke={stroke} strokeWidth="3" />
          <path d="M50 24c4-8 14-10 18-4-6 5-12 6-18 4z" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <circle cx="38" cy="44" r="2.5" fill="#FED7AA" />
          <circle cx="44" cy="38" r="2" fill="#FED7AA" />
        </svg>
      );
    case 'owl':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="56" rx="28" ry="30" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <circle cx="38" cy="44" r="11" fill="#FFFBEB" stroke={stroke} strokeWidth="2.5" />
          <circle cx="62" cy="44" r="11" fill="#FFFBEB" stroke={stroke} strokeWidth="2.5" />
          <circle cx="38" cy="44" r="4.5" fill={stroke} />
          <circle cx="62" cy="44" r="4.5" fill={stroke} />
          <polygon points="50,50 45,58 55,58" fill="#F59E0B" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'octopus':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="42" r="24" fill="#EC4899" stroke={stroke} strokeWidth="3" />
          <path d="M28 58c-8 12-4 24 4 24M40 62c-4 14 2 22 6 22M60 62c4 14-2 22-6 22M72 58c8 12 4 24-4 24" stroke="#DB2777" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="41" cy="42" r="3.5" fill="#FFF" />
          <circle cx="41" cy="42" r="1.8" fill={stroke} />
          <circle cx="59" cy="42" r="3.5" fill="#FFF" />
          <circle cx="59" cy="42" r="1.8" fill={stroke} />
        </svg>
      );
    case 'parrot':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="48" cy="56" rx="22" ry="26" fill="#4ADE80" stroke={stroke} strokeWidth="3" />
          <ellipse cx="58" cy="60" rx="12" ry="16" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <path d="M28 44l-12 6 12 6z" fill="#F59E0B" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="3.5" fill={stroke} />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="54" rx="25" ry="30" fill="#1E293B" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="60" rx="16" ry="22" fill="#FFF" />
          <circle cx="42" cy="42" r="3" fill={stroke} />
          <circle cx="58" cy="42" r="3" fill={stroke} />
          <polygon points="50,48 44,54 56,54" fill="#F97316" />
          <ellipse cx="38" cy="84" rx="8" ry="4" fill="#F97316" />
          <ellipse cx="62" cy="84" rx="8" ry="4" fill="#F97316" />
        </svg>
      );
    case 'pineapple':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 32L42 12l8 16 8-16 6 20H36z" fill="#22C55E" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="50" cy="58" rx="22" ry="26" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <path d="M34 46l32 24M66 46L34 70" stroke="#CA8A04" strokeWidth="2.5" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="18,70 18,32 36,50 50,24 64,50 82,32 82,70" fill="#FACC15" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="54" r="5" fill="#EF4444" />
          <circle cx="32" cy="58" r="4" fill="#3B82F6" />
          <circle cx="68" cy="58" r="4" fill="#10B981" />
        </svg>
      );
    case 'quilt':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="20" y="20" width="60" height="60" rx="6" fill="#FBCFE8" stroke={stroke} strokeWidth="3" />
          <rect x="20" y="20" width="30" height="30" fill="#93C5FD" stroke={stroke} strokeWidth="2" />
          <rect x="50" y="50" width="30" height="30" fill="#FDE047" stroke={stroke} strokeWidth="2" />
          <rect x="50" y="20" width="30" height="30" fill="#A7F3D0" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'quail':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="54" cy="58" rx="24" ry="18" fill="#A8A29E" stroke={stroke} strokeWidth="3" />
          <circle cx="36" cy="40" r="12" fill="#78716C" stroke={stroke} strokeWidth="3" />
          <path d="M36 28c0-8 8-12 10-8" stroke={stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="24,40 16,44 24,47" fill="#F59E0B" />
          <circle cx="33" cy="38" r="2.2" fill="#FFF" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="38" cy="26" rx="8" ry="18" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <ellipse cx="62" cy="26" rx="8" ry="18" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <ellipse cx="38" cy="26" rx="4" ry="12" fill="#FBCFE8" />
          <ellipse cx="62" cy="26" rx="4" ry="12" fill="#FBCFE8" />
          <circle cx="50" cy="58" r="24" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="54" r="3" fill={stroke} />
          <circle cx="58" cy="54" r="3" fill={stroke} />
          <polygon points="50,60 46,65 54,65" fill="#F472B6" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M14 70a36 36 0 0 1 72 0" stroke="#EF4444" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M22 70a28 28 0 0 1 56 0" stroke="#F59E0B" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M30 70a20 20 0 0 1 40 0" stroke="#22C55E" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M38 70a12 12 0 0 1 24 0" stroke="#3B82F6" strokeWidth="7" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="34,64 20,76 34,76" fill="#EF4444" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="66,64 80,76 66,76" fill="#EF4444" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M50 14c16 16 18 40 14 58H36c-4-18-2-42 14-58z" fill="#E2E8F0" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="44" r="8" fill="#38BDF8" stroke={stroke} strokeWidth="2.5" />
          <polygon points="44,72 56,72 50,88" fill="#F59E0B" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1="50" y1="12" x2="50" y2="22" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="22" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <circle cx="43" cy="47" r="2.5" fill={stroke} />
          <circle cx="57" cy="47" r="2.5" fill={stroke} />
          <path d="M43 56c4 4 10 4 14 0" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 14l10.5 21.4 23.6 3.4-17.1 16.6 4 23.5L50 67.8 29 78.9l4-23.5-17.1-16.6 23.6-3.4L50 14z" fill="#FACC15" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="43" cy="46" r="2.8" fill={stroke} />
          <circle cx="57" cy="46" r="2.8" fill={stroke} />
          <path d="M44 54c3 3.5 9 3.5 12 0" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ship':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="34" y="32" width="32" height="22" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <rect x="44" y="20" width="12" height="12" fill="#EF4444" stroke={stroke} strokeWidth="2.5" />
          <path d="M14 54h72l-10 22H24L14 54z" fill="#2563EB" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M12 82c12-4 20 4 32 0s20 4 32 0 8 2 12 0" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="43" y="56" width="14" height="30" rx="3" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="36" r="22" fill="#22C55E" stroke={stroke} strokeWidth="3" />
          <circle cx="34" cy="46" r="15" fill="#16A34A" stroke={stroke} strokeWidth="3" />
          <circle cx="66" cy="46" r="15" fill="#16A34A" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'tiger':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="28" cy="30" r="10" fill="#FB923C" stroke={stroke} strokeWidth="3" />
          <circle cx="72" cy="30" r="10" fill="#FB923C" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="54" r="28" fill="#FDBA74" stroke={stroke} strokeWidth="3" />
          <path d="M44 28l6 10 6-10M24 50l10 4M76 50l-10 4" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="50" cy="64" rx="13" ry="10" fill="#FFFBEB" />
          <circle cx="40" cy="48" r="3.5" fill={stroke} />
          <circle cx="60" cy="48" r="3.5" fill={stroke} />
          <polygon points="50,57 45,62 55,62" fill="#EA580C" />
        </svg>
      );
    case 'train':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="24" y="28" width="24" height="36" rx="4" fill="#3B82F6" stroke={stroke} strokeWidth="3" />
          <rect x="48" y="42" width="32" height="22" rx="4" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <rect x="64" y="28" width="10" height="14" fill="#475569" stroke={stroke} strokeWidth="2.5" />
          <circle cx="34" cy="70" r="8" fill="#1E293B" stroke={stroke} strokeWidth="2.5" />
          <circle cx="56" cy="70" r="8" fill="#1E293B" stroke={stroke} strokeWidth="2.5" />
          <circle cx="74" cy="70" r="8" fill="#1E293B" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 52v28c0 6-9 6-9 0" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M16 52c0-20 15-34 34-34s34 14 34 34H16z" fill="#8B5CF6" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 52c0-20 6-34 14-34s14 14 14 34H36z" fill="#EC4899" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'unicorn':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="56,30 70,12 64,34" fill="#FACC15" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 78V48c0-14 12-22 26-22 10 0 22 8 22 20 0 8-10 12-18 12v20H26z" fill="#FFF" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 40c-6 4-6 14 0 20" stroke="#F472B6" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="56" cy="40" r="2.8" fill={stroke} />
        </svg>
      );
    case 'urn':
    case 'vase':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M38 24h24l-4 12c14 10 14 34 0 46H42c-14-12-14-36 0-46l-4-12z" fill="#F59E0B" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M34 56h32" stroke="#FEF3C7" strokeWidth="4" />
        </svg>
      );
    case 'violin':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="46" y="14" width="8" height="32" rx="3" fill="#451A03" stroke={stroke} strokeWidth="2" />
          <circle cx="50" cy="52" r="14" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="68" r="18" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <line x1="20" y1="74" x2="80" y2="42" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'van':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M16 34h48l16 18v18H16V34z" fill="#FBBF24" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="50,38 62,38 72,50 50,50" fill="#BAE6FD" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="72" r="9" fill="#1E293B" stroke={stroke} strokeWidth="2.5" />
          <circle cx="68" cy="72" r="9" fill="#1E293B" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M18 58c0-18 14-28 36-28 18 0 28 10 28 24 0 14-12 22-32 22-18 0-32-6-32-18z" fill="#38BDF8" stroke={stroke} strokeWidth="3" />
          <polygon points="80,54 94,42 90,62" fill="#0284C7" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="52" r="3" fill={stroke} />
          <path d="M44 26c-4-10-12-10-12-4M46 26c4-10 12-10 12-4" stroke="#7DD3FC" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'watch':
    case 'clock':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="40" y="10" width="20" height="80" rx="4" fill="#92400E" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="50" r="24" fill="#FFFBEB" stroke={stroke} strokeWidth="3" />
          <line x1="50" y1="50" x2="50" y2="34" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="50" x2="62" y2="54" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M14 44c0 24 16 38 36 38s36-14 36-38H14z" fill="#16A34A" stroke={stroke} strokeWidth="3" />
          <path d="M22 44c0 18 12 30 28 30s28-12 28-30H22z" fill="#EF4444" stroke={stroke} strokeWidth="2" />
          <circle cx="40" cy="54" r="2.2" fill={stroke} />
          <circle cx="50" cy="62" r="2.2" fill={stroke} />
          <circle cx="60" cy="54" r="2.2" fill={stroke} />
        </svg>
      );
    case 'xylophone':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="16" y="24" width="12" height="52" rx="4" fill="#EF4444" stroke={stroke} strokeWidth="2.5" />
          <rect x="31" y="28" width="12" height="44" rx="4" fill="#F59E0B" stroke={stroke} strokeWidth="2.5" />
          <rect x="46" y="32" width="12" height="36" rx="4" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <rect x="61" y="36" width="12" height="28" rx="4" fill="#3B82F6" stroke={stroke} strokeWidth="2.5" />
          <rect x="76" y="40" width="10" height="20" rx="4" fill="#8B5CF6" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'yak':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M26 30c-10-10-6-18 2-14M74 30c10-10 6-18-2-14" stroke="#FEF3C7" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="56" rx="28" ry="22" fill="#451A03" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="44" r="16" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <circle cx="44" cy="42" r="2.5" fill="#FFF" />
          <circle cx="56" cy="42" r="2.5" fill="#FFF" />
        </svg>
      );
    case 'yoyo':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="50" y1="12" x2="50" y2="38" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="58" r="24" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="58" r="12" fill="#FACC15" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'zebra':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="54" r="26" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <path d="M32 36l10 12M68 36l-10 12M26 52h12M74 52H62" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="42" cy="48" r="3" fill={stroke} />
          <circle cx="58" cy="48" r="3" fill={stroke} />
          <ellipse cx="50" cy="64" rx="12" ry="8" fill="#CBD5E1" />
        </svg>
      );
    case 'zipper':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="44" y="16" width="12" height="68" rx="4" fill="#E2E8F0" stroke={stroke} strokeWidth="3" />
          <path d="M44 26h12M44 36h12M44 46h12M44 66h12" stroke={stroke} strokeWidth="2.5" />
          <rect x="40" y="48" width="20" height="14" rx="3" fill="#F59E0B" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 68c0-18 16-22 28-14 12 8 28 4 28-12 0-14-14-20-26-16" stroke="#16A34A" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M22 68c0-18 16-22 28-14 12 8 28 4 28-12 0-14-14-20-26-16" stroke="#86EFAC" strokeWidth="4" strokeDasharray="6 8" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="26" r="10" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <circle cx="47" cy="24" r="2" fill={stroke} />
          <path d="M42 30l-8 4" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'horse':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 78V48c0-16 10-26 24-26 10 0 18 10 18 22 0 10-8 14-16 14v20H36z" fill="#92400E" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 32c-8 6-8 18 0 24" stroke="#451A03" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="62" cy="36" r="2.8" fill="#FFF" />
        </svg>
      );
    case 'camel':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M20 64c0-14 8-28 20-28 10 0 14 14 24 14h10c4-14 4-24 10-24s10 6 6 12c-4 6-6 20-6 26v16h-8V64H34v16h-8V64h-6z" fill="#D97706" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="84" cy="32" r="2" fill={stroke} />
        </svg>
      );
    case 'mouse':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="36" cy="34" r="11" fill="#94A3B8" stroke={stroke} strokeWidth="3" />
          <circle cx="64" cy="34" r="11" fill="#94A3B8" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="56" r="22" fill="#CBD5E1" stroke={stroke} strokeWidth="3" />
          <circle cx="43" cy="52" r="2.8" fill={stroke} />
          <circle cx="57" cy="52" r="2.8" fill={stroke} />
          <circle cx="50" cy="60" r="4" fill="#F472B6" />
        </svg>
      );
    case 'brick':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="18" y="34" width="64" height="34" rx="4" fill="#DC2626" stroke={stroke} strokeWidth="3" />
          <line x1="18" y1="51" x2="82" y2="51" stroke="#FCA5A5" strokeWidth="2.5" />
          <line x1="50" y1="34" x2="50" y2="51" stroke="#FCA5A5" strokeWidth="2.5" />
          <line x1="34" y1="51" x2="34" y2="68" stroke="#FCA5A5" strokeWidth="2.5" />
          <line x1="66" y1="51" x2="66" y2="68" stroke="#FCA5A5" strokeWidth="2.5" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M26 70h48c10 0 16-7 16-16 0-8-6-15-14-16-3-12-14-20-26-20-14 0-24 10-26 22-8 2-14 8-14 16 0 8 7 14 16 14z" fill="#E0F2FE" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'wool':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="52" r="28" fill="#F472B6" stroke={stroke} strokeWidth="3" />
          <path d="M28 44c14-10 30-10 44 0M26 58c16-8 32-8 48 0" stroke="#FBCFE8" strokeWidth="3.5" fill="none" />
          <path d="M72 68c10 4 14 12 8 16" stroke="#EC4899" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M12 62c12-22 30-24 44-8 10 10 22 10 32 0" stroke="#0284C7" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M12 76c14-14 28-14 42 0s24 14 34 0" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'spider':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="50" y1="12" x2="50" y2="38" stroke={stroke} strokeWidth="2" />
          <path d="M36 48l-20-8M36 56l-20 4M38 64l-18 14M64 48l20-8M64 56l20 4M62 64l18 14" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="56" r="16" fill="#334155" stroke={stroke} strokeWidth="3" />
          <circle cx="45" cy="54" r="2.5" fill="#FFF" />
          <circle cx="55" cy="54" r="2.5" fill="#FFF" />
        </svg>
      );
    case 'ektara':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="42" y1="18" x2="48" y2="78" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <line x1="58" y1="18" x2="52" y2="78" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="68" r="16" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <line x1="50" y1="18" x2="50" y2="68" stroke="#FFFBEB" strokeWidth="2" />
        </svg>
      );
    case 'treasure':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="20" y="42" width="60" height="36" rx="5" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <path d="M20 42c0-14 60-14 60 0H20z" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <rect x="44" y="40" width="12" height="14" rx="2" fill="#FACC15" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'yam':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="56" rx="30" ry="20" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <path d="M44 36c0-10 8-14 14-12" stroke="#22C55E" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="54" r="3" fill="#78350F" />
          <circle cx="58" cy="60" r="3" fill="#78350F" />
        </svg>
      );
    case 'medicine':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="38" y="20" width="24" height="10" rx="2" fill="#EF4444" stroke={stroke} strokeWidth="2.5" />
          <rect x="30" y="30" width="40" height="50" rx="6" fill="#E0F2FE" stroke={stroke} strokeWidth="3" />
          <path d="M50 44v20M40 54h20" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'cow':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="24" cy="40" rx="8" ry="5" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="76" cy="40" rx="8" ry="5" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="52" r="24" fill="#FFF" stroke={stroke} strokeWidth="3" />
          <circle cx="38" cy="40" r="6" fill="#1E293B" />
          <ellipse cx="50" cy="64" rx="16" ry="10" fill="#FBCFE8" stroke={stroke} strokeWidth="2.5" />
          <circle cx="43" cy="48" r="3" fill={stroke} />
          <circle cx="57" cy="48" r="3" fill={stroke} />
        </svg>
      );
    case 'crow':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="52" cy="56" rx="22" ry="20" fill="#1E293B" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="36" r="13" fill="#0F172A" stroke={stroke} strokeWidth="3" />
          <polygon points="30,36 16,42 30,45" fill="#475569" stroke={stroke} strokeWidth="2" />
          <circle cx="39" cy="34" r="2.2" fill="#FFF" />
        </svg>
      );
    case 'notebook':
    case 'book':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="24" y="18" width="52" height="64" rx="5" fill="#3B82F6" stroke={stroke} strokeWidth="3" />
          <rect x="34" y="30" width="32" height="16" rx="3" fill="#FEF3C7" stroke={stroke} strokeWidth="2" />
          <line x1="24" y1="26" x2="24" y2="74" stroke="#1E3A8A" strokeWidth="6" />
        </svg>
      );
    case 'datefruit':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="42" cy="56" rx="14" ry="20" transform="rotate(-15 42 56)" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <ellipse cx="62" cy="54" rx="14" ry="20" transform="rotate(15 62 54)" fill="#92400E" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'conch':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 60c0-20 16-32 36-32 14 0 24 10 24 22 0 14-14 26-34 26-14 0-26-6-26-16z" fill="#FEF3C7" stroke={stroke} strokeWidth="3" />
          <path d="M44 48c6-6 14 0 12 8-2 6-10 6-12 0" stroke="#D97706" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'glasses':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="32" cy="52" r="16" fill="#BAE6FD" stroke={stroke} strokeWidth="4" />
          <circle cx="68" cy="52" r="16" fill="#BAE6FD" stroke={stroke} strokeWidth="4" />
          <path d="M48 52c2-4 2-4 4 0" stroke={stroke} strokeWidth="4" fill="none" />
        </svg>
      );
    case 'goat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M38 26c-6-10-12-8-10 0M62 26c6-10 12-8 10 0" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="54" rx="20" ry="24" fill="#F5F5F4" stroke={stroke} strokeWidth="3" />
          <circle cx="43" cy="48" r="3" fill={stroke} />
          <circle cx="57" cy="48" r="3" fill={stroke} />
          <polygon points="50,78 46,86 54,86" fill="#D6D3D1" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="20" y="22" width="60" height="56" rx="4" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <rect x="28" y="30" width="44" height="40" fill="#BAE6FD" stroke={stroke} strokeWidth="2" />
          <polygon points="28,70 46,48 62,70" fill="#22C55E" />
          <circle cx="60" cy="42" r="5" fill="#FACC15" />
        </svg>
      );
    case 'shirt':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 22l14 10 14-10 18 12-8 16-8-4v34H34V46l-8 4-8-16 18-12z" fill="#38BDF8" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'basket':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M28 48c0-24 44-24 44 0" stroke="#92400E" strokeWidth="4" fill="none" />
          <path d="M20 48h60l-8 32H28L20 48z" fill="#D97706" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <line x1="24" y1="62" x2="76" y2="62" stroke="#78350F" strokeWidth="3" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="56" r="28" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <path d="M50 28l-10-8 10 4 10-4-10 8z" fill="#22C55E" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'coin':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="28" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="50" r="20" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
        </svg>
      );
    case 'cart':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="26" y="40" width="46" height="22" rx="3" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <path d="M14 34l12 8" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <circle cx="36" cy="70" r="10" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <circle cx="64" cy="70" r="10" fill="#78350F" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'coconut':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="54" rx="26" ry="30" fill="#22C55E" stroke={stroke} strokeWidth="3" />
          <path d="M50 24c-6-6-12-4-14 2" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'pomegranate':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="40,26 44,16 50,22 56,16 60,26" fill="#DC2626" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="50" cy="54" r="28" fill="#E11D48" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="48" r="3" fill="#FDA4AF" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M22 24h56v28c0 20-28 32-28 32S22 72 22 52V24z" fill="#3B82F6" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="50,36 54,46 64,46 56,52 59,62 50,56 41,62 44,52 36,46 46,46" fill="#FACC15" />
        </svg>
      );
    case 'deer':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 28L26 12M31 20l-8 2M64 28l10-16M69 20l8 2" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="50" cy="54" r="22" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="50" r="3" fill={stroke} />
          <circle cx="58" cy="50" r="3" fill={stroke} />
          <circle cx="50" cy="62" r="4" fill="#451A03" />
        </svg>
      );
    case 'lock':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M34 44V32c0-10 32-10 32 0v12" stroke="#64748B" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="26" y="44" width="48" height="36" rx="6" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="60" r="5" fill={stroke} />
        </svg>
      );
    case 'plate':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="34" fill="#F8FAFC" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="50" r="22" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );
    case 'bag':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M38 34c0-14 24-14 24 0" stroke={stroke} strokeWidth="4" fill="none" />
          <rect x="24" y="34" width="52" height="46" rx="8" fill="#EC4899" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'door':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="28" y="16" width="44" height="68" rx="4" fill="#B45309" stroke={stroke} strokeWidth="3" />
          <circle cx="62" cy="52" r="4" fill="#FACC15" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'swing':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="20" y1="22" x2="80" y2="22" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
          <line x1="34" y1="22" x2="34" y2="70" stroke={stroke} strokeWidth="2.5" />
          <line x1="66" y1="22" x2="66" y2="70" stroke={stroke} strokeWidth="2.5" />
          <rect x="28" y="70" width="44" height="8" rx="3" fill="#EF4444" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'wheat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="50" y1="84" x2="50" y2="22" stroke="#CA8A04" strokeWidth="4" strokeLinecap="round" />
          {[30, 44, 58].map((y) => (
            <React.Fragment key={y}>
              <ellipse cx="40" cy={y} rx="7" ry="4" transform={`rotate(-30 40 ${y})`} fill="#FACC15" stroke={stroke} strokeWidth="2" />
              <ellipse cx="60" cy={y} rx="7" ry="4" transform={`rotate(30 60 ${y})`} fill="#FACC15" stroke={stroke} strokeWidth="2" />
            </React.Fragment>
          ))}
        </svg>
      );
    case 'boat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,16 50,58 76,58" fill="#FDE047" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="46,24 46,58 26,58" fill="#FB923C" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M16 62h68l-10 18H26L16 62z" fill="#0284C7" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'river':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M30 16c20 14-12 28 8 42s-10 22 14 26" stroke="#38BDF8" strokeWidth="18" fill="none" strokeLinecap="round" />
          <path d="M30 16c20 14-12 28 8 42s-10 22 14 26" stroke="#BAE6FD" strokeWidth="4" fill="none" strokeDasharray="6 8" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="52" cy="56" rx="22" ry="18" fill="#38BDF8" stroke={stroke} strokeWidth="3" />
          <circle cx="38" cy="40" r="12" fill="#0284C7" stroke={stroke} strokeWidth="3" />
          <polygon points="26,40 16,44 26,47" fill="#F59E0B" stroke={stroke} strokeWidth="2" />
          <circle cx="35" cy="38" r="2.5" fill="#FFF" />
        </svg>
      );
    case 'papaya':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="54" rx="22" ry="30" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="54" rx="12" ry="20" fill="#FB7185" />
          <circle cx="48" cy="50" r="2" fill="#1C1917" />
          <circle cx="52" cy="58" r="2" fill="#1C1917" />
        </svg>
      );
    case 'dragonfly':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="32" cy="40" rx="18" ry="6" transform="rotate(-15 32 40)" fill="#BAE6FD" stroke={stroke} strokeWidth="2" />
          <ellipse cx="68" cy="40" rx="18" ry="6" transform="rotate(15 68 40)" fill="#BAE6FD" stroke={stroke} strokeWidth="2" />
          <rect x="47" y="28" width="6" height="52" rx="3" fill="#0EA5E9" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="26" r="6" fill="#0284C7" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'balloon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="40" rx="22" ry="26" fill="#EF4444" stroke={stroke} strokeWidth="3" />
          <polygon points="50,66 45,72 55,72" fill="#EF4444" stroke={stroke} strokeWidth="2" />
          <path d="M50 72c-4 8 6 12 0 18" stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="28" cy="30" r="10" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <circle cx="72" cy="30" r="10" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <circle cx="50" cy="54" r="26" fill="#92400E" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="62" rx="12" ry="9" fill="#FDE68A" />
          <circle cx="42" cy="48" r="3" fill="#FFF" />
          <circle cx="58" cy="48" r="3" fill="#FFF" />
          <circle cx="50" cy="58" r="3.5" fill={stroke} />
        </svg>
      );
    case 'sheep':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="34" cy="44" r="14" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <circle cx="66" cy="44" r="14" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="36" r="14" fill="#FFF" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="56" r="16" fill="#1E293B" stroke={stroke} strokeWidth="3" />
          <circle cx="44" cy="52" r="2.5" fill="#FFF" />
          <circle cx="56" cy="52" r="2.5" fill="#FFF" />
        </svg>
      );
    case 'peacock':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="46" r="30" fill="#10B981" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="36" r="5" fill="#3B82F6" />
          <circle cx="50" cy="26" r="5" fill="#3B82F6" />
          <circle cx="68" cy="36" r="5" fill="#3B82F6" />
          <ellipse cx="50" cy="64" rx="12" ry="18" fill="#0284C7" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'magic':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <line x1="22" y1="78" x2="64" y2="36" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <polygon points="70,18 74,28 84,28 76,34 79,44 70,38 61,44 64,34 56,28 66,28" fill="#FACC15" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'swan':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M26 68c0-12 20-16 32-8 6-14-4-28 8-32 8-2 12 4 10 10-4 10-8 38-28 38-12 0-22-4-22-8z" fill="#FFF" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="76,34 86,38 76,41" fill="#F97316" />
        </svg>
      );
    case 'top':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="24,42 76,42 50,82" fill="#EF4444" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <rect x="46" y="22" width="8" height="20" rx="3" fill="#FACC15" stroke={stroke} strokeWidth="2.5" />
          <line x1="32" y1="54" x2="68" y2="54" stroke="#FDE047" strokeWidth="4" />
        </svg>
      );
    case 'lemon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="52" rx="28" ry="20" transform="rotate(-15 50 52)" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <path d="M68 32c6-8 14-6 14 2-6 4-10 2-14-2z" fill="#22C55E" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M36 28c0-10 28-10 28 0" stroke={stroke} strokeWidth="3" fill="none" />
          <rect x="30" y="28" width="40" height="48" rx="8" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="52" rx="10" ry="14" fill="#F97316" />
        </svg>
      );
    case 'waterlily':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="68" rx="32" ry="10" fill="#22C55E" stroke={stroke} strokeWidth="2.5" />
          <path d="M50 26l-12 30h24L50 26z" fill="#F472B6" stroke={stroke} strokeWidth="2.5" />
          <path d="M36 34l-10 24h20L36 34z" fill="#FBCFE8" stroke={stroke} strokeWidth="2.5" />
          <path d="M64 34l-10 24h20L64 34z" fill="#FBCFE8" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="24,42 26,18 44,34" fill="#EA580C" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="76,42 74,18 56,34" fill="#EA580C" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="22,42 78,42 50,76" fill="#F97316" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="40" cy="48" r="3" fill={stroke} />
          <circle cx="60" cy="48" r="3" fill={stroke} />
          <circle cx="50" cy="70" r="4" fill={stroke} />
        </svg>
      );
    case 'snail':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M18 70h58c6 0 10-8 4-14-4-4-10 2-14 6H24c-6 0-10 8-6 8z" fill="#A3E635" stroke={stroke} strokeWidth="3" />
          <circle cx="44" cy="52" r="20" fill="#D97706" stroke={stroke} strokeWidth="3" />
          <path d="M44 52c4-4 8 0 6 5-3 4-9 2-9-4" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bull':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M24 34c-8-10 0-18 8-12M76 34c8-10 0-18-8-12" stroke="#FEF3C7" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="52" r="24" fill="#78350F" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="48" r="3" fill="#FFF" />
          <circle cx="58" cy="48" r="3" fill="#FFF" />
          <circle cx="50" cy="66" r="6" fill="none" stroke="#FACC15" strokeWidth="3" />
        </svg>
      );
    case 'hexagon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,16 80,33 80,67 50,84 20,67 20,33" fill="#8B5CF6" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'hand':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M32 54V30c0-4 6-4 6 0v18V22c0-4 6-4 6 0v26V20c0-4 6-4 6 0v28V26c0-4 6-4 6 0v32l8-6c4-3 8 2 4 6L54 78H34c-4 0-6-4-6-10V54h4z" fill="#FDBA74" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'guava':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="54" r="26" fill="#4ADE80" stroke={stroke} strokeWidth="3" />
          <path d="M50 28c4-8 12-8 14-2-4 4-10 4-14 2z" fill="#16A34A" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'mirror':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <ellipse cx="50" cy="42" rx="20" ry="26" fill="#BAE6FD" stroke="#F59E0B" strokeWidth="5" />
          <rect x="46" y="68" width="8" height="18" rx="4" fill="#F59E0B" stroke={stroke} strokeWidth="2" />
          <line x1="40" y1="32" x2="54" y2="46" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'shrimp':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M68 62c0-20-12-30-28-30-10 0-16 8-14 18 2 8 10 10 16 6" stroke="#FB7185" strokeWidth="14" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="44" r="2.5" fill={stroke} />
          <path d="M26 38l-10-8M26 42l-12-2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'flute':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="14" y="44" width="72" height="12" rx="6" transform="rotate(-18 50 50)" fill="#F59E0B" stroke={stroke} strokeWidth="3" />
          <circle cx="42" cy="52" r="2.5" fill={stroke} />
          <circle cx="52" cy="49" r="2.5" fill={stroke} />
          <circle cx="62" cy="46" r="2.5" fill={stroke} />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 80S18 58 18 36c0-11 9-18 18-18 6 0 11 4 14 9 3-5 8-9 14-9 9 0 18 7 18 18 0 22-32 44-32 44z" fill="#F43F5E" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'scarf':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="24" y="28" width="52" height="16" rx="8" fill="#EC4899" stroke={stroke} strokeWidth="3" />
          <rect x="52" y="42" width="16" height="36" rx="4" fill="#F472B6" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
};
