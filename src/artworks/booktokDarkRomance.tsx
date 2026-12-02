import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

const KEY_BESPOKE_11: StickerItem[] = [
  {
    id: 'bdr-01',
    code: 'BDR-01',
    name: 'Pila di Libri Infuocati "One More Chapter"',
    subtitle: 'Pila di romanzi con fiamme pop, dorsi decorati e cartiglio "One More Chapter"',
    category: 'booktok-dark-romance',
    motto: 'ONE MORE CHAPTER',
    prompt:
      'Clip art pop-retro tattoo-pop 1:1 3000x3000 px PNG trasparente compatibile Canva e Kindle, pila di libri infuocati con scritta One More Chapter e contorni neri marcati',
    tags: ['libri', 'fiamme', 'one more chapter', 'booktok', 'dark romance', 'kindle'],
    palette: ['#FF1476', '#FFD400', '#18181B', '#FFFDF5'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bdr-flm-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD400" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        {/* Flames rising behind stack */}
        <path
          d="M112 166 C94 114, 134 80, 148 114 C168 64, 204 52, 204 98 C208 56, 248 68, 258 116 C272 88, 306 118, 286 166 Z"
          fill={`url(#bdr-flm-${uid})`}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Bottom thick hardcover */}
        <rect x="78" y="250" width="244" height="50" rx="10" fill="#FF1476" stroke={INK} strokeWidth="8" />
        <rect x="274" y="256" width="40" height="38" rx="4" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
        {/* Middle book */}
        <rect x="98" y="198" width="210" height="48" rx="10" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        <rect x="106" y="206" width="38" height="32" rx="4" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
        {/* Top dark romance tome */}
        <rect x="92" y="144" width="218" height="50" rx="10" fill="#18181B" stroke={INK} strokeWidth="8" />
        <circle cx="130" cy="169" r="10" fill="#FFD400" />
        {/* Ribbon Banner */}
        <rect x="66" y="294" width="268" height="40" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <text
          x="200"
          y="321"
          textAnchor="middle"
          fill={INK}
          fontSize="20"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          ONE MORE CHAPTER
        </text>
      </g>
    ),
  },
  {
    id: 'bdr-02',
    code: 'BDR-02',
    name: 'Cuore Anatomico Trafittto da Pugnale e Penna d’Oca',
    subtitle: 'Cuore anatomico stile tattoo-pop incrociato con pugnale d’acciaio e piuma d’oca',
    category: 'booktok-dark-romance',
    motto: 'DARK ROMANCE',
    prompt:
      'Clip art tattoo-pop 1:1 3000x3000 px PNG trasparente compatibile Canva, cuore anatomico trafitto da pugnale e penna d oca con gocce d inchiostro e contorni neri marcati',
    tags: ['cuore anatomico', 'pugnale', 'penna d oca', 'tattoo pop', 'dark romance'],
    palette: ['#E11D48', '#FFD400', '#E4E4E7', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bdr-hrt-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF1476" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>
        </defs>
        {/* Quill feather diagonally behind */}
        <path
          d="M294 64 C246 80, 212 126, 174 206 L192 216 C248 164, 294 118, 294 64 Z"
          fill="#FFFDF5"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <line x1="126" y1="290" x2="278" y2="86" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {/* Dagger handle top-left */}
        <polygon points="84,84 114,68 158,128 134,144" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="114" y="122" width="60" height="14" rx="7" transform="rotate(-34 144 129)" fill={INK} />
        {/* Anatomical heart */}
        <rect x="176" y="88" width="26" height="44" rx="8" fill="#E11D48" stroke={INK} strokeWidth="7" />
        <rect x="212" y="102" width="24" height="36" rx="8" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <path
          d="M142 152 C116 184, 128 270, 194 294 C244 312, 282 260, 274 200 C268 152, 224 128, 186 138 C166 142, 152 142, 142 152 Z"
          fill={`url(#bdr-hrt-${uid})`}
          stroke={INK}
          strokeWidth="8"
        />
        {/* Heart vessel veins */}
        <path d="M188 154 C196 190, 182 232, 206 272 M224 176 C214 202, 232 224, 248 242" fill="none" stroke="#FFFDF5" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        {/* Dagger blade tip exiting bottom-right */}
        <polygon points="242,248 264,234 304,316" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Ink/blood drops */}
        <path d="M122 304 C128 318, 124 328, 116 328 C108 328, 106 318, 122 304 Z" fill={INK} />
        <path d="M310 322 C316 334, 312 342, 304 342 C298 342, 296 334, 310 322 Z" fill="#E11D48" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'bdr-03',
    code: 'BDR-03',
    name: 'Tazza di Tè Fumante con Teschio e Fiori',
    subtitle: 'Tazza di tè fumante con teschio vintage e fiori dark-pop per maratone di lettura',
    category: 'booktok-dark-romance',
    motto: 'TÈ & BRIVIDI',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e BookTok, tazza di tè fumante con teschio decorato, fiori pop e contorni neri marcati',
    tags: ['tazza', 'tè', 'teschio', 'fiori', 'booktok', 'reading mug'],
    palette: ['#00E5FF', '#FF1476', '#FFFDF5', '#FFD400'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bdr-mug-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#6B21A8" />
          </linearGradient>
        </defs>
        {/* Steaming curls */}
        <path d="M148 124 C128 96, 166 76, 148 48 M200 116 C182 88, 220 68, 202 42 M248 126 C230 98, 266 80, 250 54" fill="none" stroke="#00E5FF" strokeWidth="7" strokeLinecap="round" />
        {/* Mug handle */}
        <path d="M272 174 C328 174, 328 274, 268 274" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M272 174 C328 174, 328 274, 268 274" fill="none" stroke="#FF1476" strokeWidth="10" strokeLinecap="round" />
        {/* Mug body */}
        <rect x="94" y="138" width="184" height="176" rx="30" fill={`url(#bdr-mug-${uid})`} stroke={INK} strokeWidth="9" />
        <ellipse cx="186" cy="144" rx="92" ry="18" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        {/* Tea tag hanging out */}
        <line x1="128" y1="148" x2="112" y2="216" stroke={INK} strokeWidth="4" />
        <rect x="94" y="212" width="32" height="32" rx="6" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Center skull */}
        <circle cx="192" cy="222" r="42" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <rect x="172" y="252" width="40" height="22" rx="6" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <circle cx="176" cy="222" r="9" fill={INK} />
        <circle cx="208" cy="222" r="9" fill={INK} />
        <polygon points="192,232 186,244 198,244" fill={INK} />
        <line x1="182" y1="258" x2="182" y2="272" stroke={INK} strokeWidth="4" />
        <line x1="192" y1="258" x2="192" y2="272" stroke={INK} strokeWidth="4" />
        <line x1="202" y1="258" x2="202" y2="272" stroke={INK} strokeWidth="4" />
        {/* Pop flowers flanking skull */}
        <circle cx="138" cy="250" r="16" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <circle cx="138" cy="250" r="6" fill="#FFD400" />
        <circle cx="246" cy="248" r="16" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <circle cx="246" cy="248" r="6" fill="#FFD400" />
      </g>
    ),
  },
  {
    id: 'bdr-04',
    code: 'BDR-04',
    name: 'Scritta Groovy "I Like Big Books"',
    subtitle: 'Tipografia groovy anni ’70 ondulata "I Like Big Books" con stelle e cuori dark-pop',
    category: 'booktok-dark-romance',
    motto: 'I LIKE BIG BOOKS',
    prompt:
      'Clip art retro groovy pop 1:1 3000x3000 px PNG trasparente compatibile Canva e BookTok, scritta groovy ondulata I Like Big Books con cuori, stelle e contorni neri marcati',
    tags: ['groovy', 'i like big books', 'lettering', 'booktok', 'retro 70s'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Groovy cloud backdrop */}
        <rect x="64" y="88" width="272" height="224" rx="44" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <rect x="78" y="102" width="244" height="196" rx="34" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
        {/* Stacked chunky bubble lettering */}
        <text x="200" y="158" textAnchor="middle" fill="#FF1476" stroke={INK} strokeWidth="7" paintOrder="stroke" fontSize="42" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          I LIKE
        </text>
        <text x="200" y="216" textAnchor="middle" fill="#00E5FF" stroke={INK} strokeWidth="8" paintOrder="stroke" fontSize="54" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BIG
        </text>
        <text x="200" y="274" textAnchor="middle" fill="#9333EA" stroke={INK} strokeWidth="7" paintOrder="stroke" fontSize="46" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BOOKS
        </text>
        {/* Groovy accents */}
        <path d="M96 144 C90 132, 76 134, 76 146 C76 158, 96 168, 96 168 C96 168, 116 158, 116 146 C116 134, 102 132, 96 144 Z" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <path d="M306 218 L312 232 L326 238 L312 244 L306 258 L300 244 L286 238 L300 232 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'bdr-05',
    code: 'BDR-05',
    name: 'Occhiali da Lettura a Cuore con Riflesso Fiamme',
    subtitle: 'Occhiali a cuore anni ’70/Y2K con fiamme rifratte sulle lenti scure e contorni marcati',
    category: 'booktok-dark-romance',
    motto: 'SPICY VIEW',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e Kindle, occhiali da lettura a forma di cuore con riflesso di fiamme sulle lenti, contorni neri marcati',
    tags: ['occhiali', 'cuore', 'fiamme', 'lettura', 'booktok', 'y2k'],
    palette: ['#FF1476', '#FFD400', '#18181B', '#FFFFFF'],
    featured: true,
    render: () => (
      <g>
        {/* Bridge */}
        <path d="M182 174 Q200 160 218 174" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        {/* Left Heart Rim & Dark Lens */}
        <path
          d="M126 266 C70 220, 62 178, 72 152 C82 126, 114 120, 128 144 C142 120, 174 126, 184 152 C194 178, 184 220, 126 266 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M126 248 C84 214, 78 182, 86 160 C94 140, 116 138, 128 156 C140 138, 162 140, 170 160 C178 182, 170 214, 126 248 Z"
          fill="#18181B"
          stroke={INK}
          strokeWidth="5"
        />
        {/* Left flame reflection */}
        <path d="M104 220 C98 196, 112 184, 116 196 C122 174, 136 168, 136 188 C142 178, 154 188, 148 218 Z" fill="#FFD400" />
        <path d="M114 220 C112 206, 122 198, 126 206 C130 194, 140 202, 138 220 Z" fill="#FF5722" />
        {/* Right Heart Rim & Dark Lens */}
        <path
          d="M274 266 C216 220, 206 178, 216 152 C226 126, 258 120, 272 144 C286 120, 318 126, 328 152 C338 178, 330 220, 274 266 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M274 248 C230 214, 222 182, 230 160 C238 140, 260 138, 272 156 C284 138, 306 140, 314 160 C322 182, 316 214, 274 248 Z"
          fill="#18181B"
          stroke={INK}
          strokeWidth="5"
        />
        {/* Right flame reflection */}
        <path d="M252 220 C246 196, 260 184, 264 196 C270 174, 284 168, 284 188 C290 178, 302 188, 296 218 Z" fill="#FFD400" />
        <path d="M262 220 C260 206, 270 198, 274 206 C278 194, 288 202, 286 220 Z" fill="#FF5722" />
        {/* Sparkles */}
        <path d="M198 112 L204 124 L216 130 L204 136 L198 148 L192 136 L180 130 L192 124 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'bdr-06',
    code: 'BDR-06',
    name: 'Segnalibro Retrò "Book Hangover"',
    subtitle: 'Segnalibro verticale con nappina dorata, stelline pop e scritta "Book Hangover"',
    category: 'booktok-dark-romance',
    motto: 'BOOK HANGOVER',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e bookshop, segnalibro retrò con scritta Book Hangover, nappina e contorni neri marcati',
    tags: ['segnalibro', 'book hangover', 'bookmark', 'booktok', 'retro'],
    palette: ['#9333EA', '#FFD400', '#FF1476', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Tassel cord & golden tassel at top */}
        <path d="M200 68 V100" stroke={INK} strokeWidth="6" />
        <polygon points="184,96 216,96 226,130 174,130" fill="#FFD400" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        {/* Main Retro Bookmark body */}
        <polygon points="132,126 268,126 268,328 200,282 132,328" fill="#9333EA" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        <rect x="148" y="146" width="104" height="122" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" />
        {/* Decorative stars & moon */}
        <circle cx="200" cy="176" r="14" fill="#FFD400" stroke={INK} strokeWidth="4.5" />
        <text x="200" y="218" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BOOK
        </text>
        <text x="200" y="246" textAnchor="middle" fill="#FF1476" fontSize="16" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HANGOVER
        </text>
        {/* Sticker badge accent */}
        <circle cx="258" cy="166" r="24" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        <text x="258" y="172" textAnchor="middle" fill={INK} fontSize="13" fontWeight="900" fontFamily="'JetBrains Mono', monospace">
          5★
        </text>
      </g>
    ),
  },
  {
    id: 'bdr-07',
    code: 'BDR-07',
    name: 'Libreria Piena con Gatto Nero Rubber Hose',
    subtitle: 'Scaffale pieno di romanzi colorati con gatto nero anni ’30 stile rubber hose accoccolato',
    category: 'booktok-dark-romance',
    motto: 'LIBRI & GATTI',
    prompt:
      'Clip art cartone anni 30 rubber hose e pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, libreria piena di libri colorati con gatto nero stile rubber hose e contorni neri marcati',
    tags: ['libreria', 'gatto nero', 'rubber hose', 'libri', 'booktok'],
    palette: ['#18181B', '#FF1476', '#FFD400', '#00E5FF'],
    featured: true,
    render: () => (
      <g>
        {/* Bookshelf frame */}
        <rect x="74" y="102" width="252" height="224" rx="16" fill="#FBBF24" stroke={INK} strokeWidth="9" />
        <rect x="92" y="122" width="216" height="86" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <rect x="92" y="224" width="216" height="86" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Top shelf packed books */}
        <rect x="102" y="134" width="26" height="72" rx="4" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <rect x="130" y="142" width="24" height="64" rx="4" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <rect x="156" y="130" width="28" height="76" rx="4" fill="#9333EA" stroke={INK} strokeWidth="5" />
        <rect x="186" y="148" width="26" height="58" rx="4" fill="#FFD400" stroke={INK} strokeWidth="5" />
        <rect x="256" y="138" width="28" height="68" rx="4" fill="#E11D48" stroke={INK} strokeWidth="5" />
        {/* Rubber Hose Black Cat peeking/curled top right */}
        <path d="M236 168 C258 144, 248 118, 268 122" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="232" cy="186" rx="22" ry="18" fill={INK} />
        <circle cx="232" cy="158" r="18" fill={INK} />
        <polygon points="216,148 214,128 228,142" fill={INK} />
        <polygon points="248,148 250,128 236,142" fill={INK} />
        {/* Pie-cut cartoon eyes */}
        <ellipse cx="226" cy="158" rx="5" ry="7" fill="#FFFFFF" />
        <ellipse cx="238" cy="158" rx="5" ry="7" fill="#FFFFFF" />
        <circle cx="226" cy="159" r="2.2" fill={INK} />
        <circle cx="238" cy="159" r="2.2" fill={INK} />
        {/* Bottom shelf packed books */}
        <rect x="102" y="236" width="28" height="72" rx="4" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <rect x="132" y="246" width="24" height="62" rx="4" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <rect x="158" y="238" width="30" height="70" rx="4" fill="#18181B" stroke={INK} strokeWidth="5" />
        <rect x="190" y="244" width="26" height="64" rx="4" fill="#FFD400" stroke={INK} strokeWidth="5" />
        <rect x="218" y="236" width="28" height="72" rx="4" fill="#9333EA" stroke={INK} strokeWidth="5" />
        <rect x="248" y="250" width="46" height="58" rx="4" fill="#FF77B7" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'bdr-08',
    code: 'BDR-08',
    name: 'Chiave Antica con Etichetta "Plot Twist"',
    subtitle: 'Chiave scheletro dorata con targhetta rosa pendente "Plot Twist" e contorni neri',
    category: 'booktok-dark-romance',
    motto: 'PLOT TWIST',
    prompt:
      'Clip art pop-retro tattoo-pop 1:1 3000x3000 px PNG trasparente compatibile Canva e segnalibri, chiave antica dorata con etichetta Plot Twist e contorni neri marcati',
    tags: ['chiave antica', 'plot twist', 'etichetta', 'booktok', 'dark romance'],
    palette: ['#FFD400', '#FF1476', '#FFFDF5', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Ornate antique key bow (heart-cutout head) */}
        <circle cx="118" cy="176" r="52" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <path d="M118 198 C98 182, 92 170, 92 160 C92 150, 100 144, 110 148 C114 150, 116 154, 118 158 C120 154, 122 150, 126 148 C136 144, 144 150, 144 160 C144 170, 138 182, 118 198 Z" fill="#FFFDF5" stroke={INK} strokeWidth="5.5" />
        {/* Key shaft & teeth */}
        <rect x="166" y="164" width="164" height="24" rx="8" fill="#FFD400" stroke={INK} strokeWidth="8" />
        <rect x="266" y="188" width="18" height="34" rx="4" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <rect x="298" y="188" width="20" height="44" rx="4" fill="#FFD400" stroke={INK} strokeWidth="7" />
        {/* Hanging "PLOT TWIST" tag */}
        <line x1="204" y1="186" x2="204" y2="216" stroke={INK} strokeWidth="6" />
        <polygon points="134,218 266,218 286,254 266,290 134,290" fill="#FF1476" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="204" cy="228" r="6" fill="#FFFDF5" stroke={INK} strokeWidth="3.5" />
        <text x="202" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PLOT TWIST
        </text>
      </g>
    ),
  },
  {
    id: 'bdr-09',
    code: 'BDR-09',
    name: 'Candela Sciolta su Libro Aperto',
    subtitle: 'Candela gotico-pop con cera colante su un libro aperto dalle pagine illuminate',
    category: 'booktok-dark-romance',
    motto: 'NOTTE DI LETTURA',
    prompt:
      'Clip art pop-retro dark romance 1:1 3000x3000 px PNG trasparente compatibile Canva e Kindle, candela sciolta con cera colante su libro aperto con fiammella e contorni neri marcati',
    tags: ['candela sciolta', 'libro aperto', 'dark romance', 'booktok', 'notte'],
    palette: ['#FF1476', '#FFD400', '#FFFDF5', '#9333EA'],
    featured: true,
    render: () => (
      <g>
        {/* Flame */}
        <path d="M200 58 C222 92, 224 120, 200 128 C176 120, 178 92, 200 58 Z" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <path d="M200 88 C210 104, 210 116, 200 122 C190 116, 190 104, 200 88 Z" fill="#FF1476" />
        <line x1="200" y1="128" x2="200" y2="144" stroke={INK} strokeWidth="5" />
        {/* Melted wax candle pillar */}
        <path
          d="M168 144 H232 V232 H168 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Wax drips */}
        <path
          d="M166 144 C174 174, 182 162, 186 186 C190 158, 204 166, 210 198 C216 164, 228 168, 234 144 Z"
          fill="#FFFDF5"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Open book spread below */}
        <path d="M68 232 L200 246 L332 232 L332 316 L200 328 L68 316 Z" fill="#9333EA" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M84 218 C128 210, 172 222, 200 238 C228 222, 272 210, 316 218 L316 298 C272 290, 228 302, 200 314 C172 302, 128 290, 84 298 Z" fill="#FFFDF5" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <line x1="200" y1="238" x2="200" y2="314" stroke={INK} strokeWidth="6" />
        {/* Page text lines */}
        <path d="M106 242 H176 M106 260 H176 M106 278 H158 M224 242 H294 M224 260 H294 M224 278 H276" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'bdr-10',
    code: 'BDR-10',
    name: 'Mano Tatuaggio con Libro e Lucchetto',
    subtitle: 'Mano old-school tatuata con scintille che stringe un diario segreto chiuso da lucchetto dorato',
    category: 'booktok-dark-romance',
    motto: 'SEGRETI DARK',
    prompt:
      'Clip art tattoo-pop 1:1 3000x3000 px PNG trasparente compatibile Canva e BookTok, mano stile tatuaggio con scintille che regge un libro chiuso con lucchetto, contorni neri marcati',
    tags: ['mano tatuaggio', 'libro con lucchetto', 'tattoo pop', 'dark romance', 'segreti'],
    palette: ['#E11D48', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Padlocked Dark Tome */}
        <rect x="136" y="76" width="154" height="190" rx="18" fill="#18181B" stroke={INK} strokeWidth="9" />
        <rect x="136" y="76" width="28" height="190" rx="8" fill="#E11D48" stroke={INK} strokeWidth="7" />
        {/* Golden Padlock on book cover */}
        <path d="M198 152 V128 C198 106, 246 106, 246 128 V152" fill="none" stroke="#FFD400" strokeWidth="14" strokeLinecap="round" />
        <path d="M198 152 V128 C198 106, 246 106, 246 128 V152" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <rect x="188" y="146" width="68" height="54" rx="12" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <circle cx="222" cy="170" r="8" fill={INK} />
        <rect x="218" y="172" width="8" height="14" fill={INK} />
        {/* Tattooed Hand gripping bottom-left */}
        <path
          d="M84 328 L108 242 C112 224, 134 218, 148 228 L194 252 C206 260, 200 282, 184 282 L152 276 L158 328 Z"
          fill="#FFFDF5"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Star & heart hand tattoo */}
        <circle cx="132" cy="272" r="10" fill="#00E5FF" stroke={INK} strokeWidth="4" />
        <path d="M122 304 H146" stroke="#FF1476" strokeWidth="6" strokeLinecap="round" />
        {/* Sparkles */}
        <path d="M96 144 L102 158 L116 164 L102 170 L96 184 L90 170 L76 164 L90 158 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'bdr-11',
    code: 'BDR-11',
    name: 'Fumetto Pop Art "Smudge / Spicy Reader"',
    subtitle: 'Nuvola esplosione fumetto Pop Art con puntini halftone e scritta "Smudge / Spicy Reader"',
    category: 'booktok-dark-romance',
    motto: 'SPICY READER',
    prompt:
      'Clip art fumetto Pop Art 1:1 3000x3000 px PNG trasparente compatibile Canva e Kindle, nuvola fumetto con scritta Smudge Spicy Reader, peperoncino e contorni neri marcati',
    tags: ['fumetto pop art', 'spicy reader', 'smudge', 'booktok', 'dark romance'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Comic starburst bubble */}
        <polygon
          points="200,56 238,112 312,86 286,154 344,196 284,234 306,304 234,282 198,342 166,282 94,304 116,236 58,196 114,154 88,88 162,114"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <ellipse cx="200" cy="200" rx="108" ry="86" fill="#FF1476" stroke={INK} strokeWidth="7" />
        {/* Top Smudge Pill */}
        <rect x="132" y="132" width="136" height="32" rx="16" fill="#00E5FF" stroke={INK} strokeWidth="5.5" />
        <text x="200" y="154" textAnchor="middle" fill={INK} fontSize="18" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SMUDGE /
        </text>
        {/* Main Spicy Reader text */}
        <text x="200" y="206" textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth="6" paintOrder="stroke" fontSize="34" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SPICY
        </text>
        <text x="200" y="246" textAnchor="middle" fill="#FFD400" stroke={INK} strokeWidth="6" paintOrder="stroke" fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          READER
        </text>
        {/* Chili flame icon */}
        <path d="M270 116 C284 116, 294 134, 282 152 C272 142, 266 130, 270 116 Z" fill="#E11D48" stroke={INK} strokeWidth="4.5" />
      </g>
    ),
  },
];

type BookTokSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['starburst', 'circle', 'badge', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#18181B', '#FFFDF5'],
  ['#E11D48', '#00E5FF', '#FFD400', '#111111'],
  ['#9333EA', '#FF1476', '#FFD400', '#111111'],
  ['#18181B', '#FF1476', '#00E5FF', '#FFFDF5'],
  ['#EC4899', '#9333EA', '#FDE047', '#111111'],
];

const EXTRA_39_ENTRIES: BookTokSeed[] = [
  ['Cover Kindle Squadra Libro', 'KINDLE CREW', 'flaming-books', 'Adesivo pop-Y2K su misura per il retro di Kindle, Kobo e tablet lettura'],
  ['Trope Enemies to Lovers', 'ENEMIES TO LOVERS', 'dagger-heart', 'Sticker tattoo-pop per amanti del trope più cercato su BookTok'],
  ['Tazza Caffè & Dark Romance', 'CAFFÈ E DRAMMI', 'skull-tea-mug', 'Grafica per tazze, borracce e letture mattutine con brivido'],
  ['Segnalibro Club Segreto', 'CLUB LETTURA', 'bookmark-ribbon', 'Segnalibro stampabile per bookshop indipendenti e gruppi BookTok'],
  ['Chiave del Finale Aperto', 'COLPO DI SCENA', 'antique-key', 'Illustrazione misteriosa per diari di lettura e recensioni online'],
  ['Diario Proibito con Lucchetto', 'NON APRIRE', 'padlocked-book', 'Sticker tattoo-pop per copertine notebook e custodie e-reader'],
  ['Candela Atmosfera Dark', 'LUCE DI MEZZANOTTE', 'scented-candle', 'Etichetta candela da lettura per maratone notturne sotto le coperte'],
  ['Libri Fiamma Zero Sonno', 'ANCORA DUE PAGINE', 'flaming-books', 'Badge ironico per chi legge fino alle tre del mattino'],
  ['Pugnale & Cuore Morally Grey', 'MORALLY GREY', 'dagger-heart', 'Patch stile tattoo flash per fan degli antieroi Dark Romance'],
  ['Tè Caldo & Capitoli Spicy', 'CAPITOLO CALDO', 'skull-tea-mug', 'Sticker vivace per tazze da lettura e adesivi Kindle'],
  ['Nastro Segnalibro 5 Stelle', '5 STELLE PIENE', 'bookmark-ribbon', 'Bollino valutazione per reading journal, tabelle e recensioni'],
  ['Chiave Biblioteca Segreta', 'ARCHIVIO SEGRETO', 'antique-key', 'Icona retrò per pacchetti di librerie indipendenti e box mensili'],
  ['Libro Chiuso Vietato Spoiler', 'NO SPOILER!', 'padlocked-book', 'Adesivo avviso ironico per cover e-reader, tote bag e pacchi'],
  ['Occhiali da Lettura Notturna', 'MODO LETTURA', 'diva-glasses', 'Grafica pop-retrò per storie Instagram e diari di lettura'],
  ['Pila TBR Fuori Controllo', 'TBR INFINITA', 'flaming-books', 'Sticker cult per chi compra più libri di quanti riesca a leggere'],
  ['Cuore Trafitta Da Citazione', 'CITAZIONE CULT', 'dagger-heart', 'Patch tattoo-pop per evidenziare frasi indimenticabili nel diario'],
  ['Tisana & Trama Avvincente', 'TÈ E MISTERO', 'skull-tea-mug', 'Illustrazione accogliente per letture autunnali e cozy dark'],
  ['Segnalibro Edizione Rara', 'PRIMA EDIZIONE', 'bookmark-ribbon', 'Cartellino elegante pop per collezionisti di edizioni speciali'],
  ['Chiave Ingresso Bookshop', 'LIBRERIA INDIE', 'antique-key', 'Badge identità per piccoli bookshop online e ordini Vinted/Etsy'],
  ['Diario Segreto Recensioni', 'DIARIO BOOKTOK', 'padlocked-book', 'Sticker copertina per bullet journal letterari e tracker libri'],
  ['Pila Romanzi Weekend', 'MARATONA LIBRI', 'flaming-books', 'Adesivo weekend per leggere tutto d’un fiato sul divano'],
  ['Pugnale Rosa Dark Pop', 'ROMANCE RIBELLE', 'dagger-heart', 'Simbolo tattoo-pop rosa shock per custodie Kindle e borracce'],
  ['Tazza Pozione Lettrice', 'POZIONE LETTURA', 'skull-tea-mug', 'Grafica dark-pop per tazze regalo dedicate a lettrici accanite'],
  ['Segnalibro Finale Struggente', 'CUORE SPEZZATO', 'bookmark-ribbon', 'Adesivo ironico dopo un finale impossibile da dimenticare'],
  ['Chiave Capitolo Nascosto', 'CAPITOLO BONUS', 'antique-key', 'Tag pop-retrò per omaggi di segnalibri e pacchetti libro'],
  ['Tomo Incatenato Pop', 'TRAMA SEGRETA', 'padlocked-book', 'Illustrazione con contorni neri netti per adesivi e merchandising'],
  ['Biglietto Grazie Bookshop', 'BUONA LETTURA!', 'thank-you-card', 'Cartolina pop-retro da inserire negli ordini di librerie indipendenti'],
  ['Sigillo Ceralacca Lettrice', 'EX LIBRIS POP', 'wax-seal', 'Bollino ex-libris contemporaneo per firmare i propri romanzi'],
  ['Pacco Libri In Arrivo', 'NUOVI LIBRI!', 'pack-order-box', 'Adesivo sigilla-pacco per spedizioni di romanzi e box letterarie'],
  ['Tote Bag Trasporto Libri', 'SEMPRE UN LIBRO', 'tote-boss', 'Grafica perfetta per shopper di tela da libreria e mercatini'],
  ['Candela Aroma Pergamena', 'PROFUMO DI CARTA', 'scented-candle', 'Sticker romantico per candele letterarie e angoli lettura'],
  ['Fiamme Sui Romanzi Pop', 'TRAMA DI FUOCO', 'flaming-books', 'Emblema energetico per consigli booktok e liste spicy'],
  ['Cuore Nero & Fiori Dark', 'DARK AESTHETIC', 'dagger-heart', 'Patch tattoo flash dark pop per cover e laptop'],
  ['Tè di Mezzanotte & Brividi', 'MEZZANOTTE POP', 'skull-tea-mug', 'Adesivo notturno per chi legge quando il resto del mondo dorme'],
  ['Segnalibro Sospeso Nel Tempo', 'STOP AL MONDO', 'bookmark-ribbon', 'Grafica per segnalibri rigidi e adesivi da lettura'],
  ['Chiave del Cuore Oscuro', 'CHIAVE OSCURA', 'antique-key', 'Simbolo iconico dark romance pronto stampa e Canva'],
  ['Libro Blindato Dai Segreti', 'SOLO PER ME', 'padlocked-book', 'Sticker ironico per custodie Kobo, Kindle e quaderni segreti'],
  ['Pila Infinita di Capitoli', 'UN ALTRO LIBRO', 'flaming-books', 'Badge conclusivo per collezioniste seriali di serie romance'],
  ['Badge Lettore Certificato', 'BOOKTOK CLUB', 'boss-crown-dagger', 'Sigillo manifesto finale BookTok & Dark Romance Reader pronto Canva'],
];

const SERIES_39: StickerItem[] = EXTRA_39_ENTRIES.map(
  ([name, motto, motif, descIt], idx) => {
    const num = String(idx + 12).padStart(2, '0');
    const code = `BDR-${num}`;
    const id = `bdr-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K tattoo-pop 1:1 3000x3000 px PNG trasparente compatibile Canva e BookTok, categoria BookTok & Dark Romance Reader, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'booktok-dark-romance',
      motto,
      prompt,
      tags: [
        'booktok',
        'dark romance',
        'reader',
        'kindle',
        'kobo',
        'segnalibro',
        'libri',
        'canva',
        name.toLowerCase(),
        motto.toLowerCase(),
        motif,
      ],
      palette,
      motif,
      frame,
      pattern,
      render: (uid) =>
        renderCompositionSticker({
          uid,
          motif,
          frame,
          pattern,
          motto,
          palette,
        }),
    };
  },
);

export const BOOKTOK_DARK_ROMANCE_STICKERS: StickerItem[] = [
  ...KEY_BESPOKE_11,
  ...SERIES_39,
];
