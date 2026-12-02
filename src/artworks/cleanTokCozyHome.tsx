import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

// 11 bespoke top subjects requested for CleanTok & Cozy Home Aesthetic
const BESPOKE_TOP_11: StickerItem[] = [
  {
    id: 'ch-01',
    code: 'CH-01',
    name: 'Flacone Spray Pop Art che Spara Scintille e Cuori',
    subtitle: 'Spruzzino per pulizie stile Pop Art con spruzzo esplosivo di scintille, cuori e contorni neri marcati',
    category: 'clean-tok-cozy-home',
    motto: 'SPLENDE TUTTO',
    prompt:
      'Clip art pop-retro Y2K Pop Art 1:1 3000x3000 px PNG trasparente compatibile Canva e etichette detersivo, flacone spray per pulizie che spara scintille e cuori con contorni neri marcati',
    tags: ['cleantok', 'flacone spray', 'pulizie', 'pop art', 'etichette', 'scintille', 'cuori'],
    palette: ['#FF1476', '#00E5FF', '#FFD400', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Trigger & Nozzle */}
        <path d="M132 108 L224 108 L244 92 L244 134 L132 134 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M142 134 L112 178" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M142 134 L112 178" fill="none" stroke="#00E5FF" strokeWidth="5" strokeLinecap="round" />
        {/* Bottle Neck & Body */}
        <rect x="148" y="132" width="50" height="28" rx="6" fill="#00E5FF" stroke={INK} strokeWidth="7" />
        <path d="M144 158 H202 L236 218 L236 306 C236 318, 224 324, 212 324 H134 C122 324, 110 318, 110 306 L110 218 Z" fill="#FF1476" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        {/* Pop Art Label */}
        <rect x="128" y="216" width="90" height="72" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <text x="173" y="246" textAnchor="middle" fill={INK} fontSize="15" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CLEAN
        </text>
        <text x="173" y="272" textAnchor="middle" fill="#FF1476" fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          MAGIC
        </text>
        {/* Shooting Sparkles & Hearts */}
        <path d="M254 114 L296 96 M254 122 L308 134 M252 130 L286 168" fill="none" stroke="#00E5FF" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 8" />
        <path d="M312 110 C296 96, 288 86, 288 78 C288 70, 295 66, 302 69 C306 71, 309 75, 312 79 C315 75, 318 71, 322 69 C329 66, 336 70, 336 78 C336 86, 328 96, 312 110 Z" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <path d="M318 148 L324 162 L338 168 L324 174 L318 188 L312 174 L298 168 L312 162 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx="274" cy="70" r="8" fill="#00E5FF" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'ch-02',
    code: 'CH-02',
    name: 'Guanti di Gomma Gialli Incrociati con Stelle',
    subtitle: 'Paio di guanti gialli per pulizie incrociati con risvolto pop, stelle brillanti e contorni neri marcati',
    category: 'clean-tok-cozy-home',
    motto: 'MANI DA REGINA',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e Clean With Me, guanti di gomma gialli incrociati con stelle e contorni neri marcati',
    tags: ['guanti di gomma', 'pulizie', 'stelle', 'cleantok', 'giallo', 'pop retro'],
    palette: ['#FFD400', '#FF1476', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Left Glove */}
        <g transform="rotate(-22 162 200)">
          <path d="M122 152 C122 118, 138 118, 140 152 L144 102 C144 86, 162 86, 162 102 L166 96 C166 80, 184 80, 184 96 L186 106 C188 92, 204 92, 204 108 L202 162 C214 152, 226 164, 214 182 L202 288 H120 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <rect x="116" y="254" width="90" height="36" rx="10" fill="#FF1476" stroke={INK} strokeWidth="7" />
        </g>
        {/* Right Glove */}
        <g transform="rotate(22 238 200)">
          <path d="M198 182 C186 164, 198 152, 210 162 L208 108 C208 92, 224 92, 226 106 L228 96 C228 80, 246 80, 246 96 L250 102 C250 86, 268 86, 268 102 L272 152 C274 118, 290 118, 290 152 L292 288 H210 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <rect x="206" y="254" width="90" height="36" rx="10" fill="#00E5FF" stroke={INK} strokeWidth="7" />
        </g>
        {/* Stars */}
        <polygon points="200,66 210,88 234,90 216,106 222,130 200,118 178,130 184,106 166,90 190,88" fill="#FF1476" stroke={INK} strokeWidth="5.5" strokeLinejoin="round" />
        <path d="M84 126 L90 140 L104 146 L90 152 L84 166 L78 152 L64 146 L78 140 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M316 126 L322 140 L336 146 L322 152 L316 166 L310 152 L296 146 L310 140 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'ch-03',
    code: 'CH-03',
    name: 'Scritta Groovy "Clean Freak"',
    subtitle: 'Lettering groovy anni 70/Y2K bicolore "CLEAN FREAK" con bolle di sapone e scintille pop',
    category: 'clean-tok-cozy-home',
    motto: 'CLEAN FREAK',
    prompt:
      'Clip art lettering groovy pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e copertine Clean With Me, scritta Clean Freak con bolle e contorni neri marcati',
    tags: ['clean freak', 'groovy', 'lettering', 'cleantok', 'y2k', 'copertina video'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Wavy retro ribbon backing */}
        <rect x="64" y="102" width="272" height="196" rx="44" fill="#FFFDF5" stroke={INK} strokeWidth="9" />
        <rect x="78" y="116" width="244" height="168" rx="34" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <text x="200" y="190" textAnchor="middle" fill="#FFD400" stroke={INK} strokeWidth="10" paintOrder="stroke" fontSize="62" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CLEAN
        </text>
        <text x="200" y="256" textAnchor="middle" fill="#FF1476" stroke={INK} strokeWidth="10" paintOrder="stroke" fontSize="58" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          FREAK
        </text>
        {/* Bubbles & sparkles */}
        <circle cx="88" cy="98" r="20" fill="#FFD400" stroke={INK} strokeWidth="5.5" />
        <circle cx="312" cy="296" r="18" fill="#FF1476" stroke={INK} strokeWidth="5.5" />
        <path d="M314 82 L320 96 L334 102 L320 108 L314 122 L308 108 L294 102 L308 96 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'ch-04',
    code: 'CH-04',
    name: "Aspirapolvere Retrò Anni '50 con Fiamme",
    subtitle: 'Aspirapolvere vintage anni 50 turbo-caricato con fiamme tattoo-pop e contorni neri marcati',
    category: 'clean-tok-cozy-home',
    motto: 'TURBO PULIZIA',
    prompt:
      "Clip art pop-retro anni 50 1:1 3000x3000 px PNG trasparente compatibile Canva e sticker CleanTok, aspirapolvere retrò anni 50 con fiamme pop e contorni neri marcati",
    tags: ['aspirapolvere', 'anni 50', 'vintage', 'fiamme', 'cleantok', 'turbo pulizia'],
    palette: ['#E11D48', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Flames behind */}
        <path d="M98 190 C78 144, 114 112, 128 144 C140 94, 184 74, 196 124 C216 96, 248 118, 240 162 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M114 190 C104 160, 126 144, 138 164 C148 128, 178 120, 186 154 Z" fill="#FF1476" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {/* 1950s Canister Vacuum Body */}
        <path d="M104 208 C104 156, 246 156, 254 208 Z" fill="#00E5FF" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M90 208 H268 L278 256 H82 Z" fill="#E11D48" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="136" y="190" width="84" height="18" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
        {/* Wheels */}
        <circle cx="128" cy="264" r="24" fill={INK} />
        <circle cx="128" cy="264" r="10" fill="#FFD400" />
        <circle cx="232" cy="264" r="24" fill={INK} />
        <circle cx="232" cy="264" r="10" fill="#FFD400" />
        {/* Curved Hose & Nozzle */}
        <path d="M254 190 C306 184, 318 128, 286 98" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M254 190 C306 184, 318 128, 286 98" fill="none" stroke="#FFD400" strokeWidth="5" strokeLinecap="round" />
        <polygon points="266,90 306,78 314,104 274,116" fill="#00E5FF" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'ch-05',
    code: 'CH-05',
    name: 'Bolle di Sapone Iridescenti con Faccine Smiley',
    subtitle: 'Grappolo di bolle di sapone Y2K iridescenti con faccine smiley sorridenti e riflessi bianchi',
    category: 'clean-tok-cozy-home',
    motto: 'BOLLE FELICI',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e etichette sapone, bolle di sapone iridescenti con faccine smiley sorridenti e contorni neri marcati',
    tags: ['bolle di sapone', 'smiley', 'iridescenti', 'y2k', 'cleantok', 'etichette'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#A855F7'],
    featured: true,
    render: () => (
      <g>
        {/* Main Large Smiley Bubble */}
        <circle cx="186" cy="204" r="88" fill="#00E5FF" stroke={INK} strokeWidth="9" />
        <circle cx="186" cy="204" r="72" fill="#E0F2FE" opacity="0.55" />
        <path d="M132 156 C148 134, 174 128, 198 134" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
        <circle cx="160" cy="196" r="8" fill={INK} />
        <circle cx="212" cy="196" r="8" fill={INK} />
        <path d="M158 226 Q186 250 214 226" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {/* Pink Smiley Bubble top-right */}
        <circle cx="282" cy="120" r="46" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <path d="M260 96 C268 88, 280 86, 290 88" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <circle cx="268" cy="116" r="5" fill="#FFFDF5" />
        <circle cx="296" cy="116" r="5" fill="#FFFDF5" />
        <path d="M268 132 Q282 144 296 132" fill="none" stroke="#FFFDF5" strokeWidth="4.5" strokeLinecap="round" />
        {/* Yellow Smiley Bubble top-left */}
        <circle cx="102" cy="108" r="34" fill="#FFD400" stroke={INK} strokeWidth="6.5" />
        <circle cx="92" cy="104" r="4" fill={INK} />
        <circle cx="112" cy="104" r="4" fill={INK} />
        <path d="M92 116 Q102 126 112 116" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {/* Lilac tiny bubble */}
        <circle cx="290" cy="264" r="28" fill="#A855F7" stroke={INK} strokeWidth="6" />
        <path d="M276 252 C282 246, 290 246, 296 248" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ch-06',
    code: 'CH-06',
    name: 'Spugna con Corona da Regina',
    subtitle: 'Spugna pop bicolore per piatti e casa incoronata regina delle pulizie con bollicine e scintille',
    category: 'clean-tok-cozy-home',
    motto: 'REGINA DEL PULITO',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e CleanTok, spugna da cucina con corona da regina dorata, faccina pop e contorni neri marcati',
    tags: ['spugna', 'corona da regina', 'pulizie', 'cleantok', 'umorismo', 'pop art'],
    palette: ['#FFD400', '#FF1476', '#4ADE80', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Queen Crown */}
        <polygon points="148,142 134,82 174,108 200,66 226,108 266,82 252,142" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="134" cy="78" r="9" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <circle cx="200" cy="62" r="11" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <circle cx="266" cy="78" r="9" fill="#FF1476" stroke={INK} strokeWidth="5" />
        {/* Sponge Scrub Layer */}
        <rect x="94" y="140" width="212" height="44" rx="14" fill="#4ADE80" stroke={INK} strokeWidth="8" />
        {/* Sponge Main Yellow Body */}
        <rect x="94" y="178" width="212" height="122" rx="22" fill="#FACC15" stroke={INK} strokeWidth="9" />
        {/* Sponge pores */}
        <circle cx="132" cy="212" r="9" fill="#EAB308" stroke={INK} strokeWidth="4" />
        <circle cx="268" cy="220" r="10" fill="#EAB308" stroke={INK} strokeWidth="4" />
        <circle cx="144" cy="270" r="7" fill="#EAB308" stroke={INK} strokeWidth="3.5" />
        {/* Cute Diva Face */}
        <circle cx="176" cy="232" r="7" fill={INK} />
        <circle cx="224" cy="232" r="7" fill={INK} />
        <path d="M184 252 Q200 266 216 252" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ch-07',
    code: 'CH-07',
    name: 'Candela Profumata Accesa "Good Smells Only"',
    subtitle: 'Candela in vasetto pop con fiamma accesa, scintille aromatiche ed etichetta "GOOD SMELLS ONLY"',
    category: 'clean-tok-cozy-home',
    motto: 'GOOD SMELLS ONLY',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e etichette candele, candela profumata accesa con etichetta Good Smells Only e contorni neri marcati',
    tags: ['candela profumata', 'good smells only', 'cozy home', 'etichette', 'cleantok'],
    palette: ['#FF1476', '#FFD400', '#4ADE80', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Glowing Halo & Flame */}
        <circle cx="200" cy="96" r="34" fill="#FEF08A" opacity="0.6" />
        <path d="M200 58 C222 86, 224 114, 200 122 C176 114, 178 86, 200 58 Z" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <path d="M200 84 C208 98, 208 110, 200 116 C192 110, 192 98, 200 84 Z" fill="#FF1476" />
        <line x1="200" y1="122" x2="200" y2="140" stroke={INK} strokeWidth="6" />
        {/* Candle Glass Vessel */}
        <rect x="116" y="140" width="168" height="170" rx="22" fill="#FF1476" stroke={INK} strokeWidth="9" />
        <rect x="116" y="140" width="168" height="24" rx="8" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Label */}
        <rect x="136" y="182" width="128" height="106" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <text x="200" y="216" textAnchor="middle" fill="#FF1476" fontSize="19" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          GOOD
        </text>
        <text x="200" y="242" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SMELLS
        </text>
        <text x="200" y="270" textAnchor="middle" fill="#4ADE80" stroke={INK} strokeWidth="3.5" paintOrder="stroke" fontSize="20" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          ONLY
        </text>
        {/* Sparkles */}
        <path d="M90 120 L96 132 L108 138 L96 144 L90 156 L84 144 L72 138 L84 132 Z" fill="#FFD400" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M310 120 L316 132 L328 138 L316 144 L310 156 L304 144 L292 138 L304 132 Z" fill="#00E5FF" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'ch-08',
    code: 'CH-08',
    name: 'Cestino della Biancheria Pieno con Cartello "Send Help"',
    subtitle: 'Cesta stracolma di vestiti e calzini pop con cartello d’emergenza ironico "SEND HELP"',
    category: 'clean-tok-cozy-home',
    motto: 'SEND HELP',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e CleanTok, cestino della biancheria pieno con cartello Send Help e contorni neri marcati',
    tags: ['cestino biancheria', 'send help', 'lavanderia', 'cleantok', 'ironia', 'casa'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Clothes pile overflowing */}
        <path d="M116 178 C108 136, 148 118, 174 140 C190 100, 238 104, 246 138 C272 122, 298 144, 286 178 Z" fill="#FF1476" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="152" cy="148" r="24" fill="#FFD400" stroke={INK} strokeWidth="6" />
        {/* Hanging Sock */}
        <path d="M254 164 L282 192 L268 206 L246 184 Z" fill="#4ADE80" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        {/* Laundry Basket */}
        <rect x="92" y="172" width="216" height="26" rx="10" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <polygon points="104,198 296,198 272,306 128,306" fill="#00E5FF" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Basket slots */}
        <line x1="154" y1="216" x2="162" y2="288" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <line x1="200" y1="216" x2="200" y2="288" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <line x1="246" y1="216" x2="238" y2="288" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {/* Send Help Sign Stick */}
        <line x1="206" y1="74" x2="206" y2="128" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <rect x="122" y="64" width="168" height="46" rx="10" transform="rotate(-5 206 87)" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <text x="206" y="95" textAnchor="middle" transform="rotate(-5 206 87)" fill="#E11D48" fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SEND HELP!
        </text>
      </g>
    ),
  },
  {
    id: 'ch-09',
    code: 'CH-09',
    name: 'Mano Stile Rosie the Riveter che Tiene uno Straccio',
    subtitle: 'Iconico pugno pop con bandana a pois rossa che impugna un panno pulizie con forza "WE CAN CLEAN"',
    category: 'clean-tok-cozy-home',
    motto: 'FORZA PULIZIE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, mano stile Rosie the Riveter con bandana a pois rossa che tiene uno straccio da pulizia e contorni neri marcati',
    tags: ['rosie the riveter', 'straccio', 'panno pulizie', 'cleantok', 'pop art'],
    palette: ['#E11D48', '#FFD400', '#00E5FF', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Starburst Power Circle behind */}
        <circle cx="200" cy="196" r="118" fill="#FFD400" stroke={INK} strokeWidth="8" />
        {/* Forearm & Blue Denim Sleeve */}
        <path d="M134 294 L168 186 L236 186 L248 294 Z" fill="#2563EB" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="158" y="180" width="84" height="24" rx="8" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <circle cx="176" cy="192" r="4" fill="#FFFFFF" />
        <circle cx="200" cy="192" r="4" fill="#FFFFFF" />
        <circle cx="224" cy="192" r="4" fill="#FFFFFF" />
        {/* Fist holding Pop Cleaning Cloth */}
        <path d="M156 124 C156 102, 244 102, 244 124 L244 176 H156 Z" fill="#FDE68A" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Waving Cleaning Cloth */}
        <path d="M126 110 C150 90, 250 90, 274 114 C284 148, 256 174, 240 162 C230 132, 170 132, 160 162 C136 172, 114 146, 126 110 Z" fill="#00E5FF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Knuckles */}
        <rect x="166" y="132" width="68" height="32" rx="12" fill="#FDE68A" stroke={INK} strokeWidth="6" />
        <line x1="184" y1="132" x2="184" y2="164" stroke={INK} strokeWidth="4.5" />
        <line x1="202" y1="132" x2="202" y2="164" stroke={INK} strokeWidth="4.5" />
        <line x1="220" y1="132" x2="220" y2="164" stroke={INK} strokeWidth="4.5" />
      </g>
    ),
  },
  {
    id: 'ch-10',
    code: 'CH-10',
    name: 'Ferro da Stiro Vintage con Vapore a Forma di Cuori',
    subtitle: 'Ferro da stiro smaltato anni 50 che sbuffa nuvolette di vapore a cuoricini pop',
    category: 'clean-tok-cozy-home',
    motto: 'STIRATO CON AMORE',
    prompt:
      'Clip art pop-retro vintage 1:1 3000x3000 px PNG trasparente compatibile Canva e lavanderia, ferro da stiro vintage con vapore a forma di cuori e contorni neri marcati',
    tags: ['ferro da stiro', 'vintage', 'cuori', 'vapore', 'lavanderia', 'cozy home'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Heart Steam Puffs */}
        <path d="M144 134 C126 120, 118 108, 118 98 C118 88, 126 82, 134 86 C139 88, 142 92, 144 96 C146 92, 149 88, 154 86 C162 82, 170 88, 170 98 C170 108, 162 120, 144 134 Z" fill="#FF1476" stroke={INK} strokeWidth="5.5" />
        <path d="M210 106 C198 96, 192 88, 192 80 C192 73, 198 69, 204 72 C207 73, 209 76, 210 79 C211 76, 213 73, 216 72 C222 69, 228 73, 228 80 C228 88, 222 96, 210 106 Z" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Handle */}
        <path d="M168 188 L194 142 H292 C304 142, 310 156, 302 172 L286 218" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M168 188 L194 142 H292 C304 142, 310 156, 302 172 L286 218" fill="none" stroke="#FFD400" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Vintage Iron Body */}
        <path d="M84 268 C102 212, 166 196, 286 206 L296 268 Z" fill="#00E5FF" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        {/* Metallic Soleplate */}
        <rect x="76" y="268" width="228" height="26" rx="10" fill="#E4E4E7" stroke={INK} strokeWidth="8" />
        {/* Dial knob */}
        <circle cx="222" cy="236" r="14" fill="#FF1476" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'ch-11',
    code: 'CH-11',
    name: 'Targhetta "Home Sweet Chaos"',
    subtitle: 'Targa decorativa smaltata pop-retrò con fiori, cuori e scritta bicolore "HOME SWEET CHAOS"',
    category: 'clean-tok-cozy-home',
    motto: 'HOME SWEET CHAOS',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e home decor, targhetta decorativa Home Sweet Chaos con cuori, fiori e contorni neri marcati',
    tags: ['home sweet chaos', 'targhetta', 'cozy home', 'cleantok', 'home decor', 'casa'],
    palette: ['#FF1476', '#FFD400', '#4ADE80', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Hanging Cord */}
        <polyline points="146,120 200,72 254,120" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="200" cy="72" r="10" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Scalloped Decorative Plaque */}
        <rect x="68" y="114" width="264" height="176" rx="34" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <rect x="84" y="130" width="232" height="144" rx="24" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Text */}
        <text x="200" y="176" textAnchor="middle" fill={INK} fontSize="28" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HOME
        </text>
        <text x="200" y="212" textAnchor="middle" fill="#4ADE80" stroke={INK} strokeWidth="4.5" paintOrder="stroke" fontSize="26" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SWEET
        </text>
        <text x="200" y="256" textAnchor="middle" fill="#FF1476" stroke={INK} strokeWidth="6" paintOrder="stroke" fontSize="38" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CHAOS
        </text>
        {/* Tiny Heart Accents */}
        <circle cx="108" cy="154" r="9" fill="#FF1476" stroke={INK} strokeWidth="4" />
        <circle cx="292" cy="154" r="9" fill="#00E5FF" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
];

type CleanHomeSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['circle', 'starburst', 'badge', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];
const PALETTES: string[][] = [
  ['#00E5FF', '#FFD400', '#FF1476', '#111111'],
  ['#FF1476', '#4ADE80', '#FFD400', '#111111'],
  ['#9333EA', '#00E5FF', '#FFD400', '#111111'],
  ['#16A34A', '#FFD400', '#FF1476', '#111111'],
];

// 39 additional original subjects (ch-12 .. ch-50) => 11 top + 39 additional = EXACTLY 50 subjects
const CLEAN_HOME_39_ENTRIES: CleanHomeSeed[] = [
  ['Etichetta Barattolo Zucchero Pop', 'ZUCCHERO POP', 'pantry-jar', 'Adesivo pop-retrò per barattoli di vetro e dispensa organizzata'],
  ['Etichetta Barattolo Caffè Ordine', 'CAFFÈ DEL MATTINO', 'pantry-jar', 'Etichetta lavabile per contenitori cucina e corner caffè CleanTok'],
  ['Etichetta Barattolo Pasta & Grani', 'DISPENSA TOP', 'pantry-jar', 'Sticker cucina organizzato con cornice pop-Y2K per barattoli trasparenti'],
  ['Flacone Sgrassatore Limone Pop', 'ZERO ALONI', 'spray-bottle', 'Etichetta resistente per flaconi detersivo fai-da-te e pulizie'],
  ['Spray Vetri Brillanti Y2K', 'SPLENDE TUTTO', 'spray-bottle', 'Adesivo per flaconi pulisci-vetri e copertine reel Clean With Me'],
  ['Spray Profuma Tessuti Casa', 'FRESCO PULITO', 'spray-bottle', 'Etichetta pop per flaconi profumatori tessuti e armadi profumati'],
  ['Bolle Bucato Profumato', 'PROFUMO DI PULITO', 'soap-bubbles', 'Grafica bollicine per etichette ammorbidente e zona lavanderia'],
  ['Cesta Calzini Spaiati Club', 'CERCO CALZINO', 'laundry-basket', 'Sticker autoironico per lavanderia, ceste biancheria e organizer'],
  ['Piegatura Vestiti Sunday Reset', 'SUNDAY RESET', 'laundry-basket', 'Badge CleanTok per video reset domenicale della casa e cambio armadio'],
  ['Aspirapolvere Domenicale Express', 'CASA BRILLANTE', 'retro-vacuum', 'Illustrazione pop per checklist pulizie settimanali e planner domestico'],
  ['Guanti Squadra Clean With Me', 'CLEAN WITH ME', 'rubber-gloves', 'Copertina pop-retro perfetta per thumbnail YouTube e TikTok CleanTok'],
  ['Candela Vaniglia & Cozy Night', 'CASA ACCOGLIENTE', 'scented-candle', 'Adesivo atmosfera serale per candele artigianali e momenti relax'],
  ['Candela Bucato Fresco Pop', 'ARIA DI PULITO', 'scented-candle', 'Etichetta pop per candele profumate agli agrumi e cotone fresco'],
  ['Tazza Tè sul Divano Cozy', 'MODALITÀ DIVANO', 'pottery-mug', 'Grafica cozy home per tazze print-on-demand e cuscini da salotto'],
  ['Tazza Caffè Post-Pulizie', 'MERITATO RELAX', 'espresso-cup', 'Sticker soddisfazione dopo aver riordinato tutta la casa'],
  ['Barattolo Biscotti Organizzato', 'ANGOLO DOLCE', 'pantry-jar', 'Etichetta pop-retrò per biscottiere, farine e contenitori cucina'],
  ['Etichetta Detersivo Lavatrice', 'BUCATO TOP', 'soap-bubbles', 'Adesivo chiaro e pop per dispenser detersivo liquido e perle'],
  ['Etichetta Ammorbidente Floreale', 'MORBIDEZZA', 'wax-seal', 'Sigillo pop-retrò per flaconi ammorbidente e capsule lavatrice'],
  ['Lista Spesa & Dispensa Pop', 'TUTTO IN ORDINE', 'receipt-paid', 'Grafica stile scontrino per home organizer e taccuini spesa'],
  ['Tag Organizzazione Armadi', 'DECLUTTERING', 'barcode-tag', 'Cartellino pop per scatole cambio stagione e contenitori armadio'],
  ['Box Salvaspazio Sottoletto', 'SPAZIO LIBERO', 'pack-order-box', 'Adesivo identificativo per scatole organizzazione casa e traslochi'],
  ['Piantina Grassa & Casa Pulita', 'ANGOLO VERDE', 'pantry-jar', 'Illustrazione cozy per amanti di piante da interno e mensole ordinate'],
  ['Spugna & Schiuma Party Pop', 'SCHIUMA PARTY', 'soap-bubbles', 'Sticker divertente per porta-spugne, lavelli e gadget cucina'],
  ['Guanti Anti-Disordine Pop', 'STOP DISORDINE', 'rubber-gloves', 'Badge motivazionale CleanTok contro le pile di vestiti sulla sedia'],
  ['Aspirapolvere Casa da Rivista', 'CASA PERFETTA', 'retro-vacuum', 'Grafica retrò anni 50 per cover planner domestici e sticker'],
  ['Cesta Lavanderia Self-Care', 'GIORNO BUCATO', 'laundry-basket', 'Adesivo pastello-pop per rendere allegra la zona lavatrice'],
  ['Flacone Aceto & Bicarbonato', 'PULITO NATURALE', 'spray-bottle', 'Etichetta pop per detergenti ecologici e ricette naturali fatte in casa'],
  ['Barattolo Spezie & Aromi', 'SPEZIE IN ORDINE', 'pantry-jar', 'Etichetta compatta per vasetti spezie, sale, pepe e origano'],
  ['Candela Domenica di Pioggia', 'DOMENICA COZY', 'scented-candle', 'Sticker caldo e rilassante per diari autunnali e candele di soia'],
  ['Tazza Cappuccino & Ordine', 'PRIMA IL CAFFÈ', 'pottery-mug', 'Illustrazione cozy per mattina tranquilla in una casa appena pulita'],
  ['Sigillo Casa Profumata VIP', 'CASA PROFUMATA', 'wax-seal', 'Bollino pop per sacchetti profumabiancheria e pacchetti home decor'],
  ['Corona Casa Sempre in Ordine', 'HOME ORGANIZER', 'queen-crown', 'Badge premio per professionisti e appassionati di home organizing'],
  ['Cuore Cerotto Ordine Mentale', 'CASA SERENA', 'heart-bandaid', 'Sticker legame tra casa ordinata, calma mentale e benessere cozy'],
  ['Cartolina Benvenuti a Casa', 'CASA DOLCE CASA', 'thank-you-card', 'Biglietto pop per ospiti, regali inaugurazione casa e Airbnb'],
  ['Shopper Spesa Zero Plastica', 'SPESA GREEN', 'tote-boss', 'Grafica vivace per borse riutilizzabili in tela e spesa settimanale'],
  ['Barattolo Capsule & Cialde', 'ANGOLO CAFFÈ', 'pantry-jar', 'Etichetta pop per barattoli cialde espresso e zucchero di canna'],
  ['Bolle di Sapone Spa Bagno', 'BAGNO RELAX', 'soap-bubbles', 'Adesivo per barattoli sali da bagno, saponette e organizer bagno'],
  ['Spray Igienizzante Multiuso', 'BRILLA TUTTO', 'spray-bottle', 'Etichetta universale resistente all’acqua per spruzzini multiuso'],
  ['Sigillo Club CleanTok & Cozy', 'CLEANTOK CLUB', 'pantry-jar', 'Emblema finale CleanTok & Cozy Home Aesthetic pronto stampa e Canva'],
];

function buildSeries(entries: CleanHomeSeed[]): StickerItem[] {
  return entries.map(([name, motto, motif, descIt], idx) => {
    const num = String(idx + 12).padStart(2, '0');
    const code = `CH-${num}`;
    const id = `ch-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K Pop Art 1:1 3000x3000 px PNG trasparente compatibile Canva ed etichette casa, categoria CleanTok & Cozy Home Aesthetic, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'clean-tok-cozy-home',
      motto,
      prompt,
      tags: [
        'cleantok',
        'cozy home',
        'organizzazione casa',
        'etichette barattoli',
        'clean with me',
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

const SERIES_39 = buildSeries(CLEAN_HOME_39_ENTRIES);

// 11 bespoke top subjects + 39 series = EXACTLY 50 subjects
export const CLEAN_TOK_COZY_HOME_STICKERS: StickerItem[] = [
  ...BESPOKE_TOP_11,
  ...SERIES_39,
];
