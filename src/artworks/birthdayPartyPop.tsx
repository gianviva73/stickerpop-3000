import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

// 6 ultra-vibrant bespoke Birthday & Party artworks with vivid gradients, sparkles & bold ink outlines
const BESPOKE_6: StickerItem[] = [
  {
    id: 'bp-01',
    code: 'BP-01',
    name: 'Torta di Compleanno Arcobaleno "Buon Compleanno"',
    subtitle: 'Torta pop a due piani sfumata magenta-arancio con candeline, coriandoli e scritta "BUON COMPLEANNO"',
    category: 'birthday-party-pop',
    motto: 'BUON COMPLEANNO',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, biglietti e adesivi, torta di compleanno sfumata magenta e arancio con candeline, stelle, coriandoli e scritta Buon Compleanno, contorni neri marcati',
    tags: ['buon compleanno', 'torta', 'candeline', 'coriandoli', 'pop retro', 'y2k', 'festa'],
    palette: ['#FF1476', '#FF7A00', '#00E5FF', '#FFD400', '#9333EA'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp1-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF1476" />
            <stop offset="55%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFD400" />
          </linearGradient>
          <linearGradient id={`bp1-top-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>
        </defs>
        {/* Confetti stars & streamers */}
        <path d="M84 104 L90 118 L104 124 L90 130 L84 144 L78 130 L64 124 L78 118 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M316 102 L322 116 L336 122 L322 128 L316 142 L310 128 L296 122 L310 116 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx="96" cy="204" r="9" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <circle cx="308" cy="196" r="9" fill="#9333EA" stroke={INK} strokeWidth="4" />
        {/* Candles */}
        <rect x="150" y="90" width="16" height="44" rx="5" fill="#00E5FF" stroke={INK} strokeWidth="5.5" />
        <path d="M158 64 C168 78, 168 88, 158 90 C148 88, 148 78, 158 64 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" />
        <rect x="192" y="80" width="16" height="54" rx="5" fill="#FF1476" stroke={INK} strokeWidth="5.5" />
        <path d="M200 54 C210 68, 210 78, 200 80 C190 78, 190 68, 200 54 Z" fill="#FF7A00" stroke={INK} strokeWidth="4.5" />
        <rect x="234" y="90" width="16" height="44" rx="5" fill="#FFD400" stroke={INK} strokeWidth="5.5" />
        <path d="M242 64 C252 78, 252 88, 242 90 C232 88, 232 78, 242 64 Z" fill="#FF1476" stroke={INK} strokeWidth="4.5" />
        {/* Top Cake Tier */}
        <rect x="122" y="132" width="156" height="62" rx="18" fill={`url(#bp1-top-${uid})`} stroke={INK} strokeWidth="8" />
        {/* Bottom Cake Tier */}
        <rect x="92" y="192" width="216" height="82" rx="22" fill={`url(#bp1-grad-${uid})`} stroke={INK} strokeWidth="9" />
        {/* Dripping Frosting */}
        <path d="M96 194 H304 V216 C288 232, 270 214, 256 226 C242 238, 224 214, 200 226 C178 238, 160 214, 144 226 C130 238, 110 216, 96 220 Z" fill="#FFFDF5" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        {/* Bold Ribbon Banner */}
        <rect x="66" y="256" width="268" height="56" rx="16" fill={INK} stroke="#FFD400" strokeWidth="6" />
        <text x="200" y="293" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BUON COMPLEANNO
        </text>
      </g>
    ),
  },
  {
    id: 'bp-02',
    code: 'BP-02',
    name: 'Badge Stellato "Happy Birthday"',
    subtitle: 'Esplosione pop-Y2K con palloncini lucidi viola-magenta, stelle e scritta "HAPPY BIRTHDAY"',
    category: 'birthday-party-pop',
    motto: 'HAPPY BIRTHDAY',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e inviti, badge stellato con palloncini sfumati e scritta Happy Birthday, coriandoli e contorni neri marcati',
    tags: ['happy birthday', 'palloncini', 'badge', 'stelle', 'y2k', 'compleanno'],
    palette: ['#9333EA', '#FF1476', '#FFD400', '#00E5FF', '#FF7A00'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp2-star-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="50%" stopColor="#FF1476" />
            <stop offset="100%" stopColor="#FF7A00" />
          </linearGradient>
        </defs>
        <polygon
          points="200,56 234,116 302,86 278,150 344,180 284,222 316,282 246,268 218,332 182,272 116,304 136,238 68,216 116,166 86,104 156,120"
          fill={`url(#bp2-star-${uid})`}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Balloons peeking top */}
        <ellipse cx="144" cy="120" rx="30" ry="38" transform="rotate(-14 144 120)" fill="#00E5FF" stroke={INK} strokeWidth="6.5" />
        <ellipse cx="256" cy="120" rx="30" ry="38" transform="rotate(14 256 120)" fill="#FFD400" stroke={INK} strokeWidth="6.5" />
        {/* Center bold lettering plaque */}
        <rect x="74" y="148" width="252" height="122" rx="28" fill="#FFFDF5" stroke={INK} strokeWidth="8" />
        <text x="200" y="200" textAnchor="middle" fill="#FF1476" stroke={INK} strokeWidth="6" paintOrder="stroke" fontSize="34" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HAPPY
        </text>
        <text x="200" y="246" textAnchor="middle" fill="#9333EA" stroke={INK} strokeWidth="6" paintOrder="stroke" fontSize="34" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BIRTHDAY
        </text>
      </g>
    ),
  },
  {
    id: 'bp-03',
    code: 'BP-03',
    name: 'Cannone Coriandoli "Party Time!"',
    subtitle: 'Party popper ultra-colorato che esplode di stelle filanti, coriandoli neon e scritta "PARTY TIME"',
    category: 'birthday-party-pop',
    motto: 'PARTY TIME!',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e storie social, cannone sparacoriandoli con stelle filanti e scritta Party Time, contorni neri marcati',
    tags: ['party time', 'coriandoli', 'stelle filanti', 'festa', 'y2k', 'social'],
    palette: ['#FF7A00', '#FF1476', '#00E5FF', '#FFD400', '#9333EA'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp3-cone-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="50%" stopColor="#FF1476" />
            <stop offset="100%" stopColor="#FF7A00" />
          </linearGradient>
        </defs>
        {/* Streamers */}
        <path d="M202 150 Q242 90 304 86 M224 176 Q280 156 322 184 M180 132 Q188 78 228 60" fill="none" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" />
        <path d="M214 162 Q264 128 316 132" fill="none" stroke="#FFD400" strokeWidth="10" strokeLinecap="round" />
        {/* Confetti shapes */}
        <polygon points="292,66 298,80 314,82 302,92 306,108 292,100 278,108 282,92 270,82 286,80" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="256" cy="186" r="13" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <rect x="296" y="198" width="20" height="20" rx="5" transform="rotate(24 306 208)" fill="#9333EA" stroke={INK} strokeWidth="4.5" />
        {/* Party Popper Cone */}
        <polygon points="82,258 148,124 232,208" fill={`url(#bp3-cone-${uid})`} stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        <line x1="118" y1="184" x2="178" y2="238" stroke="#FFD400" strokeWidth="14" strokeLinecap="round" />
        <line x1="138" y1="150" x2="208" y2="216" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" />
        {/* Bottom Pill */}
        <rect x="86" y="256" width="228" height="58" rx="18" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <text x="200" y="295" textAnchor="middle" fill={INK} fontSize="29" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PARTY TIME!
        </text>
      </g>
    ),
  },
  {
    id: 'bp-04',
    code: 'BP-04',
    name: 'Brindisi Neon Disco "Cheers!"',
    subtitle: 'Due calici sfumati azzurro-magenta che brindano sotto una disco ball scintillante con scritta "CHEERS!"',
    category: 'birthday-party-pop',
    motto: 'CHEERS!',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e inviti, brindisi con calici festivi e disco ball neon con scritta Cheers e contorni neri marcati',
    tags: ['cheers', 'brindisi', 'disco ball', 'festa', 'compleanno', 'y2k'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#9333EA', '#FF7A00'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp4-flute-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD400" />
            <stop offset="100%" stopColor="#FF7A00" />
          </linearGradient>
        </defs>
        {/* Mini Disco Ball at top */}
        <circle cx="200" cy="96" r="34" fill="#00E5FF" stroke={INK} strokeWidth="6.5" />
        <line x1="166" y1="96" x2="234" y2="96" stroke={INK} strokeWidth="4" />
        <ellipse cx="200" cy="96" rx="16" ry="34" fill="none" stroke={INK} strokeWidth="4" />
        {/* Clinking Flutes */}
        <g transform="rotate(-16 144 190)">
          <polygon points="114,120 176,120 162,212 128,212" fill={`url(#bp4-flute-${uid})`} stroke={INK} strokeWidth="7.5" strokeLinejoin="round" />
          <line x1="145" y1="212" x2="145" y2="274" stroke={INK} strokeWidth="8" />
          <rect x="114" y="270" width="62" height="14" rx="7" fill="#FF1476" stroke={INK} strokeWidth="5.5" />
        </g>
        <g transform="rotate(16 256 190)">
          <polygon points="224,120 286,120 272,212 238,212" fill={`url(#bp4-flute-${uid})`} stroke={INK} strokeWidth="7.5" strokeLinejoin="round" />
          <line x1="255" y1="212" x2="255" y2="274" stroke={INK} strokeWidth="8" />
          <rect x="224" y="270" width="62" height="14" rx="7" fill="#9333EA" stroke={INK} strokeWidth="5.5" />
        </g>
        {/* Sparkles */}
        <path d="M90 100 L96 112 L108 118 L96 124 L90 136 L84 124 L72 118 L84 112 Z" fill="#FF1476" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M310 100 L316 112 L328 118 L316 124 L310 136 L304 124 L292 118 L304 112 Z" fill="#FFD400" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        {/* Cheers Banner */}
        <rect x="102" y="256" width="196" height="56" rx="18" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <text x="200" y="294" textAnchor="middle" fill="#FFFDF5" fontSize="32" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CHEERS!
        </text>
      </g>
    ),
  },
  {
    id: 'bp-05',
    code: 'BP-05',
    name: 'Piñata Stella & Scintille "Congrats!"',
    subtitle: 'Piñata festiva multicolore con nappe svolazzanti, coriandoli e badge pop "CONGRATS!"',
    category: 'birthday-party-pop',
    motto: 'CONGRATS!',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e pacchi regalo, pinata a stella multicolore con nappe e scritta Congrats, contorni neri marcati',
    tags: ['congrats', 'pinata', 'congratulazioni', 'festa', 'stella', 'coriandoli'],
    palette: ['#FFD400', '#FF1476', '#9333EA', '#00E5FF', '#FF7A00'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp5-star-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD400" />
            <stop offset="50%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        <line x1="200" y1="54" x2="200" y2="92" stroke={INK} strokeWidth="7" />
        {/* Piñata Star */}
        <polygon
          points="200,82 228,140 292,140 242,182 262,246 200,208 138,246 158,182 108,140 172,140"
          fill={`url(#bp5-star-${uid})`}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <polygon points="200,118 214,152 248,152 222,174 232,208 200,188 168,208 178,174 152,152 186,152" fill="#00E5FF" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        {/* Ribbons */}
        <line x1="138" y1="246" x2="128" y2="278" stroke="#9333EA" strokeWidth="9" strokeLinecap="round" />
        <line x1="262" y1="246" x2="272" y2="278" stroke="#FF1476" strokeWidth="9" strokeLinecap="round" />
        {/* Congrats Pill */}
        <rect x="90" y="256" width="220" height="56" rx="18" fill="#9333EA" stroke={INK} strokeWidth="7" />
        <text x="200" y="294" textAnchor="middle" fill="#FFD400" fontSize="30" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CONGRATS!
        </text>
      </g>
    ),
  },
  {
    id: 'bp-06',
    code: 'BP-06',
    name: 'Cappellino Party Pop "Tanti Auguri!"',
    subtitle: 'Cappello da festa a righe neon arancio-viola-azzurro con maxi pom-pom e nastro "TANTI AUGURI!"',
    category: 'birthday-party-pop',
    motto: 'TANTI AUGURI!',
    prompt:
      'Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e biglietti auguri, cappellino party a righe fluo con pom-pom e scritta Tanti Auguri, contorni neri marcati',
    tags: ['tanti auguri', 'cappellino festa', 'compleanno', 'pop art', 'y2k', 'adesivi'],
    palette: ['#9333EA', '#00E5FF', '#FF7A00', '#FFD400', '#FF1476'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bp6-hat-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF1476" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>
        </defs>
        {/* Confetti dots */}
        <circle cx="102" cy="118" r="11" fill="#FFD400" stroke={INK} strokeWidth="4.5" />
        <circle cx="298" cy="118" r="11" fill="#FF7A00" stroke={INK} strokeWidth="4.5" />
        <circle cx="88" cy="212" r="9" fill="#00E5FF" stroke={INK} strokeWidth="4.5" />
        <circle cx="312" cy="212" r="9" fill="#FF1476" stroke={INK} strokeWidth="4.5" />
        {/* Cone Party Hat */}
        <polygon points="200,82 284,264 116,264" fill={`url(#bp6-hat-${uid})`} stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        <line x1="158" y1="168" x2="242" y2="168" stroke="#FFD400" strokeWidth="16" strokeLinecap="round" />
        <line x1="136" y1="216" x2="264" y2="216" stroke="#FF7A00" strokeWidth="16" strokeLinecap="round" />
        {/* Pom-pom */}
        <circle cx="200" cy="82" r="26" fill="#FFD400" stroke={INK} strokeWidth="7" />
        {/* Bottom Ribbon */}
        <rect x="78" y="254" width="244" height="58" rx="18" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <text x="200" y="292" textAnchor="middle" fill="#FF1476" fontSize="27" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          TANTI AUGURI!
        </text>
      </g>
    ),
  },
];

type PartySeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['starburst', 'circle', 'badge', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];
const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#FF7A00', '#9333EA', '#00E5FF', '#111111'],
  ['#9333EA', '#FF1476', '#FFD400', '#111111'],
  ['#00E5FF', '#FF7A00', '#FF1476', '#111111'],
];

