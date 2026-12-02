import type { ReactNode } from 'react';

const INK = '#111111';

export type MotifId =
  | 'diva-glasses'
  | 'stiletto'
  | 'queen-crown'
  | 'diva-lips'
  | 'handbag-pop'
  | 'swallow-tattoo'
  | 'panther-head'
  | 'snake-heart'
  | 'anchor-rose'
  | 'skull-moth'
  | 'speakeasy-flask'
  | 'coupe-glass'
  | 'jazz-sax'
  | 'vinyl-45'
  | 'scooter-pop'
  | 'neon-pizza'
  | 'smash-burger'
  | 'cocktail-martini'
  | 'boba-cup'
  | 'beer-mug'
  | 'parcel-box'
  | 'barcode-tag'
  | 'tote-boss'
  | 'wax-seal'
  | 'receipt-paid'
  | 'lightstick'
  | 'mic-stage'
  | 'photocard'
  | 'boombox'
  | 'serum-dropper'
  | 'gua-sha'
  | 'mirror-compact'
  | 'espresso-cup'
  | 'iced-coffee'
  | 'cupcake-pop'
  | 'pastry-box'
  | 'croissant-bakery'
  | 'food-truck'
  | 'macaron-stack'
  | 'pancake-stack'
  | 'coffee-bean-bag'
  | 'donut-pop'
  | 'thank-you-card'
  | 'fragile-label'
  | 'envelope-seal'
  | 'pack-order-box'
  | 'tailor-shears'
  | 'thread-spool'
  | 'scented-candle'
  | 'pottery-mug'
  | 'cricut-blade'
  | 'knitting-yarn'
  | 'rebel-laptop'
  | 'tattoo-flame-heart'
  | 'creator-bottle'
  | 'tattoo-planner'
  | 'creator-headphones'
  | 'boss-crown-dagger'
  | 'flaming-books'
  | 'dagger-heart'
  | 'skull-tea-mug'
  | 'bookmark-ribbon'
  | 'antique-key'
  | 'padlocked-book'
  | 'cartoon-brain'
  | 'low-battery'
  | 'heart-bandaid'
  | 'happy-pill'
  | 'storm-rainbow'
  | 'gold-medal'
  | 'gift-box-bow'
  | 'bauble-ornament'
  | 'cocoa-marshmallows'
  | 'champagne-pop'
  | 'firework-2027'
  | 'countdown-clock'
  | 'spray-bottle'
  | 'rubber-gloves'
  | 'retro-vacuum'
  | 'soap-bubbles'
  | 'laundry-basket'
  | 'pantry-jar'
  | 'birthday-cake'
  | 'party-balloons'
  | 'party-popper'
  | 'disco-ball'
  | 'party-hat'
  | 'pinata-star';

export type FrameType = 'none' | 'badge' | 'starburst' | 'ticket' | 'stamp' | 'circle';
export type PatternType = 'solid' | 'checker' | 'dots' | 'stripes';

interface MotifSpec {
  uid: string;
  motif: MotifId;
  frame: FrameType;
  pattern: PatternType;
  motto: string;
  palette: string[];
}

