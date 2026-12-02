import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const COFFEE_BAKERY_STREET_FOOD_STICKERS: StickerItem[] = [
  {
    id: 'cb-01',
    code: 'CB-01',
    name: "Tazza di Caffè d'Asporto Smiley Anni '70",
    subtitle: "Bicchiere caffè d'asporto con fascetta smiley retrò anni '70 e vapore pop",
    category: 'coffee-bakery-street-food',
    motto: 'SMILEY COFFEE',
    prompt:
      "Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, tazza di caffè d'asporto con coperchio crema e fascetta gialla smiley anni '70, contorni neri marcati stile sticker fustellato",
    tags: ['caffè', 'asporto', 'smiley', 'anni 70', 'bar', 'coffee shop', 'takeaway'],
    palette: ['#FFD400', '#FF1476', '#FEF3C7', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`cb-cup-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        {/* Steam swirls */}
        <path
          d="M168 84 C156 64, 180 54, 170 36 M206 78 C194 56, 220 46, 208 26 M244 86 C234 66, 256 56, 246 40"
          fill="none"
          stroke="#FF1476"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Cup body */}
        <path
          d="M126 134 L274 134 L248 332 C246 342, 236 348, 224 348 L176 348 C164 348, 154 342, 152 332 Z"
          fill={`url(#cb-cup-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Yellow 70s sleeve */}
        <path
          d="M134 176 L266 176 L254 294 L146 294 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Pink accent stripe */}
        <path
          d="M136 176 L264 176 L262 194 L138 194 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* 70s Smiley on sleeve */}
        <circle cx="200" cy="242" r="36" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <ellipse cx="187" cy="233" rx="4.5" ry="8" fill={INK} />
        <ellipse cx="213" cy="233" rx="4.5" ry="8" fill={INK} />
        <path
          d="M180 248 C186 264, 214 264, 220 248"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M176 247 L183 250 M224 247 L217 250" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {/* Lid */}
        <path
          d="M112 126 L288 126 L282 142 L118 142 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M126 126 L138 96 L262 96 L274 126 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <rect x="218" y="84" width="26" height="12" rx="4" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Groovy star accents */}
        <path
          d="M88 196 L94 210 L108 216 L94 222 L88 236 L82 222 L68 216 L82 210 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <circle cx="308" cy="204" r="10" fill="#FFD400" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'cb-02',
    code: 'CB-02',
    name: 'Fetta di Torta Ciliegia Diner Americano',
    subtitle: 'Torta alla ciliegia con crosta a reticolo, panna montata e piattino diner',
    category: 'coffee-bakery-street-food',
    motto: 'CHERRY PIE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, fetta di torta alla ciliegia stile diner americano con crosta dorata a reticolo e panna montata, contorni neri netti',
    tags: ['torta', 'ciliegia', 'diner', 'pasticceria', 'bakery', 'pie', 'dolci'],
    palette: ['#E11D48', '#F59E0B', '#FFFFFF', '#00E5FF'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`cb-pie-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#BE123C" />
          </linearGradient>
        </defs>
        {/* Diner plate */}
        <ellipse cx="200" cy="284" rx="134" ry="44" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        <ellipse cx="200" cy="280" rx="106" ry="28" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        {/* Cherry filling wedge */}
        <path
          d="M98 188 L292 222 L292 276 L98 256 Z"
          fill={`url(#cb-pie-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Oozing cherry drips */}
        <path
          d="M132 224 C132 248, 146 254, 146 232 M194 234 C194 264, 212 266, 212 240"
          fill="#E11D48"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="164" cy="238" r="10" fill="#9F1239" stroke={INK} strokeWidth="4" />
        <circle cx="242" cy="248" r="11" fill="#9F1239" stroke={INK} strokeWidth="4" />
        {/* Back crust rim */}
        <path
          d="M286 178 C306 184, 314 218, 294 276 L274 274 L274 218 Z"
          fill="#D97706"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Lattice top crust */}
        <path
          d="M98 188 L244 134 L298 188 L292 224 L98 188 Z"
          fill="#FBBF24"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M150 172 L228 198 M188 156 L264 196 M162 194 L250 154 M206 206 L274 172"
          stroke="#B45309"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Whipped cream & cherry */}
        <path
          d="M168 158 C156 144, 174 128, 192 134 C194 114, 224 114, 226 134 C242 130, 254 148, 238 160 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <circle cx="208" cy="112" r="16" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <path d="M210 96 C214 78, 230 70, 240 74" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <circle cx="202" cy="107" r="4" fill="#FFFFFF" />
      </g>
    ),
  },
  {
    id: 'cb-03',
    code: 'CB-03',
    name: 'Ciambella Glassata con Fulmini',
    subtitle: 'Ciambella pop glassata rosa shocking con fulmini elettrici e zuccherini Y2K',
    category: 'coffee-bakery-street-food',
    motto: 'SHOCK DOLCE',
    prompt:
      'Clip art Y2K pop 1:1 3000x3000 px PNG trasparente compatibile Canva, ciambella glassata fucsia con fulmini gialli elettrici e zuccherini colorati, contorni neri marcati stile sticker',
    tags: ['ciambella', 'donut', 'fulmini', 'pasticceria', 'bakery', 'y2k', 'dolci'],
    palette: ['#FF1476', '#FFD400', '#FBBF24', '#00E5FF'],
    render: (uid) => (
      <g>
        <defs>
          <radialGradient id={`cb-donut-${uid}`} cx="0.4" cy="0.35" r="0.65">
            <stop offset="0%" stopColor="#FF77B7" />
            <stop offset="100%" stopColor="#FF1476" />
          </radialGradient>
        </defs>
        {/* Outer dough with hollow transparent center */}
        <path
          d="M200 88 A118 118 0 1 0 200 324 A118 118 0 1 0 200 88 Z M200 166 A38 38 0 1 1 200 242 A38 38 0 1 1 200 166 Z"
          fill="#FBBF24"
          fillRule="evenodd"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Wavy pink glaze with hollow center cutout */}
        <path
          d="M200 94 C264 94, 312 142, 312 204 C312 224, 294 238, 282 224 C270 210, 260 248, 244 248 C226 248, 224 274, 200 274 C174 274, 174 246, 156 246 C138 246, 134 218, 118 228 C100 238, 88 222, 88 202 C88 140, 136 94, 200 94 Z M200 166 A38 38 0 1 1 200 242 A38 38 0 1 1 200 166 Z"
          fill={`url(#cb-donut-${uid})`}
          fillRule="evenodd"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Sprinkles */}
        <rect x="132" y="138" width="22" height="8" rx="4" transform="rotate(-24 143 142)" fill="#00E5FF" stroke={INK} strokeWidth="3.5" />
        <rect x="242" y="136" width="22" height="8" rx="4" transform="rotate(28 253 140)" fill="#FFD400" stroke={INK} strokeWidth="3.5" />
        <rect x="252" y="196" width="22" height="8" rx="4" transform="rotate(-15 263 200)" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
        <rect x="116" y="194" width="22" height="8" rx="4" transform="rotate(35 127 198)" fill="#FFD400" stroke={INK} strokeWidth="3.5" />
        {/* Lightning bolts */}
        <polygon
          points="96,74 128,74 108,112 134,112 86,166 102,122 76,122"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <polygon
          points="286,232 320,232 298,272 324,272 272,330 290,282 264,282"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'cb-04',
    code: 'CB-04',
    name: 'Croissant Croccante con Occhiali da Sole',
    subtitle: 'Cornetto francese dorato con occhiali da sole retrò e sorriso sicuro',
    category: 'coffee-bakery-street-food',
    motto: 'CROISSANT COOL',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, croissant croccante dorato che indossa occhiali da sole neri e fucsia anni 90 con sorriso sornione, contorni neri netti',
    tags: ['croissant', 'cornetto', 'occhiali', 'pasticceria', 'bakery', 'colazione'],
    palette: ['#F59E0B', '#FDE047', '#FF1476', '#111111'],
    render: (uid) => (
      <g transform="rotate(-6 200 200)">
        <defs>
          <linearGradient id={`cb-crois-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Left & right horn tips */}
        <path
          d="M66 254 C54 218, 76 174, 114 152 C142 122, 258 122, 286 152 C324 174, 346 218, 334 254 C324 274, 294 268, 272 252 C232 240, 168 240, 128 252 C106 268, 76 274, 66 254 Z"
          fill={`url(#cb-crois-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Layered pastry ridges */}
        <path
          d="M126 144 C118 184, 122 222, 134 250 M274 144 C282 184, 278 222, 266 250 M162 130 C158 176, 160 218, 168 244 M238 130 C242 176, 240 218, 232 244"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Center puff */}
        <ellipse cx="200" cy="186" rx="46" ry="52" fill="#FBBF24" stroke={INK} strokeWidth="7" />
        {/* Cool Y2K sunglasses */}
        <path
          d="M124 168 L190 168 C192 198, 174 208, 154 208 C132 208, 120 194, 124 168 Z"
          fill={INK}
          stroke="#FF1476"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M210 168 L276 168 C280 194, 268 208, 246 208 C226 208, 208 198, 210 168 Z"
          fill={INK}
          stroke="#FF1476"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <line x1="188" y1="176" x2="212" y2="176" stroke="#FF1476" strokeWidth="6" />
        {/* Lens shine */}
        <line x1="138" y1="176" x2="152" y2="196" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <line x1="224" y1="176" x2="238" y2="196" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        {/* Confident smirk */}
        <path d="M184 222 Q204 232 222 216" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {/* Sparkles */}
        <circle cx="94" cy="116" r="8" fill="#FFD400" stroke={INK} strokeWidth="4" />
        <circle cx="308" cy="118" r="10" fill="#FF1476" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'cb-05',
    code: 'CB-05',
    name: 'Insegna Luminosa "But First, Coffee"',
    subtitle: 'Tabellone neon retrò da coffee shop con scritta luminosa e tazzina pop',
    category: 'coffee-bakery-street-food',
    motto: 'BUT FIRST, COFFEE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, insegna luminosa al neon rosa e ciano con scritta BUT FIRST COFFEE e tazzina fumante su fondo scuro da diner',
    tags: ['neon', 'insegna', 'but first coffee', 'coffee shop', 'bar', 'retrò'],
    palette: ['#111111', '#FF1476', '#00E5FF', '#FFD400'],
    featured: true,
    render: () => (
      <g transform="rotate(-3 200 200)">
        {/* Sign housing */}
        <rect x="46" y="88" width="308" height="224" rx="28" fill="#18181B" stroke={INK} strokeWidth="9" />
        {/* Outer neon pink frame */}
        <rect x="60" y="102" width="280" height="196" rx="20" fill="none" stroke="#FF1476" strokeWidth="7" />
        {/* Inner neon cyan frame */}
        <rect x="70" y="112" width="260" height="176" rx="14" fill="none" stroke="#00E5FF" strokeWidth="4" strokeDasharray="16 8" />
        {/* Mini neon coffee cup */}
        <path d="M184 128 Q180 116 190 110 M204 126 Q200 114 210 108" fill="none" stroke="#FFD400" strokeWidth="4" strokeLinecap="round" />
        <path d="M178 136 L218 136 L212 162 L184 162 Z" fill="#FFD400" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        <path d="M216 140 C228 140, 228 156, 214 156" fill="none" stroke="#FFD400" strokeWidth="4" strokeLinecap="round" />
        {/* Neon text */}
        <text
          x="200"
          y="206"
          textAnchor="middle"
          fill="#00E5FF"
          fontSize="30"
          fontWeight="900"
          letterSpacing="2"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          BUT FIRST,
        </text>
        <text
          x="200"
          y="258"
          textAnchor="middle"
          fill="#FF1476"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          fontSize="44"
          fontWeight="900"
          letterSpacing="2"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          COFFEE
        </text>
        {/* Corner neon bulbs */}
        <circle cx="80" cy="122" r="5" fill="#FFD400" />
        <circle cx="320" cy="122" r="5" fill="#FFD400" />
        <circle cx="80" cy="278" r="5" fill="#FFD400" />
        <circle cx="320" cy="278" r="5" fill="#FFD400" />
      </g>
    ),
  },
  {
    id: 'cb-06',
    code: 'CB-06',
    name: 'Frappè alla Fragola con Due Cannucce e Cuori',
    subtitle: 'Coppa milkshake retrò alla fragola con panna, due cannucce a righe e cuoricini',
    category: 'coffee-bakery-street-food',
    motto: 'FRAGOLA POP',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, frappè milkshake alla fragola in bicchiere vintage da diner con panna montata, due cannucce a righe e cuoricini fluttuanti, contorni neri marcati',
    tags: ['frappè', 'milkshake', 'fragola', 'cannucce', 'cuori', 'diner', 'bar'],
    palette: ['#FF77B7', '#FF1476', '#00E5FF', '#FFFFFF'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`cb-shake-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9A8D4" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        {/* Two striped straws */}
        <path d="M174 148 L140 58 L116 48" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M174 148 L140 58 L116 48" fill="none" stroke="#00E5FF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M226 148 L262 56 L288 48" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M226 148 L262 56 L288 48" fill="none" stroke="#FFD400" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Fluted glass base */}
        <ellipse cx="200" cy="340" rx="54" ry="14" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <rect x="184" y="302" width="32" height="38" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        {/* Glass bowl */}
        <path
          d="M124 166 L276 166 L248 294 C244 308, 224 316, 200 316 C176 316, 156 308, 152 294 Z"
          fill={`url(#cb-shake-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Vertical glass ribs */}
        <line x1="162" y1="176" x2="174" y2="300" stroke="#FFFFFF" strokeWidth="4" opacity="0.65" />
        <line x1="200" y1="176" x2="200" y2="306" stroke="#FFFFFF" strokeWidth="4" opacity="0.65" />
        <line x1="238" y1="176" x2="226" y2="300" stroke="#FFFFFF" strokeWidth="4" opacity="0.65" />
        {/* Whipped cream */}
        <path
          d="M122 168 C116 144, 144 134, 158 144 C162 114, 238 114, 242 144 C256 134, 284 144, 278 168 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Cherry on top */}
        <circle cx="200" cy="112" r="18" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="194" cy="106" r="4.5" fill="#FFFFFF" />
        {/* Floating pop hearts */}
        <path
          d="M92 148 C86 136, 70 138, 70 152 C70 166, 92 178, 92 178 C92 178, 114 166, 114 152 C114 138, 98 136, 92 148 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M312 162 C307 152, 294 154, 294 165 C294 176, 312 186, 312 186 C312 186, 330 176, 330 165 C330 154, 317 152, 312 162 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'cb-07',
    code: 'CB-07',
    name: 'Moka Vintage che Sbuffa Cuori',
    subtitle: 'Caffettiera moka italiana ottagonale retrò che sbuffa cuoricini dal beccuccio',
    category: 'coffee-bakery-street-food',
    motto: 'MOKA LOVE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, caffettiera moka vintage ottagonale turchese e argento che sbuffa cuori rosa shocking, contorni neri marcati stile sticker',
    tags: ['moka', 'caffettiera', 'caffè', 'cuori', 'vintage', 'italiano', 'bar'],
    palette: ['#00E5FF', '#E4E4E7', '#FF1476', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`cb-moka-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
        </defs>
        {/* Bakelite handle */}
        <path
          d="M242 152 L294 152 C314 152, 318 176, 304 204 L276 264 L256 254 L280 184 L244 184 Z"
          fill="#27272A"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Spout */}
        <polygon points="134,132 94,142 128,174" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Top octagonal chamber */}
        <polygon
          points="132,126 254,126 238,224 148,224"
          fill={`url(#cb-moka-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <line x1="172" y1="126" x2="178" y2="224" stroke={INK} strokeWidth="5" />
        <line x1="214" y1="126" x2="208" y2="224" stroke={INK} strokeWidth="5" />
        {/* Center collar */}
        <rect x="142" y="222" width="102" height="18" rx="4" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        {/* Bottom boiler */}
        <polygon
          points="146,240 240,240 264,334 122,334"
          fill="#E4E4E7"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <line x1="176" y1="240" x2="168" y2="334" stroke={INK} strokeWidth="5" />
        <line x1="210" y1="240" x2="218" y2="334" stroke={INK} strokeWidth="5" />
        {/* Lid & knob */}
        <polygon points="128,126 258,126 226,102 160,102" fill="#00E5FF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="180" y="80" width="26" height="22" rx="6" fill="#27272A" stroke={INK} strokeWidth="6" />
        {/* Puffing hearts */}
        <path
          d="M78 108 C73 98, 59 100, 59 110 C59 120, 78 130, 78 130 C78 130, 97 120, 97 110 C97 100, 83 98, 78 108 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M104 68 C97 54, 78 56, 78 72 C78 88, 104 102, 104 102 C104 102, 130 88, 130 72 C130 56, 111 54, 104 68 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'cb-08',
    code: 'CB-08',
    name: 'Fetta di Pizza Colante Pop Art',
    subtitle: 'Trancio di pizza fumante stile fumetto Pop Art con formaggio filante',
    category: 'coffee-bakery-street-food',
    motto: 'PIZZA POP',
    prompt:
      'Clip art fumetto Pop Art 1:1 3000x3000 px PNG trasparente compatibile Canva, fetta di pizza colante con formaggio filante giallo, salame piccante e linee d azione fumetto, contorni neri marcati',
    tags: ['pizza', 'street food', 'pop art', 'fumetto', 'formaggio', 'food truck'],
    palette: ['#FFD400', '#E11D48', '#F59E0B', '#00E5FF'],
    render: () => (
      <g transform="rotate(8 200 200)">
        {/* Comic starburst action lines */}
        <path
          d="M74 102 L96 122 M324 106 L300 124 M334 218 L306 214 M76 226 L102 220"
          stroke="#00E5FF"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Golden puffy crust */}
        <path
          d="M84 102 C148 76, 252 76, 316 102 C332 108, 330 134, 310 138 L90 138 C70 134, 68 108, 84 102 Z"
          fill="#F59E0B"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Cheese slice triangle with drips */}
        <path
          d="M96 134 L304 134 L264 224 C272 246, 254 258, 246 240 L204 334 C198 346, 192 346, 186 332 L162 272 C152 292, 134 282, 144 252 L96 134 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Extra cheese melt drop */}
        <circle cx="196" cy="352" r="9" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Pepperoni slices */}
        <circle cx="152" cy="176" r="24" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="144" cy="170" r="4" fill="#FCA5A5" />
        <circle cx="160" cy="184" r="3" fill="#FCA5A5" />
        <circle cx="242" cy="174" r="22" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="236" cy="168" r="4" fill="#FCA5A5" />
        <circle cx="198" cy="242" r="22" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="192" cy="236" r="4" fill="#FCA5A5" />
        {/* Basil leaf pop */}
        <ellipse cx="196" cy="164" rx="14" ry="8" transform="rotate(-20 196 164)" fill="#22C55E" stroke={INK} strokeWidth="5" />
        {/* Comic halftone dots */}
        <circle cx="122" cy="154" r="3.5" fill="#EA580C" />
        <circle cx="272" cy="152" r="3.5" fill="#EA580C" />
        <circle cx="222" cy="204" r="3.5" fill="#EA580C" />
      </g>
    ),
  },
  {
    id: 'cb-09',
    code: 'CB-09',
    name: 'Barattolo Biscotti Teschio Zuccherato',
    subtitle: 'Barattolo da pasticceria ribelle con biscotti, teschio pop e ossa di zucchero',
    category: 'coffee-bakery-street-food',
    motto: 'SUGAR SKULL',
    prompt:
      'Clip art pop-punk 1:1 3000x3000 px PNG trasparente compatibile Canva, barattolo di biscotti vintage pastello con etichetta teschio e ossa incrociate zuccherate e fiocco rosa, contorni neri netti',
    tags: ['biscotti', 'barattolo', 'teschio', 'pasticceria', 'bakery', 'zucchero', 'punk'],
    palette: ['#A5F3FC', '#FF1476', '#FBBF24', '#FFFFFF'],
    render: () => (
      <g>
        {/* Jar body */}
        <rect x="98" y="128" width="204" height="206" rx="34" fill="#CFFAFE" stroke={INK} strokeWidth="8" />
        {/* Cookies stacked inside */}
        <circle cx="146" cy="290" r="28" fill="#D97706" stroke={INK} strokeWidth="6" />
        <circle cx="250" cy="292" r="28" fill="#F59E0B" stroke={INK} strokeWidth="6" />
        <circle cx="152" cy="176" r="26" fill="#F59E0B" stroke={INK} strokeWidth="6" />
        <circle cx="246" cy="176" r="26" fill="#D97706" stroke={INK} strokeWidth="6" />
        <circle cx="142" cy="172" r="4" fill={INK} />
        <circle cx="252" cy="180" r="4" fill={INK} />
        {/* Jar neck & lid */}
        <rect x="122" y="102" width="156" height="28" rx="10" fill="#FF1476" stroke={INK} strokeWidth="8" />
        <circle cx="200" cy="80" r="22" fill="#FFD400" stroke={INK} strokeWidth="7" />
        {/* Crossed sugary bones */}
        <line x1="142" y1="224" x2="258" y2="294" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <line x1="142" y1="224" x2="258" y2="294" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
        <line x1="258" y1="224" x2="142" y2="294" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <line x1="258" y1="224" x2="142" y2="294" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
        {/* Cute sugary skull badge */}
        <circle cx="200" cy="240" r="42" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <rect x="178" y="266" width="44" height="22" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <line x1="190" y1="270" x2="190" y2="286" stroke={INK} strokeWidth="5" />
        <line x1="200" y1="270" x2="200" y2="286" stroke={INK} strokeWidth="5" />
        <line x1="210" y1="270" x2="210" y2="286" stroke={INK} strokeWidth="5" />
        {/* Heart eyes on skull */}
        <circle cx="183" cy="238" r="10" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <circle cx="217" cy="238" r="10" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <polygon points="200,248 194,258 206,258" fill={INK} />
        {/* Pink sugar bow on skull */}
        <polygon points="200,198 176,184 176,208" fill="#FF1476" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <polygon points="200,198 224,184 224,208" fill="#FF1476" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="200" cy="197" r="6" fill="#FFD400" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'cb-10',
    code: 'CB-10',
    name: 'Cono Gelato Groovy "Stay Cool"',
    subtitle: 'Cono gelato doppio gusto anni 70 con scritta groovy Stay Cool',
    category: 'coffee-bakery-street-food',
    motto: 'STAY COOL',
    prompt:
      'Clip art groovy anni 70 1:1 3000x3000 px PNG trasparente compatibile Canva, cono gelato doppio gusto menta e fragola con cartiglio ondulato STAY COOL, contorni neri netti stile adesivo',
    tags: ['gelato', 'cono', 'stay cool', 'groovy', 'pasticceria', 'estate', 'dolci'],
    palette: ['#4ADE80', '#FF1476', '#FBBF24', '#00E5FF'],
    render: () => (
      <g>
        {/* Waffle cone */}
        <polygon points="134,194 266,194 200,348" fill="#F59E0B" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path
          d="M152 216 L240 248 M168 256 L224 278 M246 214 L158 248 M232 254 L176 278"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Bottom mint scoop */}
        <path
          d="M120 194 C112 152, 148 134, 200 134 C252 134, 288 152, 280 194 C264 212, 248 188, 232 204 C216 218, 202 192, 184 206 C166 218, 146 196, 120 194 Z"
          fill="#4ADE80"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Top pink scoop */}
        <path
          d="M138 142 C136 94, 174 74, 200 74 C226 74, 264 94, 262 142 C244 156, 224 140, 200 152 C176 140, 156 156, 138 142 Z"
          fill="#FF4791"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Cherry */}
        <circle cx="200" cy="64" r="15" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="195" cy="59" r="4" fill="#FFFFFF" />
        {/* Groovy STAY COOL banner */}
        <rect
          x="90"
          y="214"
          width="220"
          height="52"
          rx="26"
          transform="rotate(-5 200 240)"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="7"
        />
        <text
          x="200"
          y="248"
          textAnchor="middle"
          transform="rotate(-5 200 240)"
          fill={INK}
          fontSize="26"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          STAY COOL
        </text>
      </g>
    ),
  },
  {
    id: 'cb-11',
    code: 'CB-11',
    name: "Mano Cartone Anni '30 con Espresso",
    subtitle: "Mano guantata stile cartone animato anni '30 che regge tazzina espresso",
    category: 'coffee-bakery-street-food',
    motto: 'ESPRESSO TIME',
    prompt:
      "Clip art rubber-hose anni 30 1:1 3000x3000 px PNG trasparente compatibile Canva, mano bianca guantata stile cartone animato anni 30 che regge piattino e tazzina di espresso fumante, contorni neri marcati",
    tags: ['espresso', 'mano', 'cartone anni 30', 'rubber hose', 'caffè', 'vintage', 'bar'],
    palette: ['#FFFFFF', '#FF1476', '#FFD400', '#111111'],
    render: () => (
      <g>
        {/* Steam */}
        <path
          d="M196 108 C184 88, 210 76, 198 56 M226 108 C216 88, 240 76, 228 58"
          fill="none"
          stroke="#FF1476"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Saucer */}
        <ellipse cx="212" cy="214" rx="88" ry="20" fill="#FFD400" stroke={INK} strokeWidth="8" />
        {/* Espresso cup */}
        <path
          d="M160 132 L264 132 L250 198 C246 212, 230 216, 212 216 C194 216, 178 212, 174 198 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <ellipse cx="212" cy="132" rx="52" ry="11" fill="#78350F" stroke={INK} strokeWidth="6" />
        <path
          d="M262 146 C288 146, 290 184, 256 184"
          fill="none"
          stroke={INK}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M262 146 C288 146, 290 184, 256 184"
          fill="none"
          stroke="#FF1476"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* 1930s rubber-hose gloved hand holding saucer */}
        <path
          d="M72 308 L108 268 C118 242, 134 224, 158 220 C178 216, 206 218, 232 222 C246 224, 248 244, 230 248 L194 248 L224 260 C238 266, 234 284, 216 284 L182 276 L204 294 C216 304, 204 322, 186 314 L152 296 L112 342 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Glove cuff */}
        <path
          d="M54 316 L84 286 L124 328 L94 356 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* 3 classic cartoon glove lines */}
        <line x1="122" y1="274" x2="148" y2="254" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="132" y1="286" x2="158" y2="266" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="142" y1="298" x2="168" y2="278" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
];