// 44 additional cohesive Birthday, Party & Celebration Pop subjects (bp-07 .. bp-50) => 6 + 44 = EXACTLY 50
const PARTY_44_ENTRIES: PartySeed[] = [
  ['Torta Triplo Piano Y2K', 'MAKE A WISH', 'birthday-cake', 'Torta pop-retro a tre piani con candeline e stelline per inviti e biglietti'],
  ['Mazzo Palloncini Neon', 'BUON COMPLEANNO', 'party-balloons', 'Grappolo di palloncini lucidi magenta-arancio-azzurro con stelle filanti'],
  ['Esplosione Party Popper', 'EVVIVA LA FESTA', 'party-popper', 'Cannone sparacoriandoli pop-Y2K per annunci, storie social e adesivi'],
  ['Disco Ball Notte Pop', 'DANCE & PARTY', 'disco-ball', 'Sfera da discoteca scintillante con riflessi viola e gialli per serate festa'],
  ['Cappellino Coriandoli Fluo', 'OGGI SI FESTEGGIA', 'party-hat', 'Cappello a cono festivo con righe fluo e pom-pom per foto booth e sticker'],
  ['Piñata Arcobaleno Party', 'FIESTA POP', 'pinata-star', 'Piñata a stella multicolore con nastri e coriandoli per feste estive e compleanni'],
  ['Cupcake Candelina Rosa', 'DOLCE COMPLEANNO', 'cupcake-pop', 'Cupcake glassato pop con ciliegina e zuccherini per biglietti dolci'],
  ['Regalo Fiocco Esplosivo', 'SORPRESA PER TE', 'gift-box-bow', 'Pacco regalo vivace con fiocco giallo gigante per chiudipacco di compleanno'],
  ['Calici Brindisi Festa VIP', 'CIN CIN AMICI', 'champagne-pop', 'Brindisi spumeggiante tra bollicine pop per feste di laurea e compleanni'],
  ['Corona Birthday Queen', 'BIRTHDAY QUEEN', 'queen-crown', 'Corona dorata con gemme magenta per la festeggiata regina della serata'],
  ['Biglietto Invito Party VIP', 'SEI INVITATO!', 'thank-you-card', 'Card celebrativa pop-retro per inviti digitali, buste e biglietti auguri'],
  ['Sigillo Ceralacca Festa', 'AUGURI TOP', 'wax-seal', 'Bollino pop-Y2K con stella centrale per chiudere buste e pacchetti regalo'],
  ['Palloncini Buon Anno di Vita', 'LIVE LAUGH PARTY', 'party-balloons', 'Composizione palloncini fluo per decorare torte, storie e copertine Canva'],
  ['Torta Ciliegie & Glassa Pop', 'SOLO GIOIE', 'birthday-cake', 'Torta smaltata pop con glassa colante bianca e scritte bold celebrative'],
  ['Coriandoli Super Congrats', 'CONGRATS STAR', 'party-popper', 'Getto di stelle e coriandoli pop per festeggiare traguardi e promozioni'],
  ['Disco Ball Compleanno 2000', 'BORN TO SHINE', 'disco-ball', 'Sfera specchiata Y2K con bagliori stellari per inviti dance party'],
  ['Cappello Festa Compleanno Kid', 'SUPER FESTA', 'party-hat', 'Adesivo coloratissimo per feste di compleanno allegre, sacchetti e gadget'],
  ['Piñata Stelle Filanti Gold', 'CARICA DI GIOIA', 'pinata-star', 'Illustrazione energetica con nappe svolazzanti per biglietti e pacchi festa'],
  ['Cupcake Sparkle Happy Day', 'HAPPY DAY!', 'cupcake-pop', 'Dolcetto festivo pop con zuccherini fluo per adesivi planner e bakery'],
  ['Pacco Sorpresa Fiocco Viola', 'APRI LA FESTA', 'gift-box-bow', 'Box regalo pop viola-arancio ideale per etichette regalo e boutique'],
  ['Brindisi Laurea & Successi', 'CE L’ABBIAMO FATTA', 'champagne-pop', 'Grafica vivace per brindisi di laurea, promozioni e grandi traguardi'],
  ['Corona Birthday King Pop', 'BIRTHDAY BOSS', 'queen-crown', 'Corona pop-retro audace per festeggiati, magliette e spille party'],
  ['Cartolina Grazie Mille Party', 'GRAZIE DI ESSERCI', 'thank-you-card', 'Biglietto di ringraziamento post-festa per sacchetti bomboniere e ospiti'],
  ['Bollino Invito Esclusivo', 'PASS VIP FESTA', 'wax-seal', 'Sigillo pop festivo per braccialetti, inviti e buste personalizzate'],
  ['Palloncini Pastel-Neon Pop', 'LET’S CELEBRATE', 'party-balloons', 'Palloncini lucidi con riflessi Y2K per reel compleanno e scrapbooking'],
  ['Torta Candeline Scintillanti', 'TANTI AUGURI A TE', 'birthday-cake', 'Torta classica reinterpretata in chiave Pop Art ad altissimo contrasto'],
  ['Sparacoriandoli Congrats Pop', 'BRAVISSIMA!', 'party-popper', 'Adesivo celebrativo al femminile per traguardi, compleanni e brindisi'],
  ['Disco Party Sabato Sera', 'WEEKEND PARTY', 'disco-ball', 'Sfera disco retrò-futuristica per flyer locali, inviti e storie Instagram'],
  ['Cappellino Pois Arcobaleno', 'BUON ONOMASTICO', 'party-hat', 'Cappello a cono festivo versatile per auguri di onomastico e feste a sorpresa'],
  ['Piñata Caramelle & Stelle', 'PIOOGIA DI DOLCI', 'pinata-star', 'Piñata pop carica di stelle e coriandoli per feste a tema e inviti'],
  ['Cupcake Party Conetti Fluo', 'DOLCE FESTA', 'cupcake-pop', 'Sticker dolce colorato perfetto per pacchetti caramelle e candy bar'],
  ['Regalo Compleanno Express', 'REGALO SPECIALE', 'gift-box-bow', 'Etichetta chiudipacco vivace per doni dell’ultimo minuto di grande impatto'],
  ['Brindisi Aperitivo & Party', 'SALUTE & FESTA', 'champagne-pop', 'Coppia di calici scintillanti per festeggiamenti tra amici e aperitivi'],
  ['Corona Stella del Party', 'STAR DELLA FESTA', 'queen-crown', 'Badge celebrativo per chi anima ogni festa e compleanno'],
  ['Cartolina Auguri dal Cuore', 'AUGURI SPECIALI', 'thank-you-card', 'Biglietto augurale pop con cuore centrale e coriandoli colorati'],
  ['Sigillo Festa a Sorpresa', 'FESTA A SORPRESA', 'wax-seal', 'Adesivo sigilla-busta ad alta visibilità per organizzare party segreti'],
  ['Palloncini Compleanno +1', 'UN ANNO IN PIÙ', 'party-balloons', 'Sticker autoironico e colorato per festeggiare un altro anno brillante'],
  ['Torta Fetta Gigante Pop', 'VOGLIO LA TORTA', 'birthday-cake', 'Grafica golosa pop-retro perfetta per magliette e gadget compleanno'],
  ['Popper Coriandoli Neon', 'VIVA GLI SPOSI', 'party-popper', 'Esplosione di gioia versatile anche per addii al nubilato, feste e brindisi'],
  ['Disco Ball Mirror Y2K', 'BRILLA STANOTTE', 'disco-ball', 'Adesivo olografico-pop per serate di compleanno in discoteca o in casa'],
  ['Cappello Festa Stellato', 'MODO FESTA ON', 'party-hat', 'Badge immediato che accende il mood festa su chat, storie e sticker'],
  ['Piñata Esplosiva Festa', 'SUPER AUGURI', 'pinata-star', 'Piñata dinamica per biglietti tridimensionali e decorazioni festa'],
  ['Regalo Consegna Festa VIP', 'CONSEGNA AUGURI', 'gift-box-bow', 'Sticker packaging per e-commerce di regali e box personalizzate'],
  ['Sigillo Club Festa Pop', 'CELEBRATE POP', 'party-popper', 'Emblema conclusivo Birthday, Party & Celebration Pop pronto Canva e stampa'],
];

function buildSeries(entries: PartySeed[]): StickerItem[] {
  return entries.map(([name, motto, motif, descIt], idx) => {
    const num = String(idx + 7).padStart(2, '0');
    const code = `BP-${num}`;
    const id = `bp-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art ultra-colorata pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, packaging e social, categoria Birthday, Party & Celebration Pop, soggetto "${name}" (${descIt}) con scritta "${motto}", colori accesi magenta arancio azzurro giallo viola, stelle, coriandoli, contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'birthday-party-pop',
      motto,
      prompt,
      tags: [
        'birthday',
        'party',
        'celebration',
        'buon compleanno',
        'happy birthday',
        'coriandoli',
        'festa',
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
  });
}

const SERIES_44 = buildSeries(PARTY_44_ENTRIES);

// 6 bespoke + 44 series = EXACTLY 50 subjects
export const BIRTHDAY_PARTY_POP_STICKERS: StickerItem[] = [
  ...BESPOKE_6,
  ...SERIES_44,
];