function splitMottoLines(text: string): string[] {
  const clean = text.trim().toUpperCase();
  if (clean.length <= 12) return [clean];
  const words = clean.split(/\s+/);
  if (words.length === 1) return [clean];
  let bestIdx = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' ').length;
    const l2 = words.slice(i).join(' ').length;
    const diff = Math.abs(l1 - l2);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function renderMotifIcon(motif: MotifId, p1: string, p2: string, p3: string): ReactNode {
  switch (motif) {
    case 'diva-glasses':
      return (
        <g transform="translate(0 -16)">
          <path d="M96 154 L184 154 L174 206 C168 224, 118 224, 108 202 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M216 154 L304 154 L292 202 C282 224, 232 224, 226 206 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M184 164 Q200 154 216 164" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <line x1="120" y1="168" x2="144" y2="196" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <line x1="240" y1="168" x2="264" y2="196" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'stiletto':
      return (
        <g transform="translate(0 -16)">
          <path d="M114 140 L166 208 L286 226 C302 228, 304 248, 286 250 L176 250 L132 192 L124 250 L108 250 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <polygon points="212,188 220,202 236,204 224,214 228,228 212,220 198,228 202,214 190,204 206,202" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'queen-crown':
      return (
        <g transform="translate(0 -14)">
          <polygon points="112,226 98,130 154,172 200,112 246,172 302,130 288,226" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="112" y="216" width="176" height="28" rx="8" fill={p1} stroke={INK} strokeWidth="7" />
          <circle cx="98" cy="124" r="10" fill={p1} stroke={INK} strokeWidth="5" />
          <circle cx="200" cy="106" r="12" fill={p1} stroke={INK} strokeWidth="5" />
          <circle cx="302" cy="124" r="10" fill={p1} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'diva-lips':
      return (
        <g transform="translate(0 -14)">
          <path d="M104 182 C142 128, 182 128, 200 152 C218 128, 258 128, 296 182 C258 238, 222 244, 200 230 C178 244, 142 238, 104 182 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M126 184 Q200 174 274 184 Q200 202 126 184 Z" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'handbag-pop':
      return (
        <g transform="translate(0 -14)">
          <path d="M158 156 C158 108, 242 108, 242 156" fill="none" stroke={INK} strokeWidth="10" />
          <rect x="120" y="152" width="160" height="106" rx="18" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M120 184 L200 212 L280 184" fill="none" stroke={INK} strokeWidth="6" />
          <circle cx="200" cy="212" r="12" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'swallow-tattoo':
      return (
        <g transform="translate(0 -14)">
          <path d="M106 164 C136 122, 180 144, 200 176 C220 144, 264 122, 294 164 C272 190, 244 202, 220 202 L242 244 L200 222 L158 244 L180 202 C156 202, 128 190, 106 164 Z" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="176" r="22" fill={p1} stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'panther-head':
      return (
        <g transform="translate(0 -14)">
          <polygon points="134,142 126,104 168,124" fill="#27272A" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <polygon points="266,142 274,104 232,124" fill="#27272A" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <ellipse cx="200" cy="182" rx="70" ry="62" fill="#27272A" stroke={INK} strokeWidth="7" />
          <polygon points="164,166 186,174 170,186" fill={p2} />
          <polygon points="236,166 214,174 230,186" fill={p2} />
          <path d="M174 214 L200 202 L226 214" fill="none" stroke={p1} strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'snake-heart':
      return (
        <g transform="translate(0 -14)">
          <path d="M200 248 C142 208, 124 174, 124 146 C124 120, 146 106, 170 110 C184 112, 194 124, 200 134 C206 124, 216 112, 230 110 C254 106, 276 120, 276 146 C276 174, 258 208, 200 248 Z" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M114 196 Q200 162 286 196" fill="none" stroke={p2} strokeWidth="18" strokeLinecap="round" />
          <path d="M114 196 Q200 162 286 196" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="286" cy="196" r="14" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'anchor-rose':
      return (
        <g transform="translate(0 -14)">
          <circle cx="200" cy="116" r="16" fill="none" stroke={INK} strokeWidth="9" />
          <line x1="200" y1="132" x2="200" y2="246" stroke={INK} strokeWidth="12" strokeLinecap="round" />
          <line x1="158" y1="154" x2="242" y2="154" stroke={INK} strokeWidth="12" strokeLinecap="round" />
          <path d="M132 204 C132 252, 268 252, 268 204" fill="none" stroke={p2} strokeWidth="16" strokeLinecap="round" />
          <circle cx="200" cy="186" r="22" fill={p1} stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'skull-moth':
      return (
        <g transform="translate(0 -14)">
          <path d="M196 180 C136 104, 82 128, 96 184 C106 218, 152 226, 196 206 Z" fill={p2} stroke={INK} strokeWidth="7" />
          <path d="M204 180 C264 104, 318 128, 304 184 C294 218, 248 226, 204 206 Z" fill={p2} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="184" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
          <circle cx="190" cy="180" r="6" fill={INK} />
          <circle cx="210" cy="180" r="6" fill={INK} />
        </g>
      );
    case 'speakeasy-flask':
      return (
        <g transform="translate(0 -14)">
          <rect x="180" y="96" width="40" height="24" rx="6" fill={p2} stroke={INK} strokeWidth="6" />
          <rect x="132" y="120" width="136" height="128" rx="20" fill={p3} stroke={INK} strokeWidth="7" />
          <rect x="150" y="150" width="100" height="68" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          <text x="200" y="194" textAnchor="middle" fill={p1} fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', sans-serif">
            XXX
          </text>
        </g>
      );
    case 'coupe-glass':
      return (
        <g transform="translate(0 -14)">
          <path d="M118 134 L282 134 C282 194, 232 204, 200 204 C168 204, 118 194, 118 134 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="200" y1="204" x2="200" y2="250" stroke={INK} strokeWidth="10" />
          <line x1="158" y1="250" x2="242" y2="250" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <circle cx="214" cy="148" r="14" fill={p1} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'jazz-sax':
      return (
        <g transform="translate(0 -14)">
          <path d="M158 106 L184 106 L212 214 C220 242, 256 232, 260 198 L296 198 L272 244 C252 268, 192 268, 178 214 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="244" cy="134" r="10" fill={p1} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'vinyl-45':
      return (
        <g transform="translate(0 -14)">
          <circle cx="200" cy="182" r="76" fill="#18181B" stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="182" r="56" fill="none" stroke="#3F3F46" strokeWidth="3" />
          <circle cx="200" cy="182" r="32" fill={p1} stroke={INK} strokeWidth="5" />
          <circle cx="200" cy="182" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'scooter-pop':
      return (
        <g transform="translate(0 -14)">
          <rect x="136" y="132" width="128" height="30" rx="14" fill={p3} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="146" r="24" fill={p2} stroke={INK} strokeWidth="6" />
          <path d="M156 172 L244 172 L254 246 L146 246 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="236" r="20" fill="#18181B" stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'neon-pizza':
      return (
        <g transform="translate(0 -14)">
          <polygon points="200,104 282,238 118,238" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M112 224 Q200 246 288 224" fill="none" stroke="#F59E0B" strokeWidth="18" strokeLinecap="round" />
          <circle cx="200" cy="164" r="13" fill={p1} stroke={INK} strokeWidth="4" />
          <circle cx="176" cy="202" r="12" fill={p1} stroke={INK} strokeWidth="4" />
          <circle cx="226" cy="202" r="12" fill={p1} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'smash-burger':
      return (
        <g transform="translate(0 -14)">
          <path d="M124 166 C124 114, 276 114, 276 166 Z" fill="#FBBF24" stroke={INK} strokeWidth="7" />
          <rect x="114" y="168" width="172" height="22" rx="10" fill="#22C55E" stroke={INK} strokeWidth="6" />
          <rect x="118" y="190" width="164" height="24" rx="10" fill="#78350F" stroke={INK} strokeWidth="6" />
          <rect x="124" y="214" width="152" height="26" rx="12" fill="#FBBF24" stroke={INK} strokeWidth="7" />
        </g>
      );
    case 'cocktail-martini':
      return (
        <g transform="translate(0 -14)">
          <polygon points="116,124 284,124 200,204" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="200" y1="204" x2="200" y2="250" stroke={INK} strokeWidth="9" />
          <line x1="158" y1="250" x2="242" y2="250" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <line x1="196" y1="156" x2="252" y2="104" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="216" cy="138" r="14" fill="#84CC16" stroke={INK} strokeWidth="5" />
          <circle cx="216" cy="138" r="5" fill={p1} />
        </g>
      );
    case 'boba-cup':
      return (
        <g transform="translate(0 -14)">
          <rect x="196" y="88" width="16" height="58" rx="6" transform="rotate(14 200 116)" fill={p1} stroke={INK} strokeWidth="5" />
          <polygon points="142,134 258,134 242,248 158,248" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="132" y="122" width="136" height="20" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
          {[174, 196, 218].map((x) => (
            <circle key={x} cx={x} cy="228" r="9" fill={INK} />
          ))}
        </g>
      );
    case 'beer-mug':
      return (
        <g transform="translate(0 -14)">
          <path d="M254 148 C294 148, 294 218, 254 218" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <rect x="136" y="132" width="122" height="116" rx="14" fill="#FBBF24" stroke={INK} strokeWidth="7" />
          <path d="M128 138 C128 108, 174 104, 192 120 C210 100, 266 108, 266 138 Z" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'parcel-box':
      return (
        <g transform="translate(0 -14)">
          <rect x="122" y="120" width="156" height="128" rx="14" fill="#FCD34D" stroke={INK} strokeWidth="7" />
          <rect x="182" y="120" width="36" height="44" fill={p1} stroke={INK} strokeWidth="5" />
          <path d="M200 222 C176 206, 168 192, 168 180 C168 168, 178 162, 190 164 C195 165, 198 170, 200 174 C202 170, 205 165, 210 164 C222 162, 232 168, 232 180 C232 192, 224 206, 200 222 Z" fill={p1} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'barcode-tag':
      return (
        <g transform="translate(0 -14)">
          <path d="M132 116 L246 116 L284 176 L246 236 L132 236 Z" fill="#FFFFFF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="252" cy="176" r="10" fill={p1} stroke={INK} strokeWidth="5" />
          {[148, 162, 172, 188, 200, 214].map((x, idx) => (
            <rect key={x} x={x} y="142" width={idx % 2 === 0 ? 8 : 4} height="68" fill={INK} />
          ))}
        </g>
      );
    case 'tote-boss':
      return (
        <g transform="translate(0 -14)">
          <path d="M164 142 C164 96, 236 96, 236 142" fill="none" stroke={INK} strokeWidth="10" />
          <polygon points="132,140 268,140 280,248 120,248" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="196" r="24" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'wax-seal':
      return (
        <g transform="translate(0 -14)">
          <circle cx="200" cy="180" r="68" fill={p1} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="180" r="50" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="8 6" />
          <polygon points="200,142 210,166 236,168 216,184 222,210 200,196 178,210 184,184 164,168 190,166" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'receipt-paid':
      return (
        <g transform="translate(0 -14)">
          <path d="M142 108 L258 108 L258 244 L238 232 L220 244 L200 232 L180 244 L162 232 L142 244 Z" fill="#FFFFFF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="162" y1="142" x2="238" y2="142" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <line x1="162" y1="168" x2="238" y2="168" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <rect x="160" y="186" width="80" height="30" rx="6" fill={p1} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'lightstick':
      return (
        <g transform="translate(0 -14)">
          <rect x="184" y="188" width="32" height="64" rx="10" fill={p3} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="148" r="48" fill={p1} stroke={INK} strokeWidth="7" />
          <polygon points="200,116 210,138 234,140 216,156 220,178 200,166 180,178 184,156 166,140 190,138" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'mic-stage':
      return (
        <g transform="translate(0 -14)">
          <rect x="172" y="100" width="56" height="86" rx="28" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
          <line x1="176" y1="142" x2="224" y2="142" stroke={INK} strokeWidth="5" />
          <path d="M156 156 C156 212, 244 212, 244 156" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="200" x2="200" y2="248" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <line x1="166" y1="248" x2="234" y2="248" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        </g>
      );
    case 'photocard':
      return (
        <g transform="translate(0 -14)">
          <rect x="140" y="106" width="120" height="146" rx="14" transform="rotate(-6 200 180)" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
          <rect x="154" y="120" width="92" height="94" rx="8" transform="rotate(-6 200 180)" fill={p3} stroke={INK} strokeWidth="5" />
          <circle cx="200" cy="166" r="22" fill={p1} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'boombox':
      return (
        <g transform="translate(0 -14)">
          <path d="M156 132 L156 106 L244 106 L244 132" fill="none" stroke={INK} strokeWidth="9" />
          <rect x="106" y="132" width="188" height="114" rx="16" fill={p1} stroke={INK} strokeWidth="7" />
          <circle cx="146" cy="190" r="26" fill="#18181B" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="254" cy="190" r="26" fill="#18181B" stroke="#FFFFFF" strokeWidth="5" />
          <rect x="180" y="156" width="40" height="30" rx="4" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'serum-dropper':
      return (
        <g transform="translate(0 -14)">
          <rect x="186" y="92" width="28" height="36" rx="12" fill={INK} />
          <rect x="174" y="122" width="52" height="22" rx="6" fill="#E4E4E7" stroke={INK} strokeWidth="6" />
          <rect x="150" y="144" width="100" height="106" rx="18" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="164" y="170" width="72" height="58" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'gua-sha':
      return (
        <g transform="translate(0 -14)">
          <path d="M142 132 C112 152, 118 228, 174 242 C214 252, 274 234, 282 184 C288 148, 250 116, 218 134 C200 144, 174 110, 142 132 Z" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M150 160 C156 146, 172 144, 182 150" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'mirror-compact':
      return (
        <g transform="translate(0 -14)">
          <path d="M200 246 C132 200, 112 162, 112 136 C112 108, 136 92, 162 96 C178 98, 192 110, 200 124 C208 110, 222 98, 238 96 C264 92, 288 108, 288 136 C288 162, 268 200, 200 246 Z" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M200 226 C148 188, 132 158, 132 138 C132 120, 148 110, 166 112 C180 114, 192 124, 200 136 C208 124, 220 114, 234 112 C252 110, 268 120, 268 138 C268 158, 252 188, 200 226 Z" fill="#E0F2FE" stroke={INK} strokeWidth="5" />
          <line x1="164" y1="140" x2="188" y2="170" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'espresso-cup':
      return (
        <g transform="translate(0 -12)">
          <path d="M174 116 C166 102, 184 92, 176 78 M204 114 C196 100, 214 90, 206 76 M232 116 C224 102, 240 92, 232 78" fill="none" stroke={p1} strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="200" cy="224" rx="84" ry="18" fill={p2} stroke={INK} strokeWidth="7" />
          <path d="M144 134 L256 134 L242 206 C238 220, 222 224, 200 224 C178 224, 162 220, 158 206 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M254 148 C280 148, 282 186, 248 186" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
          <path d="M254 148 C280 148, 282 186, 248 186" fill="none" stroke={p1} strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="200" cy="134" rx="56" ry="11" fill="#78350F" stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'iced-coffee':
      return (
        <g transform="translate(0 -12)">
          <path d="M214 118 L234 74 L256 70" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M214 118 L234 74 L256 70" fill="none" stroke={p3} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M144 138 C148 104, 252 104, 256 138 Z" fill="#FFFFFF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M140 138 L260 138 L242 246 L158 246 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M150 182 Q200 166 250 182 L242 246 L158 246 Z" fill="#78350F" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="172" y="156" width="22" height="22" rx="4" transform="rotate(-12 183 167)" fill="#E0F2FE" stroke={INK} strokeWidth="4" />
          <rect x="204" y="160" width="22" height="22" rx="4" transform="rotate(14 215 171)" fill="#E0F2FE" stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'cupcake-pop':
      return (
        <g transform="translate(0 -12)">
          <path d="M138 176 L262 176 L246 244 L154 244 Z" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="172" y1="176" x2="178" y2="244" stroke={INK} strokeWidth="5" />
          <line x1="200" y1="176" x2="200" y2="244" stroke={INK} strokeWidth="5" />
          <line x1="228" y1="176" x2="222" y2="244" stroke={INK} strokeWidth="5" />
          <path d="M130 176 C124 146, 152 134, 168 142 C172 110, 228 110, 232 142 C248 134, 276 146, 270 176 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="108" r="15" fill="#E11D48" stroke={INK} strokeWidth="6" />
          <circle cx="195" cy="103" r="4" fill="#FFFFFF" />
          <circle cx="164" cy="156" r="5" fill={p2} />
          <circle cx="234" cy="158" r="5" fill="#FFFFFF" />
        </g>
      );
    case 'pastry-box':
      return (
        <g transform="translate(0 -12)">
          <path d="M200 124 L172 100 L176 128 Z M200 124 L228 100 L224 128 Z" fill={p1} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="128" y="132" width="144" height="24" rx="6" fill={p2} stroke={INK} strokeWidth="7" />
          <rect x="136" y="156" width="128" height="88" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
          <rect x="190" y="132" width="20" height="112" fill={p1} stroke={INK} strokeWidth="6" />
          <path d="M200 220 C176 202, 168 188, 168 178 C168 166, 180 160, 190 164 C195 166, 198 170, 200 174 C202 170, 205 166, 210 164 C220 160, 232 166, 232 178 C232 188, 224 202, 200 220 Z" fill={p3} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'croissant-bakery':
      return (
        <g transform="translate(0 -12) rotate(-5 200 186)">
          <path d="M98 224 C90 194, 108 160, 138 144 C162 122, 238 122, 262 144 C292 160, 310 194, 302 224 C292 238, 268 232, 250 220 C220 212, 180 212, 150 220 C132 232, 108 238, 98 224 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M148 140 C142 172, 144 198, 154 218 M252 140 C258 172, 256 198, 246 218" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="200" cy="172" rx="34" ry="38" fill="#F59E0B" stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'food-truck':
      return (
        <g transform="translate(0 -12)">
          <path d="M108 126 L236 126 C252 126, 262 138, 268 158 L292 164 L292 222 L108 222 Z" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="122" y="144" width="96" height="44" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
          <path d="M116 144 L224 144 L218 160 L122 160 Z" fill={p1} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <polygon points="240,140 260,140 268,172 240,172" fill="#E0F2FE" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <circle cx="152" cy="224" r="22" fill={INK} />
          <circle cx="152" cy="224" r="9" fill={p2} />
          <circle cx="252" cy="224" r="22" fill={INK} />
          <circle cx="252" cy="224" r="9" fill={p2} />
        </g>
      );
    case 'macaron-stack':
      return (
        <g transform="translate(0 -12)">
          {/* Bottom macaron */}
          <rect x="136" y="204" width="128" height="36" rx="16" fill={p3} stroke={INK} strokeWidth="6" />
          <rect x="132" y="218" width="136" height="10" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          {/* Middle macaron */}
          <rect x="140" y="156" width="120" height="36" rx="16" fill={p2} stroke={INK} strokeWidth="6" />
          <rect x="136" y="170" width="128" height="10" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          {/* Top macaron */}
          <rect x="144" y="108" width="112" height="36" rx="16" fill={p1} stroke={INK} strokeWidth="6" />
          <rect x="140" y="122" width="120" height="10" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'pancake-stack':
      return (
        <g transform="translate(0 -12)">
          <ellipse cx="200" cy="232" rx="96" ry="18" fill={p3} stroke={INK} strokeWidth="7" />
          <ellipse cx="200" cy="210" rx="74" ry="20" fill="#D97706" stroke={INK} strokeWidth="6" />
          <ellipse cx="200" cy="184" rx="72" ry="20" fill="#F59E0B" stroke={INK} strokeWidth="6" />
          <ellipse cx="200" cy="158" rx="68" ry="20" fill={p2} stroke={INK} strokeWidth="6" />
          {/* Syrup drip */}
          <path d="M148 154 C148 176, 162 184, 162 164 C162 188, 178 196, 180 168 L228 166 C230 194, 244 186, 244 160 Z" fill="#92400E" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          {/* Butter pat */}
          <rect x="182" y="128" width="36" height="22" rx="5" fill="#FEF08A" stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'coffee-bean-bag':
      return (
        <g transform="translate(0 -12)">
          <polygon points="148,108 252,108 242,130 158,130" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="136" y="128" width="128" height="118" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="154" y="150" width="92" height="72" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
          <ellipse cx="200" cy="186" rx="22" ry="28" transform="rotate(24 200 186)" fill="#78350F" stroke={INK} strokeWidth="5" />
          <path d="M192 162 C202 178, 198 194, 208 210" fill="none" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'donut-pop':
      return (
        <g transform="translate(0 -12)">
          <path
            d="M200 112 A68 68 0 1 0 200 248 A68 68 0 1 0 200 112 Z M200 156 A24 24 0 1 1 200 204 A24 24 0 1 1 200 156 Z"
            fill={p2}
            fillRule="evenodd"
            stroke={INK}
            strokeWidth="7"
          />
          <path
            d="M200 116 C236 116, 264 144, 264 180 C264 194, 250 198, 242 188 C234 180, 224 206, 200 206 C176 206, 166 182, 158 188 C148 196, 136 192, 136 178 C136 144, 164 116, 200 116 Z M200 156 A24 24 0 1 1 200 204 A24 24 0 1 1 200 156 Z"
            fill={p1}
            fillRule="evenodd"
            stroke={INK}
            strokeWidth="6"
          />
          <rect x="162" y="138" width="16" height="6" rx="3" transform="rotate(-25 170 141)" fill={p3} stroke={INK} strokeWidth="3" />
          <rect x="220" y="138" width="16" height="6" rx="3" transform="rotate(28 228 141)" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        </g>
      );
    case 'thank-you-card':
      return (
        <g transform="translate(0 -12)">
          <rect x="118" y="114" width="164" height="122" rx="16" fill={p2} stroke={INK} strokeWidth="7" />
          <rect x="130" y="126" width="140" height="98" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          <path d="M200 206 C172 184, 160 166, 160 152 C160 136, 174 128, 186 134 C193 137, 198 144, 200 150 C202 144, 207 137, 214 134 C226 128, 240 136, 240 152 C240 166, 228 184, 200 206 Z" fill={p1} stroke={INK} strokeWidth="6" />
          <circle cx="152" cy="144" r="6" fill={p3} stroke={INK} strokeWidth="3.5" />
          <circle cx="248" cy="144" r="6" fill={p3} stroke={INK} strokeWidth="3.5" />
        </g>
      );
    case 'fragile-label':
      return (
        <g transform="translate(0 -12)">
          <rect x="118" y="112" width="164" height="126" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
          <rect x="118" y="112" width="164" height="24" rx="6" fill={p1} stroke={INK} strokeWidth="6" />
          <path d="M174 150 L226 150 L216 190 C212 202, 188 202, 184 190 Z" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <path d="M198 152 L192 170 L206 174 L196 194" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="200" y1="200" x2="200" y2="222" stroke={INK} strokeWidth="6" />
          <line x1="178" y1="224" x2="222" y2="224" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'envelope-seal':
      return (
        <g transform="translate(0 -12)">
          <rect x="112" y="124" width="176" height="114" rx="14" fill={p3} stroke={INK} strokeWidth="7" />
          <path d="M114 128 L200 188 L286 128" fill="#FFFFFF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="184" r="28" fill={p1} stroke={INK} strokeWidth="6" />
          <path d="M200 198 C186 188, 182 180, 182 173 C182 166, 188 162, 194 165 C197 166, 199 169, 200 172 C201 169, 203 166, 206 165 C212 162, 218 166, 218 173 C218 180, 214 188, 200 198 Z" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'pack-order-box':
      return (
        <g transform="translate(0 -12)">
          <path d="M134 150 C142 114, 174 114, 186 140 C198 106, 224 108, 234 140 C248 118, 268 124, 266 150 Z" fill={p1} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="118,154 282,154 298,132 134,132" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="128" y="152" width="144" height="90" rx="8" fill={p3} stroke={INK} strokeWidth="7" />
          <rect x="150" y="176" width="100" height="40" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          <line x1="168" y1="196" x2="232" y2="196" stroke={p1} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'tailor-shears':
      return (
        <g transform="translate(0 -12)">
          {/* Measuring tape arc */}
          <path d="M108 214 Q200 248 292 204" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <path d="M108 214 Q200 248 292 204" fill="none" stroke={p2} strokeWidth="10" strokeLinecap="round" />
          {/* Shears blades */}
          <polygon points="184,174 268,116 254,148 194,186" fill="#E4E4E7" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="186,184 278,194 256,214 182,196" fill="#D4D4D8" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <circle cx="192" cy="182" r="7" fill={INK} />
          <circle cx="144" cy="148" r="24" fill="none" stroke={INK} strokeWidth="12" />
          <circle cx="144" cy="148" r="24" fill="none" stroke={p1} strokeWidth="6" />
          <circle cx="146" cy="204" r="26" fill="none" stroke={INK} strokeWidth="12" />
          <circle cx="146" cy="204" r="26" fill="none" stroke={p1} strokeWidth="6" />
        </g>
      );
    case 'thread-spool':
      return (
        <g transform="translate(0 -12)">
          {/* Thread winding */}
          <rect x="150" y="130" width="100" height="92" rx="10" fill={p3} stroke={INK} strokeWidth="7" />
          <line x1="150" y1="154" x2="250" y2="154" stroke={INK} strokeWidth="5" />
          <line x1="150" y1="178" x2="250" y2="178" stroke={INK} strokeWidth="5" />
          <line x1="150" y1="202" x2="250" y2="202" stroke={INK} strokeWidth="5" />
          {/* Wooden spool caps */}
          <rect x="136" y="112" width="128" height="22" rx="8" fill={p2} stroke={INK} strokeWidth="7" />
          <rect x="136" y="218" width="128" height="22" rx="8" fill={p2} stroke={INK} strokeWidth="7" />
          {/* Needle + heart stitch */}
          <line x1="234" y1="98" x2="280" y2="194" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <circle cx="118" cy="176" r="14" fill={p1} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'scented-candle':
      return (
        <g transform="translate(0 -12)">
          {/* Flame */}
          <path d="M200 84 C216 106, 218 126, 200 132 C182 126, 184 106, 200 84 Z" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <line x1="200" y1="132" x2="200" y2="146" stroke={INK} strokeWidth="5" />
          {/* Jar */}
          <rect x="144" y="144" width="112" height="100" rx="16" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="158" y="168" width="84" height="54" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          {/* Sparkles */}
          <path d="M114 128 L120 140 L132 146 L120 152 L114 164 L108 152 L96 146 L108 140 Z" fill={p3} stroke={INK} strokeWidth="4" />
          <circle cx="282" cy="134" r="8" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'pottery-mug':
      return (
        <g transform="translate(0 -12)">
          <path d="M250 154 C284 154, 286 214, 246 214" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
          <path d="M250 154 C284 154, 286 214, 246 214" fill="none" stroke={p2} strokeWidth="6" strokeLinecap="round" />
          <rect x="140" y="132" width="114" height="110" rx="20" fill={p3} stroke={INK} strokeWidth="7" />
          <circle cx="178" cy="180" r="6" fill={INK} />
          <circle cx="216" cy="180" r="6" fill={INK} />
          <path d="M180 202 Q197 216 214 202" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <circle cx="164" cy="194" r="6" fill={p1} opacity="0.7" />
          <circle cx="230" cy="194" r="6" fill={p1} opacity="0.7" />
        </g>
      );
    case 'cricut-blade':
      return (
        <g transform="translate(0 -12)">
          {/* Craft mat */}
          <rect x="114" y="122" width="172" height="116" rx="14" fill={p3} stroke={INK} strokeWidth="7" />
          <line x1="138" y1="122" x2="138" y2="238" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" />
          <line x1="200" y1="122" x2="200" y2="238" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" />
          <line x1="114" y1="180" x2="286" y2="180" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" />
          {/* Rotary craft cutter / stylus */}
          <rect x="176" y="96" width="38" height="118" rx="14" transform="rotate(28 195 165)" fill={p1} stroke={INK} strokeWidth="7" />
          <circle cx="164" cy="212" r="22" fill={p2} stroke={INK} strokeWidth="6" />
        </g>
      );
    case 'knitting-yarn':
      return (
        <g transform="translate(0 -12)">
          {/* Knitting needles */}
          <line x1="114" y1="114" x2="282" y2="232" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <circle cx="114" cy="114" r="10" fill={p2} stroke={INK} strokeWidth="5" />
          <line x1="286" y1="114" x2="118" y2="232" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <circle cx="286" cy="114" r="10" fill={p2} stroke={INK} strokeWidth="5" />
          {/* Yarn ball */}
          <circle cx="200" cy="182" r="56" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M156 164 Q200 138 244 164 M152 186 Q200 164 248 186 M162 210 Q200 192 238 210" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'rebel-laptop':
      return (
        <g transform="translate(0 -14)">
          <rect x="116" y="106" width="168" height="106" rx="12" fill={INK} stroke={INK} strokeWidth="7" />
          <rect x="128" y="118" width="144" height="82" rx="6" fill={p3} stroke={INK} strokeWidth="4" />
          {/* Stickers & stars on screen */}
          <path d="M162 152 C158 142, 146 144, 146 154 C146 164, 162 174, 162 174 C162 174, 178 164, 178 154 C178 144, 166 142, 162 152 Z" fill={p1} stroke={INK} strokeWidth="4" />
          <polygon points="236,134 242,150 258,150 246,160 250,176 236,166 222,176 226,160 214,150 230,150" fill={p2} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="100,214 300,214 320,244 80,244" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="172" y="224" width="56" height="10" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        </g>
      );
    case 'tattoo-flame-heart':
      return (
        <g transform="translate(0 -16)">
          {/* Tattoo flash flames behind */}
          <path d="M144 146 C126 112, 152 86, 158 110 C172 78, 200 66, 200 98 C200 66, 228 78, 242 110 C248 86, 274 112, 256 146 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          {/* Sacred heart */}
          <path d="M200 246 C140 206, 124 172, 124 146 C124 118, 146 102, 172 112 C186 118, 194 128, 200 138 C206 128, 214 118, 228 112 C254 102, 276 118, 276 146 C276 172, 260 206, 200 246 Z" fill={p1} stroke={INK} strokeWidth="7" />
          {/* Tattoo flash banner */}
          <rect x="118" y="162" width="164" height="32" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
          <line x1="142" y1="178" x2="258" y2="178" stroke={p3} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'creator-bottle':
      return (
        <g transform="translate(0 -16)">
          <rect x="174" y="88" width="52" height="22" rx="6" fill={INK} stroke={INK} strokeWidth="5" />
          <path d="M188 88 C188 70, 212 70, 212 88" fill="none" stroke={INK} strokeWidth="6" />
          <rect x="150" y="110" width="100" height="134" rx="22" fill={p3} stroke={INK} strokeWidth="7" />
          <rect x="150" y="146" width="100" height="60" fill={p1} stroke={INK} strokeWidth="6" />
          <polygon points="208,150 184,178 200,178 190,202 218,172 202,172" fill={p2} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      );
    case 'tattoo-planner':
      return (
        <g transform="translate(0 -14)">
          <rect x="134" y="100" width="124" height="146" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="154" y="120" width="84" height="44" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          {/* Spiral rings */}
          <path d="M124 124 H142 M124 150 H142 M124 176 H142 M124 202 H142 M124 228 H142" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          {/* Fountain pen tilted */}
          <polygon points="248,136 292,92 306,106 262,150" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="248,136 236,162 262,150" fill="#FFFFFF" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        </g>
      );
    case 'creator-headphones':
      return (
        <g transform="translate(0 -14)">
          <path d="M124 186 C124 114, 276 114, 276 186" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <path d="M124 186 C124 114, 276 114, 276 186" fill="none" stroke={p3} strokeWidth="8" strokeLinecap="round" />
          <rect x="102" y="166" width="36" height="66" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="262" y="166" width="36" height="66" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="186" r="24" fill={p2} stroke={INK} strokeWidth="6" />
          <rect x="192" y="168" width="16" height="24" rx="8" fill={INK} />
        </g>
      );
    case 'boss-crown-dagger':
      return (
        <g transform="translate(0 -14)">
          {/* Traditional tattoo dagger */}
          <polygon points="200,82 214,198 200,246 186,198" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          {/* Crown pierced */}
          <polygon points="134,198 148,142 178,168 200,130 222,168 252,142 266,198" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="166" y="196" width="68" height="16" rx="8" fill={p1} stroke={INK} strokeWidth="6" />
          <circle cx="200" cy="176" r="8" fill={p3} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'flaming-books':
      return (
        <g transform="translate(0 -14)">
          <path d="M134 148 C118 112, 146 88, 154 114 C168 78, 200 66, 200 100 C200 66, 232 78, 246 114 C254 88, 282 112, 266 148 Z" fill={p2} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="120" y="196" width="160" height="36" rx="8" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="130" y="158" width="144" height="36" rx="8" fill={p3} stroke={INK} strokeWidth="7" />
          <rect x="114" y="122" width="166" height="36" rx="8" fill="#18181B" stroke={INK} strokeWidth="7" />
          <line x1="142" y1="140" x2="256" y2="140" stroke="#FFFDF5" strokeWidth="5" strokeLinecap="round" />
          <line x1="154" y1="176" x2="246" y2="176" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'dagger-heart':
      return (
        <g transform="translate(0 -14)">
          <polygon points="154,94 172,82 248,224 232,234" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M200 236 C144 198, 128 166, 128 142 C128 116, 150 102, 174 112 C188 118, 194 128, 200 138 C206 128, 212 118, 226 112 C250 102, 272 116, 272 142 C272 166, 256 198, 200 236 Z" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M138 96 C150 84, 166 86, 174 96" fill="none" stroke={p2} strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'skull-tea-mug':
      return (
        <g transform="translate(0 -14)">
          <path d="M254 146 C286 146, 286 204, 252 204" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
          <path d="M254 146 C286 146, 286 204, 252 204" fill="none" stroke={p1} strokeWidth="6" strokeLinecap="round" />
          <rect x="132" y="130" width="124" height="106" rx="22" fill={p3} stroke={INK} strokeWidth="7" />
          <circle cx="194" cy="178" r="26" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" />
          <circle cx="184" cy="176" r="5.5" fill={INK} />
          <circle cx="204" cy="176" r="5.5" fill={INK} />
          <path d="M186 194 H202" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M168 116 C158 100, 174 88, 166 74 M214 116 C204 100, 220 88, 212 74" fill="none" stroke={p2} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'bookmark-ribbon':
      return (
        <g transform="translate(0 -14)">
          <polygon points="154,94 246,94 246,246 200,214 154,246" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="118" r="10" fill={p2} stroke={INK} strokeWidth="5" />
          <path d="M200 176 C182 162, 176 150, 176 140 C176 130, 184 126, 192 130 C196 132, 198 136, 200 140 C202 136, 204 132, 208 130 C216 126, 224 130, 224 140 C224 150, 218 162, 200 176 Z" fill={p3} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'antique-key':
      return (
        <g transform="translate(0 -14)">
          <circle cx="144" cy="166" r="34" fill={p2} stroke={INK} strokeWidth="7" />
          <circle cx="144" cy="166" r="14" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          <rect x="176" y="158" width="114" height="18" rx="6" fill={p2} stroke={INK} strokeWidth="7" />
          <rect x="248" y="176" width="14" height="24" rx="4" fill={p2} stroke={INK} strokeWidth="6" />
          <rect x="272" y="176" width="14" height="32" rx="4" fill={p2} stroke={INK} strokeWidth="6" />
          <rect x="174" y="190" width="66" height="32" rx="8" fill={p1} stroke={INK} strokeWidth="5.5" />
        </g>
      );
    case 'padlocked-book':
      return (
        <g transform="translate(0 -14)">
          <rect x="132" y="96" width="136" height="148" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="132" y="96" width="24" height="148" rx="8" fill={INK} />
          <path d="M180 156 V136 C180 118, 224 118, 224 136 V156" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <rect x="172" y="152" width="60" height="48" rx="10" fill={p2} stroke={INK} strokeWidth="6" />
          <circle cx="202" cy="172" r="6.5" fill={INK} />
        </g>
      );
    case 'cartoon-brain':
      return (
        <g transform="translate(0 -14)">
          <path d="M136 144 C120 112, 146 92, 158 112 C172 82, 200 72, 200 102 C204 72, 232 82, 242 112 C254 92, 280 112, 264 144 Z" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
          <path d="M134 176 C126 144, 158 122, 200 124 C242 122, 274 144, 266 176 C278 198, 256 226, 224 222 C210 232, 190 232, 176 222 C144 226, 122 198, 134 176 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M200 126 V222 M154 166 Q172 152 186 168 M214 168 Q228 152 246 166" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="176" cy="184" r="6" fill={INK} />
          <circle cx="224" cy="184" r="6" fill={INK} />
          <path d="M188 202 Q200 192 212 202" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M116 146 C108 160, 120 166, 124 156 Z" fill={p3} stroke={INK} strokeWidth="3.5" />
        </g>
      );
    case 'low-battery':
      return (
        <g transform="translate(0 -14)">
          <rect x="114" y="132" width="160" height="90" rx="16" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
          <rect x="274" y="158" width="16" height="38" rx="6" fill={INK} />
          <rect x="128" y="146" width="26" height="62" rx="6" fill={p1} stroke={INK} strokeWidth="5" />
          <polygon points="216,142 192,178 210,178 198,210 232,168 212,168" fill={p2} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      );
    case 'heart-bandaid':
      return (
        <g transform="translate(0 -14)">
          <path d="M200 242 C136 198, 118 162, 118 134 C118 104, 144 88, 170 100 C186 108, 194 120, 200 132 C206 120, 214 108, 230 100 C256 88, 282 104, 282 134 C282 162, 264 198, 200 242 Z" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="158" y="128" width="84" height="62" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" />
          <circle cx="176" cy="148" r="4" fill={INK} />
          <circle cx="200" cy="148" r="4" fill={INK} />
          <circle cx="224" cy="148" r="4" fill={INK} />
          <circle cx="176" cy="170" r="4" fill={INK} />
          <circle cx="200" cy="170" r="4" fill={INK} />
          <circle cx="224" cy="170" r="4" fill={INK} />
          <path d="M270 86 L275 98 L287 103 L275 108 L270 120 L265 108 L253 103 L265 98 Z" fill={p2} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      );
    case 'happy-pill':
      return (
        <g transform="translate(0 -14)">
          <g transform="rotate(-24 200 176)">
            <rect x="122" y="136" width="156" height="78" rx="39" fill={p3} stroke={INK} strokeWidth="7" />
            <path d="M200 136 H239 A39 39 0 0 1 239 214 H200 Z" fill={p1} stroke={INK} strokeWidth="7" />
            <circle cx="162" cy="166" r="6" fill={INK} />
            <circle cx="182" cy="166" r="6" fill={INK} />
            <path d="M162 184 Q172 196 182 184" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          </g>
        </g>
      );
    case 'storm-rainbow':
      return (
        <g transform="translate(0 -14)">
          <path d="M168 158 C184 102, 256 102, 274 158" fill="none" stroke={p1} strokeWidth="14" strokeLinecap="round" />
          <path d="M182 158 C196 116, 244 116, 258 158" fill="none" stroke={p2} strokeWidth="12" strokeLinecap="round" />
          <path d="M196 158 C206 130, 234 130, 244 158" fill="none" stroke={p3} strokeWidth="10" strokeLinecap="round" />
          <path d="M128 214 H268 C288 214, 294 186, 274 176 C272 146, 236 140, 220 156 C204 136, 162 142, 156 170 C128 170, 114 206, 128 214 Z" fill="#FFFDF5" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <polygon points="194,214 176,242 192,242 184,262 212,230 196,230" fill={p2} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      );
    case 'gold-medal':
      return (
        <g transform="translate(0 -14)">
          <polygon points="156,92 188,92 204,148 172,148" fill={p1} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="244,92 212,92 196,148 228,148" fill={p3} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <circle cx="200" cy="192" r="56" fill={p2} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="192" r="42" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          <polygon points="200,162 208,180 228,180 212,192 218,212 200,200 182,212 188,192 172,180 192,180" fill={p1} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </g>
      );
    case 'gift-box-bow':
      return (
        <g transform="translate(0 -14)">
          <path d="M168 122 C140 94, 174 74, 200 116 C226 74, 260 94, 232 122 Z" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
          <rect x="128" y="138" width="144" height="106" rx="14" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="118" y="122" width="164" height="28" rx="8" fill={p3} stroke={INK} strokeWidth="7" />
          <rect x="184" y="122" width="32" height="122" fill={p2} stroke={INK} strokeWidth="6" />
          <circle cx="200" cy="122" r="12" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'bauble-ornament':
      return (
        <g transform="translate(0 -14)">
          <circle cx="200" cy="86" r="10" fill="none" stroke={INK} strokeWidth="5" />
          <rect x="182" y="96" width="36" height="20" rx="6" fill={p2} stroke={INK} strokeWidth="6" />
          <circle cx="200" cy="180" r="68" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M138 158 Q200 132 262 158 M136 196 Q200 172 264 196" fill="none" stroke={p2} strokeWidth="10" strokeLinecap="round" />
          <polygon points="200,152 206,166 220,166 209,175 213,189 200,180 187,189 191,175 180,166 194,166" fill="#FFFDF5" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      );
    case 'cocoa-marshmallows':
      return (
        <g transform="translate(0 -14)">
          <path d="M254 148 C286 148, 286 208, 252 208" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
          <path d="M254 148 C286 148, 286 208, 252 208" fill="none" stroke={p2} strokeWidth="6" strokeLinecap="round" />
          <rect x="128" y="126" width="128" height="114" rx="22" fill={p1} stroke={INK} strokeWidth="7" />
          <rect x="148" y="102" width="30" height="26" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          <rect x="182" y="96" width="30" height="28" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          <path d="M214 126 L236 86 C244 74, 260 80, 256 94" fill="none" stroke={p3} strokeWidth="10" strokeLinecap="round" />
          <circle cx="192" cy="182" r="24" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'champagne-pop':
      return (
        <g transform="translate(0 -14)">
          {/* Twin clinking flutes */}
          <polygon points="140,122 178,122 170,182 148,182" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
          <line x1="159" y1="182" x2="159" y2="232" stroke={INK} strokeWidth="7" />
          <rect x="138" y="230" width="42" height="10" rx="5" fill={INK} />
          <polygon points="222,122 260,122 252,182 230,182" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
          <line x1="241" y1="182" x2="241" y2="232" stroke={INK} strokeWidth="7" />
          <rect x="220" y="230" width="42" height="10" rx="5" fill={INK} />
          {/* Bubbles & sparkle */}
          <circle cx="200" cy="96" r="10" fill={p1} stroke={INK} strokeWidth="4" />
          <circle cx="176" cy="84" r="7" fill={p3} stroke={INK} strokeWidth="3.5" />
          <circle cx="224" cy="84" r="7" fill={p3} stroke={INK} strokeWidth="3.5" />
        </g>
      );
    case 'firework-2027':
      return (
        <g transform="translate(0 -14)">
          <path d="M200 76 L200 108 M200 228 L200 258 M110 168 L142 168 M258 168 L290 168 M136 104 L160 128 M264 104 L240 128 M136 232 L160 208 M264 232 L240 208" stroke={p2} strokeWidth="8" strokeLinecap="round" />
          <polygon points="200,116 216,148 252,148 224,170 234,204 200,184 166,204 176,170 148,148 184,148" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="200" cy="164" r="14" fill={p3} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'countdown-clock':
      return (
        <g transform="translate(0 -14)">
          <circle cx="200" cy="170" r="68" fill={p2} stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="170" r="52" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" />
          <line x1="200" y1="170" x2="200" y2="128" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="170" x2="188" y2="138" stroke={p1} strokeWidth="7" strokeLinecap="round" />
          <circle cx="200" cy="170" r="7" fill={INK} />
          <path d="M126 104 L132 116 L144 122 L132 128 L126 140 L120 128 L108 122 L120 116 Z" fill={p3} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M274 104 L280 116 L292 122 L280 128 L274 140 L268 128 L256 122 L268 116 Z" fill={p1} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      );
    case 'spray-bottle':
      return (
        <g transform="translate(0 -14)">
          {/* Spray nozzle & trigger */}
          <path d="M168 116 L236 116 L252 104 L252 132 L168 132 Z" fill={p2} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <path d="M172 132 L152 162" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          {/* Bottle body */}
          <path d="M176 132 H214 L238 176 L238 238 C238 246, 230 250, 220 250 H164 C154 250, 146 246, 146 238 L146 184 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <rect x="164" y="188" width="56" height="40" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="4.5" />
          {/* Sparkle spray burst */}
          <path d="M266 102 L272 112 L282 117 L272 122 L266 132 L260 122 L250 117 L260 112 Z" fill={p3} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="290" cy="94" r="7" fill={p2} stroke={INK} strokeWidth="3.5" />
        </g>
      );
    case 'rubber-gloves':
      return (
        <g transform="translate(0 -14)">
          <g transform="rotate(-18 168 184)">
            <path d="M138 142 C138 112, 152 112, 154 142 L156 106 C158 92, 172 92, 172 106 L174 102 C176 88, 190 88, 190 104 L192 142 C202 134, 212 144, 202 158 L194 236 H134 Z" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
            <rect x="132" y="216" width="64" height="22" rx="6" fill={p1} stroke={INK} strokeWidth="5" />
          </g>
          <g transform="rotate(18 232 184)">
            <path d="M206 158 C196 144, 206 134, 216 142 L218 104 C218 88, 232 88, 234 102 L236 106 C236 92, 250 92, 252 106 L254 142 C256 112, 270 112, 270 142 L274 236 H214 Z" fill={p2} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
            <rect x="212" y="216" width="64" height="22" rx="6" fill={p3} stroke={INK} strokeWidth="5" />
          </g>
          <polygon points="200,88 206,102 220,104 210,114 212,128 200,120 188,128 190,114 180,104 194,102" fill={p1} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      );
    case 'retro-vacuum':
      return (
        <g transform="translate(0 -14)">
          <path d="M120 188 C120 132, 240 132, 246 188 Z" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M108 188 H258 L266 226 H102 Z" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="140" cy="228" r="18" fill={INK} />
          <circle cx="140" cy="228" r="7" fill={p2} />
          <circle cx="228" cy="228" r="18" fill={INK} />
          <circle cx="228" cy="228" r="7" fill={p2} />
          {/* Hose & nozzle */}
          <path d="M242 172 C276 164, 286 122, 258 104" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <polygon points="244,96 276,88 282,110 250,118" fill={p2} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </g>
      );
    case 'soap-bubbles':
      return (
        <g transform="translate(0 -14)">
          <circle cx="192" cy="176" r="58" fill={p3} stroke={INK} strokeWidth="7" />
          <path d="M156 144 C166 132, 182 128, 196 132" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <circle cx="176" cy="172" r="5.5" fill={INK} />
          <circle cx="208" cy="172" r="5.5" fill={INK} />
          <path d="M174 192 Q192 208 210 192" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="256" cy="126" r="24" fill={p1} stroke={INK} strokeWidth="5.5" />
          <circle cx="128" cy="122" r="18" fill={p2} stroke={INK} strokeWidth="5" />
          <circle cx="262" cy="212" r="16" fill={p2} stroke={INK} strokeWidth="5" />
        </g>
      );
    case 'laundry-basket':
      return (
        <g transform="translate(0 -14)">
          {/* Fluffy laundry mound */}
          <path d="M132 152 C126 122, 160 112, 178 128 C192 102, 228 106, 236 130 C258 120, 276 136, 268 156 Z" fill={p1} stroke={INK} strokeWidth="6.5" strokeLinejoin="round" />
          {/* Basket rim & body */}
          <rect x="122" y="148" width="156" height="22" rx="8" fill={p2} stroke={INK} strokeWidth="6.5" />
          <polygon points="132,170 268,170 250,244 150,244" fill={p3} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="168" y1="184" x2="174" y2="230" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <line x1="200" y1="184" x2="200" y2="230" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <line x1="232" y1="184" x2="226" y2="230" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'pantry-jar':
      return (
        <g transform="translate(0 -14)">
          {/* Lid */}
          <rect x="156" y="102" width="88" height="24" rx="8" fill={p2} stroke={INK} strokeWidth="6.5" />
          {/* Glass jar */}
          <rect x="138" y="126" width="124" height="118" rx="22" fill={p3} stroke={INK} strokeWidth="7" />
          {/* Custom label */}
          <rect x="154" y="156" width="92" height="58" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
          <line x1="170" y1="176" x2="230" y2="176" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <line x1="178" y1="194" x2="222" y2="194" stroke={p1} strokeWidth="5" strokeLinecap="round" />
          {/* Sparkle leaf accent */}
          <path d="M266 130 C282 114, 294 126, 278 144 C266 150, 260 140, 266 130 Z" fill={p1} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    case 'birthday-cake':
      return (
        <g transform="translate(0 -14)">
          {/* Candles & flames */}
          <rect x="166" y="102" width="12" height="32" rx="4" fill={p2} stroke={INK} strokeWidth="4.5" />
          <path d="M172 82 C180 92, 180 100, 172 102 C164 100, 164 92, 172 82 Z" fill="#FF7A00" stroke={INK} strokeWidth="3.5" />
          <rect x="194" y="96" width="12" height="38" rx="4" fill={p3} stroke={INK} strokeWidth="4.5" />
          <path d="M200 76 C208 86, 208 94, 200 96 C192 94, 192 86, 200 76 Z" fill="#FFD400" stroke={INK} strokeWidth="3.5" />
          <rect x="222" y="102" width="12" height="32" rx="4" fill={p1} stroke={INK} strokeWidth="4.5" />
          <path d="M228 82 C236 92, 236 100, 228 102 C220 100, 220 92, 228 82 Z" fill="#FF7A00" stroke={INK} strokeWidth="3.5" />
          {/* Top & bottom cake tiers */}
          <rect x="142" y="132" width="116" height="48" rx="14" fill={p2} stroke={INK} strokeWidth="7" />
          <rect x="120" y="180" width="160" height="62" rx="16" fill={p1} stroke={INK} strokeWidth="7" />
          {/* Dripping icing */}
          <path d="M122 182 H278 V200 C266 212, 250 198, 240 208 C228 218, 214 198, 200 208 C186 218, 172 198, 160 208 C148 218, 134 200, 122 204 Z" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" strokeLinejoin="round" />
          <circle cx="154" cy="224" r="5" fill={p3} />
          <circle cx="200" cy="226" r="5" fill={p2} />
          <circle cx="246" cy="224" r="5" fill={p3} />
        </g>
      );
    case 'party-balloons':
      return (
        <g transform="translate(0 -14)">
          <path d="M150 200 Q142 226 164 246 M200 196 Q204 226 192 252 M250 200 Q258 226 236 246" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="148" cy="146" rx="34" ry="44" transform="rotate(-12 148 146)" fill={p3} stroke={INK} strokeWidth="6.5" />
          <ellipse cx="252" cy="146" rx="34" ry="44" transform="rotate(12 252 146)" fill={p2} stroke={INK} strokeWidth="6.5" />
          <ellipse cx="200" cy="134" rx="38" ry="48" fill={p1} stroke={INK} strokeWidth="7" />
          <path d="M182 110 C188 100, 198 96, 208 98" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <polygon points="200,192 206,204 218,206 208,214 212,226 200,220 188,226 192,214 182,206 194,204" fill={p2} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      );
    case 'party-popper':
      return (
        <g transform="translate(0 -14)">
          {/* Popper cone tilted */}
          <polygon points="118,238 164,132 222,190" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="144" y1="178" x2="184" y2="218" stroke={p2} strokeWidth="10" strokeLinecap="round" />
          {/* Confetti explosion */}
          <path d="M214 148 Q242 120 278 118 M224 166 Q262 158 290 170 M198 134 Q206 102 226 88" fill="none" stroke={p3} strokeWidth="7" strokeLinecap="round" />
          <polygon points="264,84 270,96 284,98 274,106 276,120 264,112 252,120 254,106 244,98 258,96" fill={p2} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="292" cy="138" r="9" fill={p1} stroke={INK} strokeWidth="4" />
          <circle cx="248" cy="186" r="8" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'disco-ball':
      return (
        <g transform="translate(0 -14)">
          <line x1="200" y1="74" x2="200" y2="108" stroke={INK} strokeWidth="7" />
          <circle cx="200" cy="176" r="68" fill={p3} stroke={INK} strokeWidth="7" />
          <ellipse cx="200" cy="176" rx="34" ry="68" fill="none" stroke={INK} strokeWidth="4.5" />
          <line x1="132" y1="176" x2="268" y2="176" stroke={INK} strokeWidth="4.5" />
          <line x1="142" y1="144" x2="258" y2="144" stroke={INK} strokeWidth="4.5" />
          <line x1="142" y1="208" x2="258" y2="208" stroke={INK} strokeWidth="4.5" />
          <path d="M116 116 L122 128 L134 134 L122 140 L116 152 L110 140 L98 134 L110 128 Z" fill={p2} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M284 116 L290 128 L302 134 L290 140 L284 152 L278 140 L266 134 L278 128 Z" fill={p1} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      );
    case 'party-hat':
      return (
        <g transform="translate(0 -14)">
          <polygon points="200,98 266,242 134,242" fill={p1} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <line x1="168" y1="166" x2="232" y2="166" stroke={p2} strokeWidth="14" strokeLinecap="round" />
          <line x1="148" y1="208" x2="252" y2="208" stroke={p3} strokeWidth="14" strokeLinecap="round" />
          <circle cx="200" cy="96" r="22" fill={p2} stroke={INK} strokeWidth="6.5" />
          <circle cx="136" cy="144" r="9" fill={p3} stroke={INK} strokeWidth="4" />
          <circle cx="264" cy="144" r="9" fill={p2} stroke={INK} strokeWidth="4" />
        </g>
      );
    case 'pinata-star':
      return (
        <g transform="translate(0 -14)">
          <line x1="200" y1="74" x2="200" y2="104" stroke={INK} strokeWidth="6" />
          <polygon
            points="200,98 220,144 270,144 230,174 246,222 200,194 154,222 170,174 130,144 180,144"
            fill={p2}
            stroke={INK}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <polygon points="200,126 210,152 238,152 216,168 224,194 200,178 176,194 184,168 162,152 190,152" fill={p1} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          {/* Ribbons / tassels */}
          <line x1="154" y1="222" x2="148" y2="250" stroke={p3} strokeWidth="7" strokeLinecap="round" />
          <line x1="246" y1="222" x2="252" y2="250" stroke={p1} strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="194" x2="200" y2="246" stroke={p2} strokeWidth="7" strokeLinecap="round" />
        </g>
      );
  }
}

function renderFrameBackground(
  frame: FrameType,
  fillRef: string,
  accent: string,
): ReactNode {
  switch (frame) {
    case 'circle':
      return <circle cx="200" cy="196" r="126" fill={fillRef} stroke={INK} strokeWidth="8" />;
    case 'starburst':
      return (
        <polygon
          points="200,66 232,126 296,102 276,166 334,200 276,234 296,298 232,274 200,334 168,274 104,298 124,234 66,200 124,166 104,102 168,126"
          fill={fillRef}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      );
    case 'badge':
      return (
        <path
          d="M84 96 L316 96 L316 218 C316 276, 200 324, 200 324 C200 324, 84 276, 84 218 Z"
          fill={fillRef}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      );
    case 'ticket':
      return (
        <path
          d="M74 106 L326 106 L326 176 A20 20 0 0 0 326 216 L326 286 L74 286 L74 216 A20 20 0 0 0 74 176 Z"
          fill={fillRef}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      );
    case 'stamp':
      return (
        <rect
          x="78"
          y="88"
          width="244"
          height="220"
          rx="26"
          fill={fillRef}
          stroke={accent}
          strokeWidth="10"
        />
      );
    case 'none':
      return (
        <circle cx="200" cy="196" r="112" fill={fillRef} opacity="0.22" />
      );
  }
}

export function renderCompositionSticker({
  uid,
  motif,
  frame,
  pattern,
  motto,
  palette,
}: MotifSpec): ReactNode {
  const p1 = palette[0] ?? '#FF1476';
  const p2 = palette[1] ?? '#FFD400';
  const p3 = palette[2] ?? '#00E5FF';
  const patId = `pat-${uid}`;

  let fillRef = '#FFFFFF';
  if (pattern === 'checker') fillRef = `url(#${patId})`;
  else if (pattern === 'dots') fillRef = `url(#${patId})`;
  else if (pattern === 'stripes') fillRef = `url(#${patId})`;
  else if (frame === 'circle' || frame === 'badge') fillRef = '#FAFAFA';
  else if (frame === 'starburst') fillRef = p2;
  else if (frame === 'ticket') fillRef = '#FFFDF5';

  const lines = splitMottoLines(motto);

  return (
    <g>
      {pattern !== 'solid' && (
        <defs>
          {pattern === 'checker' && (
            <pattern id={patId} width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="#FFFFFF" />
              <rect x="0" y="0" width="16" height="16" fill="#F4F4F5" />
              <rect x="16" y="16" width="16" height="16" fill="#F4F4F5" />
            </pattern>
          )}
          {pattern === 'dots' && (
            <pattern id={patId} width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill="#FFFFFF" />
              <circle cx="12" cy="12" r="4" fill={p1} opacity="0.22" />
            </pattern>
          )}
          {pattern === 'stripes' && (
            <pattern id={patId} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
              <rect width="24" height="24" fill="#FFFFFF" />
              <rect width="10" height="24" fill={p2} opacity="0.25" />
            </pattern>
          )}
        </defs>
      )}

      {renderFrameBackground(frame, fillRef, p1)}
      {renderMotifIcon(motif, p1, p2, p3)}

      {/* Italian Motto Banner */}
      <g transform="translate(200 282)">
        <rect
          x="-128"
          y={lines.length > 1 ? -34 : -26}
          width="256"
          height={lines.length > 1 ? 68 : 52}
          rx="12"
          fill="#111111"
          stroke={p1}
          strokeWidth="6"
        />
        {lines.length === 1 ? (
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={lines[0].length > 10 ? 22 : 26}
            fontWeight="900"
            fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
            letterSpacing="0.5"
          >
            {lines[0]}
          </text>
        ) : (
          <>
            <text
              x="0"
              y="-5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="900"
              fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
            >
              {lines[0]}
            </text>
            <text
              x="0"
              y="20"
              textAnchor="middle"
              fill={p2}
              fontSize="20"
              fontWeight="900"
              fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
            >
              {lines[1]}
            </text>
          </>
        )}
      </g>
    </g>
  );
}
