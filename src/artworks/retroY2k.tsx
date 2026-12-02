import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const RETRO_Y2K_STICKERS: StickerItem[] = [
  {
    id: 'y2k-01',
    code: 'Y2K-01',
    name: 'Flip Phone Non Chiamare',
    subtitle: 'Telefono a conchiglia rosa anni 2000 con schermo pixel',
    category: 'retro-y2k',
    motto: 'NON CHIAMARE',
    prompt: 'Sticker Y2K 3000x3000 PNG trasparente, telefono flip phone rosa anni 2000 con schermo azzurro e scritta NO CALL',
    tags: ['flip phone', 'y2k', 'cellulare', 'rosa'],
    palette: ['#FF1476', '#FF77B7', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g transform="rotate(-10 200 200)">
        <rect x="234" y="54" width="18" height="44" rx="9" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <rect x="128" y="88" width="144" height="122" rx="22" fill="#FF77B7" stroke={INK} strokeWidth="8" />
        <rect x="146" y="108" width="108" height="78" rx="10" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        <text x="200" y="154" textAnchor="middle" fill={INK} fontSize="21" fontWeight="900" fontFamily="'JetBrains Mono', monospace">
          NON CHIAMA
        </text>
        <rect x="124" y="202" width="152" height="22" rx="10" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <rect x="132" y="220" width="136" height="114" rx="22" fill="#FF1476" stroke={INK} strokeWidth="8" />
        {[246, 274, 302].map((y) =>
          [160, 200, 240].map((x) => (
            <rect key={`${x}-${y}`} x={x - 14} y={y - 8} width="28" height="16" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          )),
        )}
      </g>
    ),
  },
  {
    id: 'y2k-02',
    code: 'Y2K-02',
    name: 'Smiley Acido Sciolto',
    subtitle: 'Faccina rave anni 90/2000 effetto vernice colante',
    category: 'retro-y2k',
    motto: 'ACID POP',
    prompt: 'Clip art retro pop 3000x3000 trasparente, smiley giallo acido e lime effetto colante stile rave anni 90',
    tags: ['smiley', 'acido', 'sciolto', 'rave', 'giallo'],
    palette: ['#C6FF00', '#FFD400', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`acid-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD400" />
            <stop offset="100%" stopColor="#C6FF00" />
          </linearGradient>
        </defs>
        <path
          d="M200 78 C272 78, 322 128, 322 194 C322 232, 304 260, 290 274 L290 318 C290 330, 272 330, 272 318 L272 292 C260 300, 250 302, 244 304 L244 336 C244 348, 224 348, 224 336 L224 308 C206 312, 190 312, 174 308 L174 330 C174 342, 154 342, 154 330 L154 302 C142 298, 132 294, 124 286 L124 314 C124 326, 106 326, 106 314 L106 270 C90 250, 78 224, 78 194 C78 128, 128 78, 200 78 Z"
          fill={`url(#acid-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <ellipse cx="162" cy="166" rx="14" ry="26" fill={INK} />
        <ellipse cx="238" cy="166" rx="14" ry="26" fill={INK} />
        <path d="M138 224 Q200 284 262 224" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'y2k-03',
    code: 'Y2K-03',
    name: 'Molletta Farfalla',
    subtitle: 'Clip per capelli iridescente simbolo Y2K',
    category: 'retro-y2k',
    motto: 'FARFALLA 2000',
    prompt: 'Sticker Y2K 3000x3000 PNG trasparente, farfalla iridescente ciano viola fucsia stile molletta anni 2000',
    tags: ['farfalla', 'molletta', 'y2k', 'iridescente'],
    palette: ['#A855F7', '#00E5FF', '#FF77B7', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`butt-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        <path d="M196 196 C154 88, 66 86, 76 164 C82 204, 146 218, 196 206 Z" fill={`url(#butt-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M204 196 C246 88, 334 86, 324 164 C318 204, 254 218, 204 206 Z" fill={`url(#butt-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M196 212 C142 222, 92 262, 118 304 C140 336, 188 296, 196 228 Z" fill="#FF77B7" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M204 212 C258 222, 308 262, 282 304 C260 336, 212 296, 204 228 Z" fill="#FF77B7" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="190" y="140" width="20" height="122" rx="10" fill={INK} />
        <path d="M194 142 Q174 106 154 104 M206 142 Q226 106 246 104" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'y2k-04',
    code: 'Y2K-04',
    name: 'Musicassetta Playlist Ex',
    subtitle: 'Cassetta traslucida viola con etichetta italiana',
    category: 'retro-y2k',
    motto: 'PLAYLIST EX',
    prompt: 'Clip art retro 3000x3000 PNG trasparente, musicassetta viola anni 90 con etichetta rosa PLAYLIST EX',
    tags: ['cassetta', 'musica', 'mixtape', 'retro'],
    palette: ['#A855F7', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g transform="rotate(-5 200 200)">
        <rect x="74" y="114" width="252" height="164" rx="18" fill="#A855F7" stroke={INK} strokeWidth="8" />
        <rect x="94" y="132" width="212" height="92" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <rect x="94" y="132" width="212" height="28" rx="6" fill="#FF1476" />
        <text x="200" y="153" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PLAYLIST EX
        </text>
        <circle cx="148" cy="190" r="18" fill="#E4E4E7" stroke={INK} strokeWidth="5" />
        <circle cx="252" cy="190" r="18" fill="#E4E4E7" stroke={INK} strokeWidth="5" />
        <rect x="174" y="178" width="52" height="24" rx="4" fill={INK} />
        <polygon points="118,278 282,278 268,244 132,244" fill="#7E22CE" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M168 278 C154 328, 224 334, 246 300" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'y2k-05',
    code: 'Y2K-05',
    name: 'Monitor Errore 404',
    subtitle: 'Schermo CRT anni 90 con finestra di errore d’amore',
    category: 'retro-y2k',
    motto: '404 AMORE',
    prompt: 'Sticker Y2K 3000x3000 trasparente, vecchio monitor PC anni 90 con pop up 404 AMORE NON TROVATO',
    tags: ['computer', '404', 'crt', 'errore'],
    palette: ['#E4E4E7', '#00E5FF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <rect x="164" y="274" width="72" height="24" fill="#A1A1AA" stroke={INK} strokeWidth="7" />
        <rect x="132" y="294" width="136" height="22" rx="6" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <rect x="80" y="88" width="240" height="192" rx="22" fill="#F4F4F5" stroke={INK} strokeWidth="8" />
        <rect x="104" y="112" width="192" height="136" rx="10" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        <rect x="118" y="128" width="164" height="26" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <rect x="118" y="154" width="164" height="78" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
        <text x="200" y="192" textAnchor="middle" fill={INK} fontSize="28" fontWeight="900" fontFamily="'JetBrains Mono', monospace">
          404
        </text>
        <text x="200" y="218" textAnchor="middle" fill="#FF1476" fontSize="18" fontWeight="900" fontFamily="'JetBrains Mono', monospace">
          ZERO AMORE
        </text>
      </g>
    ),
  },
  {
    id: 'y2k-06',
    code: 'Y2K-06',
    name: 'Lava Lamp Cuori',
    subtitle: 'Lampada psichedelica cromata con bolle fluttuanti',
    category: 'retro-y2k',
    motto: 'LAVA POP',
    prompt: 'Clip art retro 3000x3000 PNG trasparente, lampada lava cromata con bolle fucsia fluo fluttuanti',
    tags: ['lava lamp', 'retro', 'bolle', 'fucsia'],
    palette: ['#FF1476', '#E4E4E7', '#FFD400', '#111111'],
    render: () => (
      <g>
        <polygon points="178,70 222,70 232,112 168,112" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <polygon points="168,112 232,112 256,248 144,248" fill="#FDF2F8" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <ellipse cx="194" cy="154" rx="20" ry="26" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <circle cx="216" cy="204" r="18" fill="#FF77B7" stroke={INK} strokeWidth="5" />
        <path d="M158 244 Q200 214 242 244 Z" fill="#FF1476" />
        <polygon points="144,248 256,248 274,322 126,322" fill="#E4E4E7" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'y2k-07',
    code: 'Y2K-07',
    name: 'Pattino Flame Y2K',
    subtitle: 'Pattino a quattro ruote rosa shocking con ruote gialle',
    category: 'retro-y2k',
    motto: 'ROLLERGIRL',
    prompt: 'Sticker pop 3000x3000 trasparente, pattino a rotelle retro rosa shocking con ruote gialle e strisce ciano',
    tags: ['pattino', 'roller skate', 'retro', 'rosa'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
    render: () => (
      <g>
        <path
          d="M120 92 L204 92 L212 190 C248 194, 294 202, 294 236 L294 258 L114 258 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <polygon points="122,190 214,202 222,226 122,222" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <rect x="114" y="254" width="180" height="20" rx="6" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <circle cx="146" cy="296" r="28" fill="#FFD400" stroke={INK} strokeWidth="8" />
        <circle cx="146" cy="296" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
        <circle cx="254" cy="296" r="28" fill="#FFD400" stroke={INK} strokeWidth="8" />
        <circle cx="254" cy="296" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
        <circle cx="300" cy="284" r="14" fill="#00E5FF" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'y2k-08',
    code: 'Y2K-08',
    name: 'Digital Pet Pixel',
    subtitle: 'Portachiavi pixel pet tascabile anni 2000',
    category: 'retro-y2k',
    motto: 'PIXEL PET',
    prompt: 'Clip art Y2K 3000x3000 PNG trasparente, portachiavi giocattolo digitale azzurro con cuore pixel verde acido',
    tags: ['tamagotchi', 'pixel', 'y2k', 'giocattolo'],
    palette: ['#00E5FF', '#C6FF00', '#FF1476', '#111111'],
    render: () => (
      <g>
        <circle cx="200" cy="70" r="16" fill="none" stroke={INK} strokeWidth="7" />
        <path
          d="M200 84 C272 84, 304 166, 304 232 C304 294, 258 326, 200 326 C142 326, 96 294, 96 232 C96 166, 128 84, 200 84 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="8"
        />
        <rect x="132" y="138" width="136" height="106" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <rect x="146" y="152" width="108" height="78" rx="6" fill="#C6FF00" stroke={INK} strokeWidth="5" />
        <path d="M180 180 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 v18 h-10 v10 h-10 v10 h-10 v-10 h-10 v-10 h-10 Z" fill={INK} />
        <circle cx="152" cy="278" r="13" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <circle cx="200" cy="288" r="13" fill="#FFD400" stroke={INK} strokeWidth="6" />
        <circle cx="248" cy="278" r="13" fill="#FF1476" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'y2k-09',
    code: 'Y2K-09',
    name: 'Lip Gloss Lucido',
    subtitle: 'Tubetto gloss effetto vinile con scintille Y2K',
    category: 'retro-y2k',
    motto: 'EXTRA GLOSS',
    prompt: 'Sticker beauty Y2K 3000x3000 trasparente, tubetto di lip gloss rosa lucido con goccia brillante',
    tags: ['lip gloss', 'trucco', 'y2k', 'sparkle'],
    palette: ['#FF77B7', '#FF1476', '#FFFFFF', '#111111'],
    render: () => (
      <g transform="rotate(24 200 200)">
        <polygon points="154,96 246,96 232,254 168,254" fill="#FF77B7" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="150" y="76" width="100" height="24" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <rect x="174" y="128" width="52" height="94" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <text x="200" y="182" textAnchor="middle" fill="#FF1476" fontSize="20" fontWeight="900" transform="rotate(-90 200 176)" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          LUCIDO
        </text>
        <polygon points="178,254 222,254 212,284 188,284" fill="#FF1476" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <path d="M200 284 C216 300, 214 326, 200 326 C186 326, 184 300, 200 284 Z" fill="#FF1476" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'y2k-10',
    code: 'Y2K-10',
    name: 'CD-ROM Olografico',
    subtitle: 'Disco ottico arcobaleno con scritta a pennarello',
    category: 'retro-y2k',
    motto: 'SOLO HIT',
    prompt: 'Clip art Y2K 3000x3000 PNG trasparente, CD-ROM olografico arcobaleno con scritta a mano SOLO HIT',
    tags: ['cd', 'olografico', 'musica', 'y2k'],
    palette: ['#00E5FF', '#FF77B7', '#FFD400', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`cd-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="35%" stopColor="#E4E4E7" />
            <stop offset="70%" stopColor="#FF77B7" />
            <stop offset="100%" stopColor="#FFD400" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="120" fill={`url(#cd-${uid})`} stroke={INK} strokeWidth="8" />
        <polygon points="200,200 112,120 158,92" fill="#FFFFFF" opacity="0.55" />
        <polygon points="200,200 288,280 242,308" fill="#FFFFFF" opacity="0.55" />
        <circle cx="200" cy="200" r="36" fill="#E4E4E7" stroke={INK} strokeWidth="6" />
        <circle cx="200" cy="200" r="18" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <text x="200" y="138" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif" letterSpacing="1">
          SOLO HIT
        </text>
      </g>
    ),
  },
  {
    id: 'y2k-11',
    code: 'Y2K-11',
    name: 'Occhiali Stella Y2K',
    subtitle: 'Occhiali da sole a stella rosa traslucidi',
    category: 'retro-y2k',
    motto: 'DIVA Y2K',
    prompt: 'Sticker moda pop 3000x3000 PNG trasparente, occhiali da sole a forma di stella rosa shocking anni 2000',
    tags: ['occhiali', 'stella', 'y2k', 'rosa'],
    palette: ['#FF1476', '#FF77B7', '#FFFFFF', '#111111'],
    render: () => (
      <g transform="rotate(-6 200 200)">
        <path d="M174 186 Q200 168 226 186" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <polygon
          points="132,120 148,158 188,162 158,188 168,228 132,208 96,228 106,188 76,162 116,158"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <polygon
          points="268,120 284,158 324,162 294,188 304,228 268,208 232,228 242,188 212,162 252,158"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <line x1="106" y1="168" x2="124" y2="148" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="242" y1="168" x2="260" y2="148" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },
];
