import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const CHECKERBOARD_ANIMALIER_STICKERS: StickerItem[] = [
  {
    id: 'ca-01',
    code: 'CA-01',
    name: 'Smiley Scacchiera',
    subtitle: 'Smiley pop optical su scacchiera bicolore',
    category: 'checkerboard-animalier',
    motto: 'SCACCO MATTO',
    prompt: 'Clip art optical 3000x3000 PNG trasparente, smiley pop su scacchiera bianco e nero con dettagli rosa neon',
    tags: ['scacchiera', 'checkerboard', 'smiley', 'optical'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`chk-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="#FFFFFF" />
            <rect x="0" y="0" width="20" height="20" fill={INK} />
            <rect x="20" y="20" width="20" height="20" fill={INK} />
          </pattern>
        </defs>
        <circle cx="200" cy="200" r="122" fill={`url(#chk-${uid})`} stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="200" r="110" fill="none" stroke="#FF1476" strokeWidth="7" />
        <ellipse cx="162" cy="170" rx="14" ry="26" fill="#FF1476" stroke="#FFFFFF" strokeWidth="5" />
        <ellipse cx="238" cy="170" rx="14" ry="26" fill="#FF1476" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M134 220 Q200 286 266 220" fill="none" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
        <path d="M134 220 Q200 286 266 220" fill="none" stroke="#FF1476" strokeWidth="11" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ca-02',
    code: 'CA-02',
    name: 'Saetta Leopardata',
    subtitle: 'Fulmine elettrico a stampa maculata ambra',
    category: 'checkerboard-animalier',
    motto: 'ALTA TENSIONE',
    prompt: 'Sticker animalier 3000x3000 trasparente, fulmine grafico a stampa leopardata ambra e marrone scuro',
    tags: ['saetta', 'fulmine', 'leopard', 'animalier'],
    palette: ['#F59E0B', '#78350F', '#FF1476', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`leo2-${uid}`} width="42" height="42" patternUnits="userSpaceOnUse">
            <rect width="42" height="42" fill="#FBBF24" />
            <path d="M8 10 C16 6, 22 14, 15 20 C9 23, 4 16, 8 10 Z" fill="#78350F" />
            <path d="M26 26 C35 22, 39 32, 32 37 C24 39, 21 31, 26 26 Z" fill="#78350F" />
            <circle cx="32" cy="11" r="4" fill="#451A03" />
          </pattern>
        </defs>
        <polygon
          points="228,68 122,208 188,208 158,332 280,182 212,182"
          fill={`url(#leo2-${uid})`}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'ca-03',
    code: 'CA-03',
    name: 'Cuore Zebrato Spezzato',
    subtitle: 'Cuore spezzato a strisce zebra con contorno neon',
    category: 'checkerboard-animalier',
    motto: 'ZEBRA POP',
    prompt: 'Clip art animalier 3000x3000 PNG trasparente, cuore spezzato zebrato bianco e nero con bordo fucsia fluo',
    tags: ['zebra', 'cuore', 'animalier', 'strisce'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`zeb-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <rect width="36" height="36" fill="#FFFFFF" />
            <path d="M0 0 H36 V14 Q18 20 0 14 Z" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M192 132 C172 86, 108 82, 86 130 C64 174, 94 236, 192 318 L182 248 L200 208 L182 170 Z"
          fill={`url(#zeb-${uid})`}
          stroke="#FF1476"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M192 132 C172 86, 108 82, 86 130 C64 174, 94 236, 192 318 L182 248 L200 208 L182 170 Z"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M210 132 C232 86, 296 82, 318 130 C340 174, 308 236, 210 318 L220 248 L202 208 L220 170 Z"
          fill={`url(#zeb-${uid})`}
          stroke="#FF1476"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M210 132 C232 86, 296 82, 318 130 C340 174, 308 236, 210 318 L220 248 L202 208 L220 170 Z"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'ca-04',
    code: 'CA-04',
    name: 'Mano Pace Tigrata',
    subtitle: 'Segno della vittoria pop con manto tigrato arancione',
    category: 'checkerboard-animalier',
    motto: 'PACE SELVAGGIA',
    prompt: 'Sticker retro animalier 3000x3000 trasparente, mano che fa il segno della pace con motivo tigrato arancione',
    tags: ['pace', 'mano', 'tigre', 'animalier'],
    palette: ['#F97316', '#111111', '#FFFFFF'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`tig-${uid}`} width="34" height="34" patternUnits="userSpaceOnUse">
            <rect width="34" height="34" fill="#FB923C" />
            <path d="M0 8 Q17 2 34 8 L34 16 Q17 10 0 16 Z" fill={INK} />
            <path d="M0 24 Q17 30 34 24 L34 31 Q17 35 0 31 Z" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M150 184 L132 88 C128 70, 156 64, 162 84 L184 176 L202 82 C206 62, 236 66, 232 88 L216 184 C248 184, 266 206, 266 236 C266 286, 236 322, 194 322 C148 322, 124 288, 124 238 L124 206 C124 192, 136 184, 150 184 Z"
          fill={`url(#tig-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <rect x="196" y="196" width="54" height="30" rx="14" fill="#FDBA74" stroke={INK} strokeWidth="7" />
        <rect x="148" y="218" width="58" height="30" rx="14" fill="#FDBA74" stroke={INK} strokeWidth="7" />
      </g>
    ),
  },
  {
    id: 'ca-05',
    code: 'CA-05',
    name: 'Labbra Scacchiera',
    subtitle: 'Labbra grafiche con scacchiera magenta e nera',
    category: 'checkerboard-animalier',
    motto: 'BACIO OPTICAL',
    prompt: 'Clip art pop art 3000x3000 trasparente, labbra semiaperte con texture scacchiera fucsia e nera',
    tags: ['labbra', 'bacio', 'scacchiera', 'magenta'],
    palette: ['#FF1476', '#111111', '#FFFFFF'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`chkp-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="#FF1476" />
            <rect x="0" y="0" width="16" height="16" fill={INK} />
            <rect x="16" y="16" width="16" height="16" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M72 194 C118 128, 174 126, 200 156 C226 126, 282 128, 328 194 C282 268, 234 274, 200 256 C166 274, 118 268, 72 194 Z"
          fill={`url(#chkp-${uid})`}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path d="M106 196 Q200 184 294 196 Q200 218 106 196 Z" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'ca-06',
    code: 'CA-06',
    name: 'Stella Dalmata',
    subtitle: 'Stella pop a otto punte con macchie dalmata',
    category: 'checkerboard-animalier',
    motto: 'STELLA DALMATA',
    prompt: 'Sticker animalier 3000x3000 PNG trasparente, stella esplosione a otto punte stampa dalmata bianco e nero',
    tags: ['stella', 'dalmata', 'macchie', 'bianco e nero'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`dal-${uid}`} width="44" height="44" patternUnits="userSpaceOnUse">
            <rect width="44" height="44" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="7" fill={INK} />
            <circle cx="32" cy="26" r="5" fill={INK} />
            <circle cx="14" cy="34" r="4" fill={INK} />
            <circle cx="34" cy="8" r="3.5" fill={INK} />
          </pattern>
        </defs>
        <polygon
          points="200,66 228,142 308,118 258,186 330,224 248,236 270,316 200,262 130,316 152,236 70,224 142,186 92,118 172,142"
          fill={`url(#dal-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <circle cx="200" cy="200" r="24" fill="#FF1476" stroke={INK} strokeWidth="6" />
      </g>
    ),
  },
  {
    id: 'ca-07',
    code: 'CA-07',
    name: 'Palla 8 Muccata',
    subtitle: 'Biliardo numero 8 reinterpretata in stile cow-print',
    category: 'checkerboard-animalier',
    motto: 'FORTUNA 8',
    prompt: 'Clip art streetwear 3000x3000 trasparente, palla da biliardo numero 8 a macchie muccate con cerchio fucsia',
    tags: ['palla 8', 'mucca', 'biliardo', 'fortuna'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`cow8-${uid}`} width="56" height="56" patternUnits="userSpaceOnUse">
            <rect width="56" height="56" fill="#FFFFFF" />
            <path d="M6 10 C18 4, 28 16, 20 26 C12 32, 2 22, 6 10 Z" fill={INK} />
            <path d="M32 30 C44 24, 54 36, 44 48 C34 52, 24 40, 32 30 Z" fill={INK} />
          </pattern>
        </defs>
        <circle cx="200" cy="200" r="122" fill={`url(#cow8-${uid})`} stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="200" r="52" fill="#FFFFFF" stroke="#FF1476" strokeWidth="8" />
        <text x="200" y="220" textAnchor="middle" fill={INK} fontSize="58" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          8
        </text>
      </g>
    ),
  },
  {
    id: 'ca-08',
    code: 'CA-08',
    name: 'Ciliegie Ghepardo',
    subtitle: 'Ciliegie pop animalier con foglia verde acido',
    category: 'checkerboard-animalier',
    motto: 'DOLCE GHEPARDO',
    prompt: 'Sticker pop 3000x3000 PNG trasparente, coppia di ciliegie maculate ghepardo con foglia verde acido',
    tags: ['ciliegie', 'ghepardo', 'cheetah', 'frutta'],
    palette: ['#F59E0B', '#78350F', '#84CC16', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`che-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="#FBBF24" />
            <circle cx="8" cy="10" r="4.5" fill="#78350F" />
            <circle cx="22" cy="22" r="5" fill="#78350F" />
            <circle cx="24" cy="8" r="3" fill="#451A03" />
          </pattern>
        </defs>
        <path d="M144 226 Q174 140 212 96" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M256 238 Q232 156 212 96" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M212 96 C242 74, 280 84, 288 112 C258 124, 232 114, 212 96 Z" fill="#84CC16" stroke={INK} strokeWidth="7" />
        <circle cx="142" cy="256" r="54" fill={`url(#che-${uid})`} stroke={INK} strokeWidth="8" />
        <circle cx="256" cy="264" r="54" fill={`url(#che-${uid})`} stroke={INK} strokeWidth="8" />
      </g>
    ),
  },
  {
    id: 'ca-09',
    code: 'CA-09',
    name: 'Cuore Warp Scacchiera',
    subtitle: 'Cuore ipnotico a scacchiera panna e antracite',
    category: 'checkerboard-animalier',
    motto: 'CUORE OPTICAL',
    prompt: 'Clip art retro 3000x3000 trasparente, cuore con pattern scacchiera inclinata panna e antracite con bordo fucsia',
    tags: ['cuore', 'warp', 'scacchiera', 'ipnotico'],
    palette: ['#FAF5F0', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`wrp-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
            <rect width="40" height="40" fill="#FAF5F0" />
            <rect x="0" y="0" width="20" height="20" fill={INK} />
            <rect x="20" y="20" width="20" height="20" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M200 326 C110 264, 76 206, 76 150 C76 102, 114 76, 154 82 C178 86, 194 106, 200 122 C206 106, 222 86, 246 82 C286 76, 324 102, 324 150 C324 206, 290 264, 200 326 Z"
          fill={`url(#wrp-${uid})`}
          stroke="#FF1476"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M200 326 C110 264, 76 206, 76 150 C76 102, 114 76, 154 82 C178 86, 194 106, 200 122 C206 106, 222 86, 246 82 C286 76, 324 102, 324 150 C324 206, 290 264, 200 326 Z"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'ca-10',
    code: 'CA-10',
    name: 'Alieno Leopardato',
    subtitle: 'Testa aliena iconica in stampa leopardata fucsia',
    category: 'checkerboard-animalier',
    motto: 'FUORI ORBITA',
    prompt: 'Sticker Y2K animalier 3000x3000 PNG trasparente, testa aliena maculata rosa e bordeaux con occhi lime',
    tags: ['alieno', 'leopard', 'rosa', 'y2k'],
    palette: ['#FF77B7', '#831843', '#C6FF00', '#111111'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`aleo-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="#FF77B7" />
            <circle cx="10" cy="12" r="6" fill="#831843" />
            <circle cx="26" cy="24" r="6.5" fill="#831843" />
            <circle cx="26" cy="9" r="3.5" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M200 76 C276 76, 306 142, 286 212 C270 268, 232 324, 200 324 C168 324, 130 268, 114 212 C94 142, 124 76, 200 76 Z"
          fill={`url(#aleo-${uid})`}
          stroke={INK}
          strokeWidth="8"
        />
        <ellipse cx="156" cy="196" rx="22" ry="36" transform="rotate(-24 156 196)" fill={INK} />
        <ellipse cx="244" cy="196" rx="22" ry="36" transform="rotate(24 244 196)" fill={INK} />
        <circle cx="148" cy="182" r="6" fill="#C6FF00" />
        <circle cx="236" cy="182" r="6" fill="#C6FF00" />
        <path d="M186 276 Q200 286 214 276" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ca-11',
    code: 'CA-11',
    name: 'Fiamma Scacchiera',
    subtitle: 'Fiamma racing a tre lingue con motivo scacchi',
    category: 'checkerboard-animalier',
    motto: 'VELOCITÀ POP',
    prompt: 'Clip art racing 3000x3000 trasparente, fiamma stilizzata a scacchiera bianco e nero con bordo fucsia',
    tags: ['fiamma', 'racing', 'scacchiera', 'fuoco'],
    palette: ['#FFFFFF', '#111111', '#FF1476'],
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`fchk-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="#FFFFFF" />
            <rect x="0" y="0" width="18" height="18" fill={INK} />
            <rect x="18" y="18" width="18" height="18" fill={INK} />
          </pattern>
        </defs>
        <path
          d="M204 70 C226 124, 256 120, 260 164 C284 146, 304 176, 294 222 C284 282, 246 322, 198 322 C142 322, 102 276, 104 216 C106 168, 134 146, 152 162 C144 122, 174 100, 204 70 Z"
          fill={`url(#fchk-${uid})`}
          stroke="#FF1476"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M204 70 C226 124, 256 120, 260 164 C284 146, 304 176, 294 222 C284 282, 246 322, 198 322 C142 322, 102 276, 104 216 C106 168, 134 146, 152 162 C144 122, 174 100, 204 70 Z"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
];
