import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const ANTI_VALENTINE_HEARTBREAKER_STICKERS: StickerItem[] = [
  {
    id: 'avh-01',
    code: 'AVH-01',
    name: 'Cuore Spezzato con Spille',
    subtitle: 'Cuore spezzato ricucito con spille da balia cromate',
    category: 'anti-valentine',
    motto: 'RICUCITO',
    prompt: 'Clip art vettoriale die-cut 3000x3000 px sfondo trasparente, cuore spezzato rosa shocking ricucito con tre spille da balia argentate, contorno nero spesso stile pop anti-valentine',
    tags: ['cuore', 'spille', 'rotto', 'punk', 'anti-valentine'],
    palette: ['#FF1476', '#FF77B7', '#E4E4E7', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF4791" />
            <stop offset="100%" stopColor="#D80B5E" />
          </linearGradient>
        </defs>
        <path
          d="M196 128 C176 82, 110 78, 86 126 C64 170, 95 232, 194 316 L184 258 L203 216 L186 174 Z"
          fill={`url(#grad-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M206 128 C228 82, 294 78, 316 126 C338 170, 306 234, 206 318 L216 258 L197 216 L214 174 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path d="M106 134 C112 114, 134 106, 152 114" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
        {[156, 206, 256].map((y, idx) => (
          <g key={y} transform={`translate(200 ${y}) rotate(${idx === 1 ? -8 : 10})`}>
            <rect x="-36" y="-8" width="72" height="16" rx="8" fill="#E4E4E7" stroke={INK} strokeWidth="5" />
            <circle cx="-26" cy="0" r="5" fill={INK} />
            <rect x="14" y="-10" width="18" height="20" rx="5" fill="#D4D4D8" stroke={INK} strokeWidth="4" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'avh-02',
    code: 'AVH-02',
    name: 'Caramella Mollalo',
    subtitle: 'Cuoricino caramella 3D con scritta ironica in italiano',
    category: 'anti-valentine',
    motto: 'MOLLALO',
    prompt: 'Sticker pop 3000x3000 PNG trasparente, caramella a forma di cuore rosa pastello 3D con scritta italiana MOLLALO in grassetto scuro, stile anni 2000',
    tags: ['caramella', 'mollalo', 'cuore', 'pastel', 'italiano'],
    palette: ['#F9A8D4', '#F472B6', '#FF1476', '#111111'],
    featured: true,
    render: (uid) => (
      <g transform="rotate(-7 200 200)">
        <defs>
          <linearGradient id={`candy-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>
        <path
          d="M200 326 C110 264, 72 204, 72 150 C72 104, 112 78, 152 84 C178 88, 194 108, 200 124 C206 108, 222 88, 248 84 C288 78, 328 104, 328 150 C328 204, 290 264, 200 326 Z"
          transform="translate(0 16)"
          fill="#DB2777"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M200 326 C110 264, 72 204, 72 150 C72 104, 112 78, 152 84 C178 88, 194 108, 200 124 C206 108, 222 88, 248 84 C288 78, 328 104, 328 150 C328 204, 290 264, 200 326 Z"
          fill={`url(#candy-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <text x="200" y="208" textAnchor="middle" fill="#831843" fontSize="38" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif" letterSpacing="-1">
          MOLLALO
        </text>
      </g>
    ),
  },
  {
    id: 'avh-03',
    code: 'AVH-03',
    name: 'Pozione Veleno',
    subtitle: 'Boccetta alchemica acida con tappo teschio e scritta Veleno',
    category: 'anti-valentine',
    motto: 'VELENO',
    prompt: 'Clip art adesivo 3000x3000 PNG trasparente, boccetta di pozione con liquido verde lime frizzante, tappo a teschio ed etichetta VELENO',
    tags: ['veleno', 'pozione', 'lime', 'teschio'],
    palette: ['#C6FF00', '#7C3AED', '#FF1476', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`tox-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D9FF3F" />
            <stop offset="100%" stopColor="#84CC16" />
          </linearGradient>
        </defs>
        <rect x="166" y="102" width="68" height="44" rx="8" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <circle cx="200" cy="82" r="26" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <circle cx="190" cy="80" r="5" fill={INK} />
        <circle cx="210" cy="80" r="5" fill={INK} />
        <path
          d="M162 144 L238 144 L302 246 C318 272, 300 326, 260 326 L140 326 C100 326, 82 272, 98 246 Z"
          fill="#F4F4F5"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M126 218 Q162 204 200 220 Q238 236 274 218 L294 252 C306 274, 290 314, 256 314 L144 314 C110 314, 94 274, 106 252 Z"
          fill={`url(#tox-${uid})`}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="132" y="242" width="136" height="44" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <text x="200" y="273" textAnchor="middle" fill="#FF1476" fontSize="26" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          VELENO
        </text>
      </g>
    ),
  },
  {
    id: 'avh-04',
    code: 'AVH-04',
    name: 'Pugnale Mai Più',
    subtitle: 'Pugnale old-school con nastro satinato italiano',
    category: 'anti-valentine',
    motto: 'MAI PIÙ',
    prompt: 'Tattoo flash sticker 3000x3000 trasparente, pugnale cromato con elsa dorata e cartiglio fucsia con scritta MAI PIÙ',
    tags: ['pugnale', 'mai più', 'tattoo', 'nastro'],
    palette: ['#E4E4E7', '#FF1476', '#FFD400', '#111111'],
    render: (uid) => (
      <g transform="rotate(14 200 200)">
        <defs>
          <linearGradient id={`blade-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#D4D4D8" />
            <stop offset="100%" stopColor="#E4E4E7" />
          </linearGradient>
        </defs>
        <path d="M200 326 L176 170 L224 170 Z" fill={`url(#blade-${uid})`} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <line x1="200" y1="172" x2="200" y2="320" stroke={INK} strokeWidth="5" />
        <path d="M144 162 Q200 184 256 162 L248 144 Q200 162 152 144 Z" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="186" y="88" width="28" height="62" rx="8" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <circle cx="200" cy="76" r="16" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <path d="M84 216 Q200 194 316 216 L304 266 Q200 244 96 266 Z" fill="#FF1476" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <text x="200" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          MAI PIÙ
        </text>
      </g>
    ),
  },
  {
    id: 'avh-05',
    code: 'AVH-05',
    name: 'Timbro Annullato',
    subtitle: 'Bacio rossetto con timbro di chiusura definitiva',
    category: 'anti-valentine',
    motto: 'ANNULLATO',
    prompt: 'Clip art pop 3000x3000 PNG trasparente, impronta di labbra rosso fucsia sormontata da timbro rettangolare ANNULLATO',
    tags: ['rossetto', 'bacio', 'annullato', 'timbro'],
    palette: ['#FF1476', '#E11D48', '#FFFFFF', '#111111'],
    render: () => (
      <g>
        <g transform="translate(200 175) rotate(-12)">
          <path
            d="M-110 8 C-74 -46, -24 -48, 0 -22 C24 -48, 74 -46, 110 8 C72 68, 28 74, 0 58 C-28 74, -72 68, -110 8 Z"
            fill="#FF1476"
            stroke={INK}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path d="M-86 8 Q0 -2 86 8 Q0 24 -86 8 Z" fill="#831843" stroke={INK} strokeWidth="5" />
        </g>
        <g transform="translate(200 242) rotate(8)">
          <rect x="-126" y="-34" width="252" height="68" rx="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="8" />
          <text x="0" y="12" textAnchor="middle" fill="#E11D48" fontSize="32" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
            ANNULLATO
          </text>
        </g>
      </g>
    ),
  },
  {
    id: 'avh-06',
    code: 'AVH-06',
    name: 'Cuore Fiammeggiante',
    subtitle: 'Cuore sacro pop avvolto da lingue di fuoco e scritta',
    category: 'anti-valentine',
    motto: 'SPEZZA CUORI',
    prompt: 'Sticker heartbreaker 3000x3000 PNG trasparente, cuore fucsia con fiamme arancio-oro e fascia bianca SPEZZA CUORI',
    tags: ['fiamma', 'fuoco', 'cuore', 'spezza cuori'],
    palette: ['#FF1476', '#FF5722', '#FFD400', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`flame-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FF5722" />
            <stop offset="100%" stopColor="#FFD400" />
          </linearGradient>
        </defs>
        <path
          d="M200 58 C218 88, 240 84, 246 112 C270 96, 286 122, 272 152 C298 158, 304 198, 274 220 L126 220 C96 198, 102 158, 128 152 C114 122, 130 96, 154 112 C160 84, 182 88, 200 58 Z"
          fill={`url(#flame-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M200 330 C118 272, 88 220, 88 176 C88 136, 120 114, 156 118 C178 120, 192 138, 200 154 C208 138, 222 120, 244 118 C280 114, 312 136, 312 176 C312 220, 282 272, 200 330 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <rect x="86" y="206" width="228" height="48" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <text x="200" y="239" textAnchor="middle" fill={INK} fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SPEZZA CUORI
        </text>
      </g>
    ),
  },
  {
    id: 'avh-07',
    code: 'AVH-07',
    name: 'Cuore Disco Rotto',
    subtitle: 'Sfera specchiata da discoteca spezzata in due',
    category: 'anti-valentine',
    motto: 'DISCO ROTTO',
    prompt: 'Clip art 3000x3000 trasparente, cuore formato da tessere specchiate da disco ball spezzato al centro con bagliori rosa',
    tags: ['disco', 'specchio', 'festa', 'rotto'],
    palette: ['#E4E4E7', '#94A3B8', '#FF1476', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`disco-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#E4E4E7" />
            <rect x="0" y="0" width="12" height="12" fill="#FFFFFF" />
            <rect x="12" y="12" width="12" height="12" fill="#CBD5E1" />
            <path d="M0 0 H24 M0 12 H24 M0 0 V24 M12 0 V24" stroke="#64748B" strokeWidth="1.5" />
          </pattern>
        </defs>
        <path
          d="M194 128 C174 82, 108 78, 84 126 C62 170, 92 234, 194 318 L184 246 L202 204 L184 166 Z"
          fill={`url(#disco-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M210 132 C232 86, 298 82, 320 130 C342 174, 310 238, 210 322 L220 250 L202 208 L220 170 Z"
          fill={`url(#disco-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path d="M98 94 L106 72 L114 94 L136 102 L114 110 L106 132 L98 110 L76 102 Z" fill="#FF1476" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'avh-08',
    code: 'AVH-08',
    name: 'Ticket Club Single',
    subtitle: 'Biglietto d’ingresso VIP al club dei single',
    category: 'anti-valentine',
    motto: 'CLUB SINGLE',
    prompt: 'Sticker pop 3000x3000 trasparente, biglietto giallo e fucsia traforato con scritta CLUB SINGLE INGRESSO VIP',
    tags: ['ticket', 'single', 'vip', 'giallo'],
    palette: ['#FFD400', '#FF1476', '#FFFFFF', '#111111'],
    render: () => (
      <g transform="rotate(-10 200 200)">
        <path
          d="M72 132 L106 132 A16 16 0 0 0 138 132 L262 132 A16 16 0 0 0 294 132 L328 132 L328 176 A22 22 0 0 0 328 220 L328 268 L294 268 A16 16 0 0 0 262 268 L138 268 A16 16 0 0 0 106 268 L72 268 L72 220 A22 22 0 0 0 72 176 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <rect x="94" y="148" width="212" height="104" rx="8" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="8 6" />
        <line x1="258" y1="148" x2="258" y2="252" stroke={INK} strokeWidth="4" strokeDasharray="6 6" />
        <text x="176" y="196" textAnchor="middle" fill={INK} fontSize="32" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SINGLE
        </text>
        <text x="176" y="234" textAnchor="middle" fill="#FF1476" fontSize="30" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CLUB VIP
        </text>
      </g>
    ),
  },
  {
    id: 'avh-09',
    code: 'AVH-09',
    name: 'Cuore Cromato Sciolto',
    subtitle: 'Cuore liquido effetto cromo rosa Y2K con gocce',
    category: 'anti-valentine',
    motto: 'CUORE LIQUIDO',
    prompt: 'Clip art 3000x3000 PNG trasparente, cuore effetto cromo liquido rosa lucido che cola con gocce e contorno nero',
    tags: ['cromo', 'liquido', 'sciolto', 'gocce'],
    palette: ['#FF77B7', '#FF1476', '#E4E4E7', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`chrome-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FF77B7" />
            <stop offset="70%" stopColor="#FF1476" />
            <stop offset="100%" stopColor="#831843" />
          </linearGradient>
        </defs>
        <path
          d="M200 278 C194 278, 190 328, 178 328 C166 328, 170 270, 152 258 C100 220, 74 176, 74 136 C74 96, 110 72, 150 78 C176 82, 192 104, 200 120 C208 104, 224 82, 250 78 C290 72, 326 96, 326 136 C326 176, 300 218, 256 252 C244 262, 248 310, 234 310 C220 310, 224 272, 200 278 Z"
          fill={`url(#chrome-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <circle cx="132" cy="306" r="12" fill="#FF77B7" stroke={INK} strokeWidth="6" />
        <path d="M110 126 C118 104, 140 98, 156 106" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'avh-10',
    code: 'AVH-10',
    name: 'Cartella Archivi Ex',
    subtitle: 'Dossier archiviato con lettere strappate e timbro',
    category: 'anti-valentine',
    motto: 'ARCHIVIO EX',
    prompt: 'Sticker pop 3000x3000 trasparente, cartellina gialla con lettere d’amore strappate e timbro rosso ARCHIVIO EX',
    tags: ['ex', 'archivio', 'dossier', 'cartella'],
    palette: ['#FBBF24', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <path d="M74 104 L166 104 L186 128 L326 128 L326 300 L74 300 Z" fill="#D97706" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="108" y="88" width="184" height="140" rx="6" transform="rotate(-5 200 158)" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <path d="M180 120 C172 108, 152 108, 146 122 C140 136, 158 154, 180 170 C202 154, 220 136, 214 122 C208 108, 188 108, 180 120 Z" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <path d="M64 150 L336 150 L320 308 L80 308 Z" fill="#FCD34D" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <g transform="translate(200 232) rotate(-7)">
          <rect x="-102" y="-28" width="204" height="56" rx="8" fill="#FFFFFF" stroke="#E11D48" strokeWidth="6" />
          <text x="0" y="10" textAnchor="middle" fill="#E11D48" fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
            ARCHIVIO EX
          </text>
        </g>
      </g>
    ),
  },
  {
    id: 'avh-11',
    code: 'AVH-11',
    name: 'Fantasma Sparito',
    subtitle: 'Spettro con occhiali rosa e cartello Sparito',
    category: 'anti-valentine',
    motto: 'SPARITO',
    prompt: 'Clip art ironica 3000x3000 trasparente, fantasmino bianco pop con occhiali da sole fucsia e cartello nero SPARITO',
    tags: ['fantasma', 'sparito', 'ghosting', 'occhiali'],
    palette: ['#FFFFFF', '#FF1476', '#00E5FF', '#111111'],
    render: () => (
      <g>
        <path
          d="M118 164 C118 90, 282 90, 282 164 L294 274 L258 250 L228 278 L200 248 L172 278 L142 250 L106 274 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <rect x="136" y="138" width="56" height="34" rx="8" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <rect x="208" y="138" width="56" height="34" rx="8" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <line x1="192" y1="150" x2="208" y2="150" stroke={INK} strokeWidth="6" />
        <rect x="108" y="252" width="184" height="58" rx="10" fill="#111111" stroke="#FF1476" strokeWidth="6" />
        <text x="200" y="291" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SPARITO
        </text>
      </g>
    ),
  },
];
