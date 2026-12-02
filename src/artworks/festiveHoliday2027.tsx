import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

const BESPOKE_HOLIDAY_4: StickerItem[] = [
  {
    id: 'fh-01',
    code: 'FH-01',
    name: 'Pacco Regalo Pop con Fiocco Gigante',
    subtitle: 'Scatola regalo natalizia rosa e oro con fiocco gigante, stelle e contorni neri marcati',
    category: 'festive-holiday-2027',
    motto: 'REGALO TOP',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e chiudipacco, pacco regalo festivo con fiocco dorato gigante e contorni neri marcati',
    tags: ['pacco regalo', 'fiocco', 'natale', 'chiudipacco', 'feste', 'packaging'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Oversized ribbon bow */}
        <path d="M196 144 C132 100, 126 56, 174 72 C192 78, 198 106, 200 132 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M204 144 C268 100, 274 56, 226 72 C208 78, 202 106, 200 132 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Gift Box Lid */}
        <rect x="74" y="138" width="252" height="44" rx="12" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        {/* Gift Box Base */}
        <rect x="90" y="182" width="220" height="136" rx="18" fill="#FF1476" stroke={INK} strokeWidth="9" />
        {/* Vertical & Horizontal Ribbon */}
        <rect x="176" y="138" width="48" height="180" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <circle cx="200" cy="138" r="20" fill="#FFD400" stroke={INK} strokeWidth="7" />
        {/* Sparkles */}
        <path d="M72 94 L78 108 L92 114 L78 120 L72 134 L66 120 L52 114 L66 108 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M326 98 L331 110 L343 115 L331 120 L326 132 L321 120 L309 115 L321 110 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'fh-02',
    code: 'FH-02',
    name: 'Pallina di Natale Retrò a Righe Pop',
    subtitle: 'Addobbo pallina natalizia a righe festive, stella centrale e gancio dorato retrò',
    category: 'festive-holiday-2027',
    motto: 'BUONE FESTE',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, pallina di Natale addobbo festivo a righe colorate con stella e contorni neri marcati',
    tags: ['pallina di natale', 'addobbo', 'feste', 'retro pop', 'y2k'],
    palette: ['#E11D48', '#FFD400', '#4ADE80', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Top Ring & Cap */}
        <circle cx="200" cy="70" r="14" fill="none" stroke={INK} strokeWidth="7" />
        <rect x="174" y="84" width="52" height="28" rx="8" fill="#FFD400" stroke={INK} strokeWidth="7" />
        {/* Main Ornament Disc */}
        <circle cx="200" cy="212" r="108" fill="#E11D48" stroke={INK} strokeWidth="9" />
        {/* Wavy Festive Stripes */}
        <path d="M104 166 Q200 138 296 166" fill="none" stroke="#FFD400" strokeWidth="18" strokeLinecap="round" />
        <path d="M100 252 Q200 226 300 252" fill="none" stroke="#4ADE80" strokeWidth="18" strokeLinecap="round" />
        {/* Center Pop Star */}
        <polygon
          points="200,152 214,186 250,186 222,208 232,244 200,222 168,244 178,208 150,186 186,186"
          fill="#FFFDF5"
          stroke={INK}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
        {/* Gloss arc */}
        <path d="M128 144 C118 164, 114 184, 118 206" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      </g>
    ),
  },
  {
    id: 'fh-03',
    code: 'FH-03',
    name: 'Cioccolata Calda Festiva con Bastoncino di Zucchero',
    subtitle: 'Tazza invernale fumante con marshmallow soffici, bastoncino di zucchero e fiocchi di neve',
    category: 'festive-holiday-2027',
    motto: 'INVERNO DOLCE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e regali handmade, tazza cioccolata calda natalizia con marshmallow, bastoncino di zucchero e contorni neri marcati',
    tags: ['cioccolata calda', 'marshmallow', 'bastoncino di zucchero', 'inverno', 'natale'],
    palette: ['#FF1476', '#4ADE80', '#FFFDF5', '#FFD400'],
    featured: true,
    render: () => (
      <g>
        {/* Candy cane peeking right */}
        <path
          d="M236 144 L274 84 C288 64, 318 76, 310 102"
          fill="none"
          stroke={INK}
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          d="M236 144 L274 84 C288 64, 318 76, 310 102"
          fill="none"
          stroke="#FFFDF5"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M236 144 L274 84 C288 64, 318 76, 310 102"
          fill="none"
          stroke="#E11D48"
          strokeWidth="12"
          strokeDasharray="10 12"
          strokeLinecap="round"
        />
        {/* Mug handle */}
        <path d="M266 178 C320 178, 320 272, 264 272" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M266 178 C320 178, 320 272, 264 272" fill="none" stroke="#4ADE80" strokeWidth="10" strokeLinecap="round" />
        {/* Marshmallows */}
        <rect x="118" y="106" width="44" height="38" rx="10" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <rect x="168" y="96" width="44" height="42" rx="10" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <rect x="212" y="108" width="40" height="36" rx="10" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Mug body */}
        <rect x="92" y="138" width="178" height="176" rx="30" fill="#FF1476" stroke={INK} strokeWidth="9" />
        {/* Heart & snowflake patch */}
        <circle cx="181" cy="226" r="44" fill="#FFD400" stroke={INK} strokeWidth="6" />
        <path d="M181 248 C161 232, 155 218, 155 208 C155 198, 163 192, 173 196 C177 198, 179 202, 181 206 C183 202, 185 198, 189 196 C199 192, 207 198, 207 208 C207 218, 201 232, 181 248 Z" fill="#E11D48" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'fh-04',
    code: 'FH-04',
    name: 'Chiudipacco Regalo Pop "Speciale Per Te"',
    subtitle: 'Cartellino chiudipacco festivo con agrifoglio pop, nastro dorato e scritta "Speciale Per Te"',
    category: 'festive-holiday-2027',
    motto: 'SPECIALE PER TE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e packaging natalizio, chiudipacco etichetta regalo Speciale Per Te con agrifoglio e contorni neri marcati',
    tags: ['chiudipacco', 'etichetta regalo', 'speciale per te', 'packaging', 'natale'],
    palette: ['#FFD400', '#4ADE80', '#E11D48', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Gift Tag String Loop */}
        <path d="M190 66 C184 44, 216 44, 210 66" fill="none" stroke={INK} strokeWidth="7" />
        {/* Classic Tag Polygon */}
        <polygon points="122,98 200,66 278,98 278,324 122,324" fill="#FFD400" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
        <circle cx="200" cy="98" r="11" fill="#FFFDF5" stroke={INK} strokeWidth="5" />
        {/* Inner cream frame */}
        <rect x="138" y="130" width="124" height="174" rx="14" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Holly leaves & berries */}
        <ellipse cx="184" cy="164" rx="22" ry="11" transform="rotate(-24 184 164)" fill="#4ADE80" stroke={INK} strokeWidth="5" />
        <ellipse cx="216" cy="164" rx="22" ry="11" transform="rotate(24 216 164)" fill="#4ADE80" stroke={INK} strokeWidth="5" />
        <circle cx="200" cy="170" r="8" fill="#E11D48" stroke={INK} strokeWidth="4" />
        {/* Text */}
        <text x="200" y="226" textAnchor="middle" fill={INK} fontSize="21" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SPECIALE
        </text>
        <text x="200" y="258" textAnchor="middle" fill="#FF1476" fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PER TE
        </text>
      </g>
    ),
  },
];

