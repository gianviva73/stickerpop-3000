import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const WESTERN_STICKERS: StickerItem[] = [
  {
    id: 'ws-01',
    code: 'WS-01',
    name: 'Stivale Cowgirl Pop',
    subtitle: 'Stivale texano fucsia con fiamme bianche e sperone',
    category: 'western',
    motto: 'COWGIRL',
    prompt: 'Clip art western pop 3000x3000 PNG trasparente, stivale texano fucsia con fiamme bianche, stella dorata e sperone',
    tags: ['stivale', 'cowgirl', 'western', 'texas', 'fucsia'],
    palette: ['#FF1476', '#FFFFFF', '#FFD400', '#111111'],
    featured: true,
    render: () => (
      <g>
        <circle cx="98" cy="280" r="22" fill="#FFD400" stroke={INK} strokeWidth="6" strokeDasharray="7 5" />
        <line x1="98" y1="280" x2="140" y2="274" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path
          d="M150 78 L254 88 L236 226 C268 238, 314 252, 314 282 C314 304, 280 314, 232 314 L132 314 L132 292 L152 292 L134 256 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <polygon points="134,292 178,292 172,324 130,324" fill="#111111" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M144 176 Q178 134 196 172 Q220 124 244 166 L236 220 L140 220 Z" fill="#FFFFFF" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <polygon points="198,104 205,120 222,122 209,133 213,150 198,141 183,150 187,133 174,122 191,120" fill="#FFD400" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'ws-02',
    code: 'WS-02',
    name: 'Ferro di Cavallo Salve',
    subtitle: 'Ferro portafortuna dorato con nastro western italiano',
    category: 'western',
    motto: 'SALVE GENTE',
    prompt: 'Sticker western 3000x3000 trasparente, ferro di cavallo oro portafortuna con fascia rosa e scritta SALVE',
    tags: ['ferro di cavallo', 'salve', 'fortuna', 'oro'],
    palette: ['#FFD400', '#FF1476', '#FFFFFF', '#111111'],
    render: () => (
      <g>
        <path
          d="M132 276 C92 228, 92 140, 140 100 C176 70, 224 70, 260 100 C308 140, 308 228, 268 276 L234 252 C262 214, 262 152, 232 128 C212 112, 188 112, 168 128 C138 152, 138 214, 166 252 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {[
          [130, 164],
          [134, 206],
          [270, 164],
          [266, 206],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill={INK} />
        ))}
        <path d="M84 226 Q200 202 316 226 L306 276 Q200 254 94 276 Z" fill="#FF1476" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <text x="200" y="256" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif" letterSpacing="2">
          SALVE
        </text>
      </g>
    ),
  },
  {
    id: 'ws-03',
    code: 'WS-03',
    name: 'Cappello Maculato',
    subtitle: 'Cappello cowboy animalier con fascia rosa e stella',
    category: 'western',
    motto: 'RODEO',
    prompt: 'Clip art 3000x3000 PNG trasparente, cappello cowboy stampa maculata ambra con fascia fucsia e stella oro',
    tags: ['cappello', 'cowboy', 'leopard', 'western'],
    palette: ['#F59E0B', '#FF1476', '#78350F', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`leo-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="#FBBF24" />
            <circle cx="10" cy="10" r="6" fill="#78350F" />
            <circle cx="26" cy="24" r="7" fill="#78350F" />
            <circle cx="28" cy="8" r="4" fill="#451A03" />
            <circle cx="11" cy="28" r="4.5" fill="#451A03" />
          </pattern>
        </defs>
        <path d="M126 206 L144 104 C156 84, 184 114, 200 114 C216 114, 244 84, 256 104 L274 206 Z" fill={`url(#leo-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M128 186 Q200 202 272 186 L276 212 Q200 228 124 212 Z" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <path
          d="M62 204 C74 248, 134 268, 200 268 C266 268, 326 248, 338 204 C310 224, 256 232, 200 232 C144 232, 90 224, 62 204 Z"
          fill={`url(#leo-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <polygon points="200,178 206,192 220,194 210,204 212,218 200,211 188,218 190,204 180,194 194,192" fill="#FFD400" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'ws-04',
    code: 'WS-04',
    name: 'Cactus Disco',
    subtitle: 'Saguaro del deserto in vaso con fiori di fico d’india',
    category: 'western',
    motto: 'DESERTO POP',
    prompt: 'Sticker pop 3000x3000 trasparente, cactus sorridente in vaso terracotta con fiori rosa shocking',
    tags: ['cactus', 'deserto', 'fiori', 'verde'],
    palette: ['#22C55E', '#FF1476', '#F97316', '#111111'],
    render: () => (
      <g>
        <path d="M174 240 L174 114 C174 88, 226 88, 226 114 L226 240 Z" fill="#22C55E" stroke={INK} strokeWidth="8" />
        <path d="M174 176 L132 176 C112 176, 112 152, 112 130 C112 114, 140 114, 140 130 L140 148 L174 148" fill="#22C55E" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M226 196 L268 196 C288 196, 288 172, 288 148 C288 132, 260 132, 260 148 L260 168 L226 168" fill="#22C55E" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="200" cy="84" r="18" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <circle cx="200" cy="84" r="6" fill="#FFD400" />
        <circle cx="126" cy="110" r="14" fill="#FF77B7" stroke={INK} strokeWidth="5" />
        <polygon points="134,234 266,234 248,320 152,320" fill="#F97316" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="122" y="218" width="156" height="28" rx="8" fill="#FB923C" stroke={INK} strokeWidth="8" />
        <circle cx="188" cy="152" r="5" fill={INK} />
        <circle cx="212" cy="152" r="5" fill={INK} />
        <path d="M192 164 Q200 172 208 164" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ws-05',
    code: 'WS-05',
    name: 'Lazo a Cuore',
    subtitle: 'Corda da rodeo intrecciata a nodo d’amore',
    category: 'western',
    motto: 'LAZO D’AMORE',
    prompt: 'Clip art western 3000x3000 trasparente, corda da rodeo dorata annodata a forma di cuore con fiocco rosa',
    tags: ['lazo', 'corda', 'rodeo', 'cuore'],
    palette: ['#F59E0B', '#FDE047', '#FF1476', '#111111'],
    render: () => (
      <g>
        <path
          d="M200 286 C116 230, 88 178, 88 138 C88 100, 120 78, 156 84 C178 88, 192 108, 200 124 C208 108, 222 88, 244 84 C280 78, 312 100, 312 138 C312 178, 284 230, 200 286 Z"
          fill="none"
          stroke={INK}
          strokeWidth="22"
          strokeLinejoin="round"
        />
        <path
          d="M200 286 C116 230, 88 178, 88 138 C88 100, 120 78, 156 84 C178 88, 192 108, 200 124 C208 108, 222 88, 244 84 C280 78, 312 100, 312 138 C312 178, 284 230, 200 286 Z"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path d="M200 286 Q216 322 270 318" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <path d="M200 286 Q216 322 270 318" fill="none" stroke="#FBBF24" strokeWidth="10" strokeLinecap="round" />
        <rect x="184" y="270" width="32" height="24" rx="8" fill="#FF1476" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'ws-06',
    code: 'WS-06',
    name: 'Stella Sceriffo',
    subtitle: 'Distintivo a sei punte con sfere dorate e scritta italiana',
    category: 'western',
    motto: 'SCERIFFO',
    prompt: 'Sticker western 3000x3000 trasparente, stella dello sceriffo oro a sei punte con scritta SCERIFFO',
    tags: ['stella', 'sceriffo', 'distintivo', 'oro'],
    palette: ['#FFD400', '#F59E0B', '#FF1476', '#111111'],
    render: () => (
      <g>
        <polygon
          points="200,74 230,144 306,138 260,200 306,262 230,256 200,326 170,256 94,262 140,200 94,138 170,144"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {[
          [200, 74],
          [306, 138],
          [306, 262],
          [200, 326],
          [94, 262],
          [94, 138],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="13" fill="#FF1476" stroke={INK} strokeWidth="6" />
        ))}
        <circle cx="200" cy="200" r="50" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <text x="200" y="207" textAnchor="middle" fill={INK} fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SCERIFFO
        </text>
      </g>
    ),
  },
  {
    id: 'ws-07',
    code: 'WS-07',
    name: 'Bandana Muccata',
    subtitle: 'Fazzoletto western annodato a macchie bianche e nere',
    category: 'western',
    motto: 'MUCCATA',
    prompt: 'Clip art cowgirl 3000x3000 PNG trasparente, bandana annodata cow print bianca e nera con nodo fucsia',
    tags: ['bandana', 'mucca', 'animalier', 'nodo'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`cowb-${uid}`} width="44" height="44" patternUnits="userSpaceOnUse">
            <rect width="44" height="44" fill="#FFFFFF" />
            <path d="M4 6 C14 2, 22 12, 16 20 C10 26, 2 18, 4 6 Z" fill="#111111" />
            <path d="M24 24 C34 18, 42 28, 36 38 C28 42, 20 34, 24 24 Z" fill="#111111" />
          </pattern>
        </defs>
        <path d="M90 120 Q200 156 310 120 L294 178 Q200 206 106 178 Z" fill={`url(#cowb-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <polygon points="184,186 122,306 176,294 202,202" fill={`url(#cowb-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <polygon points="216,186 278,306 224,294 198,202" fill={`url(#cowb-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="176" y="156" width="48" height="44" rx="14" fill="#FF1476" stroke={INK} strokeWidth="8" />
      </g>
    ),
  },
  {
    id: 'ws-08',
    code: 'WS-08',
    name: 'Revolver & Margherita',
    subtitle: 'Pistola vintage con fiorellino pop dalla canna',
    category: 'western',
    motto: 'PACE POP',
    prompt: 'Sticker pop western 3000x3000 trasparente, revolver cromato con impugnatura fucsia e margherita dalla canna',
    tags: ['revolver', 'fiore', 'margherita', 'pace'],
    palette: ['#E4E4E7', '#FFD400', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g transform="rotate(-10 200 200)">
        <path d="M148 164 L294 164 L294 194 L194 194 L194 220 L152 220 L132 294 L90 284 L120 184 Z" fill="#E4E4E7" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M122 214 L152 220 L132 294 L92 284 Z" fill="#FF1476" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="158" y="168" width="48" height="36" rx="8" fill="#A1A1AA" stroke={INK} strokeWidth="7" />
        <path d="M294 178 Q320 162 320 138" fill="none" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="320"
            cy="118"
            rx="10"
            ry="20"
            transform={`rotate(${deg} 320 132)`}
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="5"
          />
        ))}
        <circle cx="320" cy="132" r="12" fill="#FFD400" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'ws-09',
    code: 'WS-09',
    name: 'Teschio Rodeo & Rose',
    subtitle: 'Teschio longhorn ornato con rose fucsia e foglie',
    category: 'western',
    motto: 'RODEO ROSE',
    prompt: 'Clip art desert pop 3000x3000 PNG trasparente, teschio di toro longhorn con rose fucsia sulla fronte',
    tags: ['teschio', 'toro', 'rodeo', 'rose'],
    palette: ['#FAF5F0', '#FF1476', '#22C55E', '#111111'],
    render: () => (
      <g>
        <path d="M144 152 C92 140, 64 102, 72 68 C88 94, 114 114, 152 118 Z" fill="#FDE68A" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M256 152 C308 140, 336 102, 328 68 C312 94, 286 114, 248 118 Z" fill="#FDE68A" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path
          d="M144 126 C144 108, 256 108, 256 126 L266 190 L234 236 L224 316 L176 316 L166 236 L134 190 Z"
          fill="#FAF5F0"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <ellipse cx="170" cy="202" rx="16" ry="22" fill={INK} />
        <ellipse cx="230" cy="202" rx="16" ry="22" fill={INK} />
        <circle cx="176" cy="144" r="20" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <circle cx="224" cy="144" r="20" fill="#FF77B7" stroke={INK} strokeWidth="6" />
        <circle cx="200" cy="134" r="24" fill="#E11D48" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'ws-10',
    code: 'WS-10',
    name: 'Cravatta Bolo Tramonto',
    subtitle: 'Cravatta western con medaglione turchese e sole',
    category: 'western',
    motto: 'TRAMONTO WEST',
    prompt: 'Sticker western 3000x3000 trasparente, bolo tie con cordino nero, punte argento e medaglione turchese tramonto',
    tags: ['bolo tie', 'turchese', 'tramonto', 'deserto'],
    palette: ['#00E5FF', '#F97316', '#FFD400', '#111111'],
    render: () => (
      <g>
        <path d="M144 74 L178 190 L162 316" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M256 74 L222 190 L238 316" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <polygon points="154,296 170,296 164,334 152,332" fill="#E4E4E7" stroke={INK} strokeWidth="5" />
        <polygon points="230,296 246,296 248,332 236,334" fill="#E4E4E7" stroke={INK} strokeWidth="5" />
        <ellipse cx="200" cy="184" rx="58" ry="68" fill="#E4E4E7" stroke={INK} strokeWidth="8" />
        <ellipse cx="200" cy="184" rx="44" ry="54" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <circle cx="200" cy="172" r="22" fill="#FFD400" stroke={INK} strokeWidth="4" />
        <path d="M160 198 Q200 182 240 198 L234 222 Q200 240 166 222 Z" fill="#F97316" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'ws-11',
    code: 'WS-11',
    name: 'Borsa Sella Cuore',
    subtitle: 'Borsetta western con frange e borchie concho',
    category: 'western',
    motto: 'SELLA POP',
    prompt: 'Clip art cowgirl 3000x3000 trasparente, borsetta a cuore con frange western e borchia argento con pietra fucsia',
    tags: ['borsa', 'frange', 'sella', 'western'],
    palette: ['#D97706', '#FF1476', '#E4E4E7', '#111111'],
    render: () => (
      <g>
        <path d="M126 146 C126 74, 274 74, 274 146" fill="none" stroke={INK} strokeWidth="14" />
        <path d="M126 146 C126 74, 274 74, 274 146" fill="none" stroke="#F59E0B" strokeWidth="6" />
        {[128, 152, 176, 200, 224, 248, 272].map((x) => (
          <line key={x} x1={x} y1="256" x2={x} y2="322" stroke="#D97706" strokeWidth="12" strokeLinecap="round" />
        ))}
        {[128, 152, 176, 200, 224, 248, 272].map((x) => (
          <line key={`b-${x}`} x1={x} y1="256" x2={x} y2="322" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        ))}
        <path
          d="M200 288 C126 244, 102 198, 102 158 C102 124, 130 106, 162 110 C180 112, 194 128, 200 140 C206 128, 220 112, 238 110 C270 106, 298 124, 298 158 C298 198, 274 244, 200 288 Z"
          fill="#D97706"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <circle cx="200" cy="192" r="22" fill="#E4E4E7" stroke={INK} strokeWidth="6" />
        <circle cx="200" cy="192" r="9" fill="#FF1476" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
];