const BESPOKE_NY_4: StickerItem[] = [
  {
    id: 'fh-31',
    code: 'FH-31',
    name: 'Scritta Groovy e Fuochi "BUON 2027"',
    subtitle: 'Badge festivo esplosivo con fuochi d’artificio pop, stelle filanti e scritta gigante "BUON 2027"',
    category: 'festive-holiday-2027',
    motto: 'BUON 2027!',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e storie social, scritta groovy festiva BUON 2027 con fuochi d artificio, stelle e contorni neri marcati',
    tags: ['2027', 'buon 2027', 'capodanno', 'fuochi d artificio', 'nuovo anno'],
    palette: ['#FFD400', '#FF1476', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Starburst party explosion */}
        <polygon
          points="200,58 232,114 298,84 276,148 342,174 286,214 318,274 248,262 222,326 184,268 120,302 138,236 70,218 116,170 84,110 154,122"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <rect x="74" y="138" width="252" height="128" rx="28" fill="#FFFDF5" stroke={INK} strokeWidth="8" />
        <text x="200" y="182" textAnchor="middle" fill="#00E5FF" stroke={INK} strokeWidth="5.5" paintOrder="stroke" fontSize="28" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BUON
        </text>
        <text x="200" y="246" textAnchor="middle" fill="#FFD400" stroke={INK} strokeWidth="8" paintOrder="stroke" fontSize="64" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          2027
        </text>
        {/* Confetti stars */}
        <path d="M98 86 L104 100 L118 106 L104 112 L98 126 L92 112 L78 106 L92 100 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M302 276 L308 290 L322 296 L308 302 L302 316 L296 302 L282 296 L296 290 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'fh-32',
    code: 'FH-32',
    name: 'Bottiglia di Spumante che Esplode "Happy New Year 2027"',
    subtitle: 'Bottiglia festiva con tappo che salta tra bollicine dorate ed etichetta "Happy New Year 2027"',
    category: 'festive-holiday-2027',
    motto: 'HAPPY NEW YEAR 2027',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, bottiglia di spumante che esplode per il Nuovo Anno con scritta Happy New Year 2027 e contorni neri marcati',
    tags: ['spumante', 'happy new year 2027', '2027', 'brindisi', 'capodanno'],
    palette: ['#4ADE80', '#FFD400', '#FF1476', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Champagne Pop Spray */}
        <path d="M236 122 C264 90, 294 82, 320 98 M236 122 C256 76, 280 56, 308 60" fill="none" stroke="#FFD400" strokeWidth="10" strokeLinecap="round" />
        <circle cx="316" cy="64" r="14" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <circle cx="290" cy="116" r="10" fill="#00E5FF" stroke={INK} strokeWidth="4.5" />
        {/* Tilted Champagne Bottle */}
        <g transform="rotate(28 192 206)">
          <rect x="172" y="84" width="40" height="72" rx="10" fill="#4ADE80" stroke={INK} strokeWidth="8" />
          <rect x="172" y="84" width="40" height="22" rx="6" fill="#FFD400" stroke={INK} strokeWidth="6" />
          <path d="M172 152 C142 164, 134 196, 134 226 L134 304 C134 316, 144 322, 154 322 H230 C240 322, 250 316, 250 304 L250 226 C250 196, 242 164, 212 152 Z" fill="#16A34A" stroke={INK} strokeWidth="9" />
          <rect x="148" y="204" width="88" height="76" rx="10" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
          <text x="192" y="238" textAnchor="middle" fill={INK} fontSize="16" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
            NEW YEAR
          </text>
          <text x="192" y="266" textAnchor="middle" fill="#FF1476" fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
            2027
          </text>
        </g>
        {/* Flying Cork */}
        <rect x="294" y="46" width="24" height="24" rx="6" transform="rotate(30 306 58)" fill="#FBBF24" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'fh-33',
    code: 'FH-33',
    name: 'Calici di Brindisi e Coriandoli "2027"',
    subtitle: 'Due calici festivi che brindano tra bollicine frizzanti e scudo dorato "2027"',
    category: 'festive-holiday-2027',
    motto: 'CIN CIN 2027',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, calici di champagne che brindano con coriandoli e scritta 2027, contorni neri marcati',
    tags: ['calici', 'brindisi', 'coriandoli', '2027', 'nuovo anno'],
    palette: ['#FFD400', '#00E5FF', '#FF1476', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Confetti dots & streamers */}
        <circle cx="96" cy="112" r="10" fill="#FF1476" stroke={INK} strokeWidth="4.5" />
        <circle cx="304" cy="114" r="10" fill="#00E5FF" stroke={INK} strokeWidth="4.5" />
        <path d="M192 78 L200 94 L216 100 L200 106 L192 122 L184 106 L168 100 L184 94 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {/* Left clinking flute */}
        <g transform="rotate(-14 148 184)">
          <polygon points="116,102 178,102 164,196 130,196" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <line x1="147" y1="196" x2="147" y2="274" stroke={INK} strokeWidth="8" />
          <rect x="116" y="272" width="62" height="14" rx="7" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        </g>
        {/* Right clinking flute */}
        <g transform="rotate(14 252 184)">
          <polygon points="222,102 284,102 270,196 236,196" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <line x1="253" y1="196" x2="253" y2="274" stroke={INK} strokeWidth="8" />
          <rect x="222" y="272" width="62" height="14" rx="7" fill="#FF1476" stroke={INK} strokeWidth="6" />
        </g>
        {/* Bold 2027 Ribbon */}
        <rect x="108" y="256" width="184" height="58" rx="16" fill={INK} stroke="#FFD400" strokeWidth="6" />
        <text x="200" y="295" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" letterSpacing="3" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          2027
        </text>
      </g>
    ),
  },
  {
    id: 'fh-34',
    code: 'FH-34',
    name: 'Orologio Mezzanotte Countdown "2027"',
    subtitle: 'Orologio retrò che segna la mezzanotte esatta circondato da scintille e badge "2027"',
    category: 'festive-holiday-2027',
    motto: 'MEZZANOTTE 2027',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, orologio di mezzanotte countdown Capodanno 2027 con stelle e contorni neri marcati',
    tags: ['orologio', 'mezzanotte', 'countdown', '2027', 'capodanno'],
    palette: ['#00E5FF', '#FFD400', '#FF1476', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Clock disc */}
        <circle cx="200" cy="176" r="104" fill="#00E5FF" stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="176" r="82" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Hour ticks */}
        <path d="M200 104 V116 M200 236 V248 M128 176 H140 M260 176 H272" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {/* Hands just before / at 12 */}
        <line x1="200" y1="176" x2="200" y2="120" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <line x1="200" y1="176" x2="174" y2="132" stroke="#FF1476" strokeWidth="8" strokeLinecap="round" />
        <circle cx="200" cy="176" r="9" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Party stars */}
        <path d="M84 96 L90 110 L104 116 L90 122 L84 136 L78 122 L64 116 L78 110 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M314 96 L320 110 L334 116 L320 122 L314 136 L308 122 L294 116 L308 110 Z" fill="#FF1476" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        {/* Bottom 2027 Countdown Pill */}
        <rect x="86" y="266" width="228" height="54" rx="16" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <text x="200" y="302" textAnchor="middle" fill={INK} fontSize="28" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          00:00 · 2027
        </text>
      </g>
    ),
  },
];

type FestiveSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['circle', 'starburst', 'badge', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES_HOLIDAY: string[][] = [
  ['#E11D48', '#FFD400', '#4ADE80', '#111111'],
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#16A34A', '#E11D48', '#FFFDF5', '#111111'],
  ['#EC4899', '#4ADE80', '#FFD400', '#111111'],
];

const PALETTES_2027: string[][] = [
  ['#FFD400', '#FF1476', '#00E5FF', '#111111'],
  ['#9333EA', '#FFD400', '#00E5FF', '#111111'],
  ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
  ['#4ADE80', '#FFD400', '#FF1476', '#111111'],
];

// 26 additional holiday items (fh-05 .. fh-30) => 4 bespoke + 26 series = 30 Holiday subjects
const HOLIDAY_26_ENTRIES: FestiveSeed[] = [
  ['Sigillo Regalo Natalizio', 'BUON NATALE', 'wax-seal', 'Bollino ceralacca pop per chiudere pacchetti regalo e biglietti'],
  ['Chiudipacco Fatto con Amore', 'REGALO HANDMADE', 'thank-you-card', 'Cartolina festiva per ordini natalizi fatti a mano su Etsy e Vinted'],
  ['Pallina Stellata Pop-Y2K', 'NOTTE MAGICA', 'bauble-ornament', 'Addobbo natalizio stile Y2K per decorare storie social e pack'],
  ['Pacco Sotto l’Albero', 'NON APRIRE PRIMA!', 'gift-box-bow', 'Adesivo ironico chiudipacco per doni incartati sotto l’albero'],
  ['Tazza Cioccolata & Neve', 'MODO NATALE', 'cocoa-marshmallows', 'Grafica invernale per tazze print-on-demand e sticker planner'],
  ['Busta Spedizione Festiva', 'PACCO FESTIVO', 'envelope-seal', 'Adesivo sigilla-busta natalizio per piccoli brand e boutique'],
  ['Avviso Pacco Regalo Fragile', 'ATTENZIONE REGALO', 'fragile-label', 'Etichetta festiva ad alta visibilità per spedizioni natalizie'],
  ['Box Regalo Natale VIP', 'EDIZIONE FESTE', 'pack-order-box', 'Grafica per scatole natalizie e cofanetti regalo pronti vendita'],
  ['Borsa Shopping Feste Pop', 'SHOPPING FESTE', 'tote-boss', 'Illustrazione vivace per shopper natalizie di negozi e mercatini'],
  ['Candela Profumo Cannella', 'AROMA D’INVERNO', 'scented-candle', 'Etichetta pop-retrò per candele natalizie spezie e pino'],
  ['Pallina Dorata Albero Pop', 'BRILLA SEMPRE', 'bauble-ornament', 'Sticker decorativo brillante per agenda dicembre e cover'],
  ['Regalo a Sorpresa Fiocco', 'SORPRESA NATALE', 'gift-box-bow', 'Adesivo colorato per pacchi mistero e calendari dell’Avvento'],
  ['Cioccolata Calda & Biscotti', 'DOLCI FESTE', 'cocoa-marshmallows', 'Grafica dolce per pasticcerie, caffetterie e regali golosi'],
  ['Tag Prezzo Mercatino Natale', 'IDEALE REGALO', 'barcode-tag', 'Cartellino pop per stand di Natale, fiere artigiane e negozi'],
  ['Scontrino Lista Regali', 'LISTA BUONI', 'receipt-paid', 'Badge comico pop stile scontrino con i regali spuntati'],
  ['Cuore Fiamme Spirit Natale', 'CALORE FESTIVO', 'tattoo-flame-heart', 'Patch tattoo-pop festiva per magliette natalizie alternative'],
  ['Ciambella Glassata Natalizia', 'ZUCCHERO & NEVE', 'donut-pop', 'Dolce natalizio pop con zuccherini rossi, verdi e bianchi'],
  ['Cupcake Alberello Pop', 'DOLCE NATALE', 'cupcake-pop', 'Adesivo per scatole dolci natalizie e biglietti auguri'],
  ['Scatola Panettone & Dolci', 'DOLCI DELLE FESTE', 'pastry-box', 'Grafica per packaging di pasticcerie durante le festività'],
  ['Sigillo Ceralacca Stella', 'AUGURI SPECIALI', 'wax-seal', 'Sigillo festivo per buste auguri e regali aziendali creativi'],
  ['Chiudipacco Grazie Natale', 'GRAZIE DI CUORE', 'thank-you-card', 'Biglietto ringraziamento festivo da inserire in ogni spedizione'],
  ['Pacco Regalo Extra Lusso', 'APRI CON GIOIA', 'gift-box-bow', 'Badge chiudipacco elegante pop con fiocco gigante a contrasto'],
  ['Pallina Retrò Anni ’70', 'FESTIVE GROOVE', 'bauble-ornament', 'Addobbo vintage anni ’70 per grafiche print-on-demand'],
  ['Tazza Zenzero & Panna', 'INVERNO COZY', 'cocoa-marshmallows', 'Sticker accogliente per amanti delle bevande calde invernali'],
  ['Busta Auguri Sigillata', 'CON AFFETTO', 'envelope-seal', 'Sigillo busta pop-retrò per cartoline natalizie illustrate'],
  ['Badge Stagione Festiva Pop', 'BUONE FESTE POP', 'gift-box-bow', 'Emblema conclusivo delle grafiche natalizie pronto stampa e Canva'],
];

// 16 additional New Year 2027 items (fh-35 .. fh-50) => 4 bespoke + 16 series = EXACTLY 20 New Year 2027 subjects
const NY2027_16_ENTRIES: FestiveSeed[] = [
  ['Brindisi Dorato 2027', 'BUON 2027!', 'champagne-pop', 'Badge scintillante per brindisi di Capodanno 2027 su storie e inviti'],
  ['Fuochi Pop Art 2027', 'HAPPY NEW YEAR 2027', 'firework-2027', 'Esplosione fuochi d’artificio pop con scritta Happy New Year 2027'],
  ['Orologio Festa 2027', 'CIAO 2026 · 2027', 'countdown-clock', 'Orologio countdown festivo per salutare il nuovo anno 2027'],
  ['Stelle Filanti Y2K 2027', '2027 DA STAR', 'firework-2027', 'Adesivo Y2K con stelle filanti, coriandoli e scritta 2027'],
  ['Calici Bollicine 2027', 'BRINDIAMO AL 2027', 'champagne-pop', 'Grafica elegante pop per menu cenone e inviti party 2027'],
  ['Countdown Mezzanotte 2027', '3 2 1 · 2027!', 'countdown-clock', 'Badge energetico countdown per reel e post di Capodanno 2027'],
  ['Sigillo Ceralacca 2027', 'NUOVO INIZIO 2027', 'wax-seal', 'Bollino festivo per agende 2027, pacchi e biglietti augurali'],
  ['Biglietto Auguri 2027', 'FELICE 2027!', 'thank-you-card', 'Cartolina pop-retro di ringraziamento e auguri per il 2027'],
  ['Fuochi d’Artificio Neon 2027', 'MAGIA 2027', 'firework-2027', 'Sticker neon pop pronto stampa su tazze, t-shirt e borracce 2027'],
  ['Brindisi Club 2027', 'NOTTE DEL 2027', 'champagne-pop', 'Illustrazione festa per locali, bar, flyer e serate Capodanno 2027'],
  ['Orologio Obiettivi 2027', 'ANNO D’ORO 2027', 'countdown-clock', 'Adesivo planner e bullet journal per inaugurare il 2027'],
  ['Scontrino Desideri 2027', 'OBIETTIVI 2027', 'receipt-paid', 'Grafica ironica stile scontrino con i buoni propositi per il 2027'],
  ['Busta Festa Capodanno 2027', 'AUGURI 2027', 'envelope-seal', 'Sigillo busta pop con fuochi e cuori dedicato al Nuovo Anno 2027'],
  ['Corona Party 2027', 'REGINA DEL 2027', 'queen-crown', 'Badge pop-retrò festivo con corona dorata e scritta 2027'],
  ['Fuochi & Coriandoli 2027', 'SOLO GIOIE 2027', 'firework-2027', 'Sticker esplosivo di buon auspicio per pacchetti e social 2027'],
  ['Manifesto Finale Buon 2027', 'HAPPY NEW YEAR 2027', 'champagne-pop', 'Sigillo manifesto festivo finale per celebrare l’arrivo del 2027'],
];

function buildSeries(
  entries: FestiveSeed[],
  startIndex: number,
  palettes: string[][],
  isNewYear2027: boolean,
): StickerItem[] {
  return entries.map(([name, motto, motif, descIt], idx) => {
    const num = String(idx + startIndex).padStart(2, '0');
    const code = `FH-${num}`;
    const id = `fh-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = palettes[idx % palettes.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = isNewYear2027
      ? `Clip art pop-retro Y2K Nuovo Anno 2027 1:1 3000x3000 px PNG trasparente compatibile Canva e social, categoria Festive Holiday Gift & New Year 2027, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`
      : `Clip art pop-retro Y2K festiva e natalizia 1:1 3000x3000 px PNG trasparente compatibile Canva e packaging, categoria Festive Holiday Gift & New Year 2027, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'festive-holiday-2027',
      motto,
      prompt,
      tags: [
        'festive',
        'holiday gift',
        isNewYear2027 ? 'new year 2027' : 'natale',
        isNewYear2027 ? '2027' : 'chiudipacco',
        'canva',
        'print on demand',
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

const SERIES_HOLIDAY_26 = buildSeries(HOLIDAY_26_ENTRIES, 5, PALETTES_HOLIDAY, false);
const SERIES_NY_16 = buildSeries(NY2027_16_ENTRIES, 35, PALETTES_2027, true);

// 30 Holiday subjects (fh-01..fh-30) + 20 New Year 2027 subjects (fh-31..fh-50) = 50 subjects total
export const FESTIVE_HOLIDAY_2027_STICKERS: StickerItem[] = [
  ...BESPOKE_HOLIDAY_4,
  ...SERIES_HOLIDAY_26,
  ...BESPOKE_NY_4,
  ...SERIES_NY_16,
];
