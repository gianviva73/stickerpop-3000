import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

const KEY_BESPOKE_5: StickerItem[] = [
  {
    id: 'chs-01',
    code: 'CHS-01',
    name: 'Forbici da Sarto e Metro a Nastro Pop-Retrò',
    subtitle: 'Forbici sartoriali con impugnatura fucsia e metro centimetro giallo con contorni neri netti',
    category: 'crafting-handmade-sewing',
    motto: 'TAGLIA & CREA',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e Cricut, forbici da sarto con manici rosa shocking e metro a nastro giallo con tacche nere marcate, stile atelier creativo',
    tags: ['forbici', 'sarto', 'metro', 'cucito', 'sewing', 'cricut', 'atelier'],
    palette: ['#FF1476', '#FFD400', '#E4E4E7', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Curving measuring tape ribbon */}
        <path
          d="M58 268 C108 326, 286 336, 338 258 C360 226, 326 190, 294 214 C248 250, 146 254, 92 214 C72 200, 40 246, 58 268 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Measuring tape ticks */}
        <path
          d="M84 246 L94 232 M116 266 L124 250 M152 280 L158 262 M190 288 L192 270 M228 286 L226 268 M266 276 L260 258 M302 256 L292 240"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Chrome tailor blades */}
        <polygon
          points="178,164 328,74 302,124 192,188"
          fill="#E4E4E7"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <polygon
          points="178,184 344,196 308,228 172,206"
          fill="#F4F4F5"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Pivot screw */}
        <circle cx="188" cy="184" r="10" fill="#FFD400" stroke={INK} strokeWidth="5" />
        {/* Hot-pink handle loops */}
        <circle cx="114" cy="128" r="34" fill="none" stroke={INK} strokeWidth="18" />
        <circle cx="114" cy="128" r="34" fill="none" stroke="#FF1476" strokeWidth="9" />
        <circle cx="118" cy="210" r="38" fill="none" stroke={INK} strokeWidth="18" />
        <circle cx="118" cy="210" r="38" fill="none" stroke="#FF1476" strokeWidth="9" />
        {/* Connectors from handles to pivot */}
        <line x1="146" y1="142" x2="180" y2="174" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="146" y1="142" x2="180" y2="174" stroke="#FF1476" strokeWidth="6" strokeLinecap="round" />
        <line x1="152" y1="200" x2="180" y2="190" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="152" y1="200" x2="180" y2="190" stroke="#FF1476" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'chs-02',
    code: 'CHS-02',
    name: 'Rocchetto di Filo con Ago, Cuori e Stelle Y2K',
    subtitle: 'Rocchetto di cotone ciano con ago sartoriale, filo annodato e scintille Y2K',
    category: 'crafting-handmade-sewing',
    motto: 'FILO & MAGIA',
    prompt:
      'Clip art pop-Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e sublimazione, rocchetto di filo turchese con tappi in legno, ago da cucito, filo rosa e cuori e stelline Y2K con contorni neri marcati',
    tags: ['rocchetto', 'filo', 'ago', 'cucito', 'ricamo', 'y2k', 'stelle'],
    palette: ['#00E5FF', '#FF1476', '#FBBF24', '#FFFFFF'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`chs-sp-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>
        </defs>
        {/* Trailing wavy pink thread loop */}
        <path
          d="M140 248 C76 266, 62 324, 134 334 C210 344, 294 318, 308 256 C318 214, 272 192, 266 138"
          fill="none"
          stroke={INK}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M140 248 C76 266, 62 324, 134 334 C210 344, 294 318, 308 256 C318 214, 272 192, 266 138"
          fill="none"
          stroke="#FF1476"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Spool thread body */}
        <rect x="134" y="122" width="124" height="150" rx="12" fill={`url(#chs-sp-${uid})`} stroke={INK} strokeWidth="8" />
        <path
          d="M134 152 L258 152 M134 182 L258 182 M134 212 L258 212 M134 242 L258 242"
          stroke={INK}
          strokeWidth="5"
        />
        {/* Wooden top and bottom flanges */}
        <rect x="116" y="96" width="160" height="30" rx="10" fill="#FBBF24" stroke={INK} strokeWidth="8" />
        <rect x="116" y="266" width="160" height="30" rx="10" fill="#FBBF24" stroke={INK} strokeWidth="8" />
        {/* Chrome sewing needle tilted */}
        <polygon
          points="270,74 286,82 222,228 214,224"
          fill="#E4E4E7"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <ellipse cx="276" cy="84" rx="3" ry="8" transform="rotate(24 276 84)" fill="#FFFFFF" />
        {/* Y2K Hearts & Stars */}
        <path
          d="M84 150 C78 138, 62 140, 62 154 C62 168, 84 180, 84 180 C84 180, 106 168, 106 154 C106 140, 90 138, 84 150 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
        />
        <path
          d="M322 144 L328 158 L342 164 L328 170 L322 184 L316 170 L302 164 L316 158 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M100 66 L105 78 L117 83 L105 88 L100 100 L95 88 L83 83 L95 78 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'chs-03',
    code: 'CHS-03',
    name: 'Sigillo Artigianale "Handmade with Love"',
    subtitle: 'Bollino etichetta Handmade with Love con cucitura tratteggiata e bottone a cuore',
    category: 'crafting-handmade-sewing',
    motto: 'HANDMADE WITH LOVE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e Cricut, sigillo artigianale rotondo con impunture tratteggiate, cuore bottone e scritta HANDMADE WITH LOVE, contorni neri marcati',
    tags: ['handmade with love', 'sigillo', 'etichetta', 'artigianale', 'cucito', 'packaging'],
    palette: ['#FF1476', '#FFD400', '#FFFDF5', '#00E5FF'],
    featured: true,
    render: () => (
      <g>
        {/* Outer badge circle */}
        <circle cx="200" cy="200" r="134" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="200" r="114" fill="#FFFDF5" stroke={INK} strokeWidth="6" strokeDasharray="12 8" />
        {/* Cute 4-hole sewing button heart */}
        <path
          d="M200 176 C168 150, 152 128, 152 108 C152 88, 168 76, 184 82 C192 86, 197 94, 200 102 C203 94, 208 86, 216 82 C232 76, 248 88, 248 108 C248 128, 232 150, 200 176 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="7"
        />
        <circle cx="190" cy="116" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <circle cx="210" cy="116" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <circle cx="190" cy="134" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <circle cx="210" cy="134" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        {/* Center ribbon banner */}
        <rect x="64" y="182" width="272" height="54" rx="14" fill={INK} stroke="#00E5FF" strokeWidth="6" />
        <text x="200" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HANDMADE
        </text>
        {/* Bottom arc badge */}
        <rect x="116" y="248" width="168" height="36" rx="18" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        <text x="200" y="273" textAnchor="middle" fill={INK} fontSize="19" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          WITH LOVE
        </text>
      </g>
    ),
  },
  {
    id: 'chs-04',
    code: 'CHS-04',
    name: 'Candela Colata a Mano con Profumo e Scintille',
    subtitle: 'Candela artigianale in vasetto apothecary con fiammella pop e scia profumata',
    category: 'crafting-handmade-sewing',
    motto: 'HAND POURED',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e Cricut, candela profumata colata a mano in vasetto rosa e crema con fiamma brillante, scia profumo e scintille, contorni neri marcati',
    tags: ['candela', 'colata a mano', 'profumo', 'scintille', 'handmade', 'scented candle'],
    palette: ['#FF1476', '#FFD400', '#FDE68A', '#00E5FF'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`chs-cnd-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF77B7" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        {/* Scent swirl arcs */}
        <path
          d="M148 128 C126 102, 152 80, 134 54 M252 128 C274 102, 248 80, 266 54"
          fill="none"
          stroke="#00E5FF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Glowing flame */}
        <path
          d="M200 58 C222 90, 224 118, 200 126 C176 118, 178 90, 200 58 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M200 84 C210 100, 210 114, 200 118 C190 114, 190 100, 200 84 Z"
          fill="#FF1476"
        />
        <line x1="200" y1="126" x2="200" y2="144" stroke={INK} strokeWidth="6" />
        {/* Jar rim & wax */}
        <rect x="116" y="142" width="168" height="24" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="8" />
        {/* Jar body */}
        <rect x="122" y="162" width="156" height="174" rx="22" fill={`url(#chs-cnd-${uid})`} stroke={INK} strokeWidth="8" />
        {/* Cream label */}
        <rect x="140" y="194" width="120" height="106" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <text x="200" y="232" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HAND
        </text>
        <text x="200" y="258" textAnchor="middle" fill="#FF1476" fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          POURED
        </text>
        <text x="200" y="282" textAnchor="middle" fill={INK} fontSize="13" fontWeight="800" letterSpacing="1" fontFamily="'JetBrains Mono', monospace">
          100% SOY WAX
        </text>
        {/* Pop sparkles */}
        <path
          d="M84 176 L90 190 L104 196 L90 202 L84 216 L78 202 L64 196 L78 190 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M316 206 L321 218 L333 223 L321 228 L316 240 L311 228 L299 223 L311 218 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'chs-05',
    code: 'CHS-05',
    name: 'Tazza e Ceramica Artigianale con Faccina Pop',
    subtitle: 'Tazza fatta al tornio con faccina sorridente abbinata a vasetto in ceramica pop',
    category: 'crafting-handmade-sewing',
    motto: 'CERAMICA POP',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e sublimazione, tazza e vaso in ceramica artigianale con faccina sorridente retrò e macchie pastello, contorni neri marcati',
    tags: ['ceramica', 'tazza', 'tornio', 'pottery', 'handmade', 'smiley', 'sublimazione'],
    palette: ['#00E5FF', '#FF77B7', '#FFD400', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Tall handmade pottery vase behind right */}
        <path
          d="M238 112 L292 112 L286 146 C312 174, 316 248, 294 316 L236 316 C216 248, 220 174, 244 146 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Decorative terracotta speckles on vase */}
        <circle cx="272" cy="186" r="6" fill="#FF1476" />
        <circle cx="288" cy="222" r="5" fill={INK} />
        <circle cx="268" cy="264" r="6" fill="#00E5FF" />
        {/* Ceramic mug handle */}
        <path
          d="M214 198 C258 198, 260 278, 212 278"
          fill="none"
          stroke={INK}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M214 198 C258 198, 260 278, 212 278"
          fill="none"
          stroke="#FF77B7"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Hand-thrown mug body */}
        <rect x="86" y="168" width="136" height="156" rx="28" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        <ellipse cx="154" cy="172" rx="68" ry="14" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        {/* Cheerful pop face */}
        <circle cx="132" cy="236" r="8" fill={INK} />
        <circle cx="176" cy="236" r="8" fill={INK} />
        <circle cx="116" cy="252" r="8" fill="#FF1476" opacity="0.8" />
        <circle cx="192" cy="252" r="8" fill="#FF1476" opacity="0.8" />
        <path d="M134 256 Q154 276 174 256" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {/* Sparkle accent */}
        <path
          d="M112 96 L118 110 L132 116 L118 122 L112 136 L106 122 L92 116 L106 110 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
];

type CraftSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['circle', 'badge', 'starburst', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#9333EA', '#FFD400', '#FF77B7', '#111111'],
  ['#00E5FF', '#FF1476', '#FBBF24', '#111111'],
  ['#E11D48', '#4ADE80', '#FFD400', '#111111'],
  ['#EC4899', '#00E5FF', '#FFFDF5', '#111111'],
];

const EXTRA_45_ENTRIES: CraftSeed[] = [
  ['Club Fai da Te Pop', 'FATTO DA ME', 'cricut-blade', 'Badge pop-retrò per appassionati di Cricut, taglio vinile e DIY'],
  ['Atelier Cucito Creativo', 'CUCI CON STILE', 'tailor-shears', 'Etichetta per sarte e hobbiste su sacchetti, magliette e cartellini'],
  ['Filo & Passione Studio', 'SOLO RICAMO', 'thread-spool', 'Grafica Y2K per studio di ricamo, patch personalizzate e tote bag'],
  ['Candela Artigianale Relax', 'CERA NATURALE', 'scented-candle', 'Adesivo per barattoli candela fatti a mano con contorni neri netti'],
  ['Tazza Fatta al Tornio', 'ARGILLA POP', 'pottery-mug', 'Sticker per ceramisti, tazze artigianali e mercatini creativi'],
  ['Gomitolo & Maglia Club', 'MAGLIA E AMORE', 'knitting-yarn', 'Badge pop per amanti del lavoro a maglia, uncinetto e filati'],
  ['Regalo Fatto a Mano', 'FATTO A MANO', 'thank-you-card', 'Cartellino ringraziamento per mercatini handmade e boutique online'],
  ['Ceralacca Atelier Creativo', 'PEZZO UNICO', 'wax-seal', 'Sigillo artigianale per etichette prodotto e packaging fatto a mano'],
  ['Tag Sublimazione Pro', 'PRONTO STAMPA', 'barcode-tag', 'Etichetta pop per creatori di tazze, t-shirt e grafiche sublimazione'],
  ['Pacco Materiali Craft', 'KIT CREATIVO', 'pack-order-box', 'Adesivo per kit fai-da-te, box hobby e forniture per artigiani'],
  ['Forbici d’Oro Sartoria', 'TAGLIO PRECISO', 'tailor-shears', 'Sticker sartoriale retrò per laboratori di taglio e confezione'],
  ['Rocchetto Arcobaleno Pop', 'MILLE COLORI', 'thread-spool', 'Grafica colorata Y2K per mercerie creative e studi di cucito'],
  ['Candela Profumo Vaniglia', 'ACCENDI ORA', 'scented-candle', 'Etichetta prodotto pop per candele profumate versate in piccoli lotti'],
  ['Ceramiche Colorate Studio', 'FATTO AL TORNIO', 'pottery-mug', 'Adesivo per laboratori di ceramica e corsi pottery sui social'],
  ['Plotter & Vinile Mania', 'TAGLIO CRICUT', 'cricut-blade', 'Grafica divertente per gruppi Facebook, Cricut e magliette craft'],
  ['Uncinetto Terapia Pop', 'UN PUNTO ALLA VOLTA', 'knitting-yarn', 'Sticker ironico per chi rilassa la mente con lana e uncinetto'],
  ['Etichetta Fatto Con Cura', 'FATTO CON CURA', 'wax-seal', 'Bollino qualità per ogni creazione artigianale pronta alla vendita'],
  ['Biglietto Creazione Unica', 'CREATO PER TE', 'thank-you-card', 'Inserto packaging per accompagnare pezzi unici e commissioni'],
  ['Cartellino Lavare a Mano', 'CURA DEL CAPO', 'barcode-tag', 'Etichetta informativa pop per capi cuciti a mano e magliette'],
  ['Box Fai da Te Settimanale', 'CRAFT NIGHT', 'pack-order-box', 'Adesivo per serate creative, kit DIY e pacchi materiale creativo'],
  ['Metro da Sarta Vintage', 'SU MISURA', 'tailor-shears', 'Badge retrò per abiti su misura, riparazioni e atelier'],
  ['Ago e Filo Non Si Ferma', 'CUCE SEMPRE', 'thread-spool', 'Sticker per chi ha sempre un progetto di cucito in corso'],
  ['Candela Colata Piccoli Lotti', 'SMALL BATCH', 'scented-candle', 'Etichetta frontale pop-retro per vasetti candele artigianali'],
  ['Tazza Smaltata Artigianale', 'SMALTO POP', 'pottery-mug', 'Grafica perfetta per sublimazione su tazze e adesivi ceramica'],
  ['Tappetino da Taglio Craft', 'LAMA PRONTA', 'cricut-blade', 'Adesivo tecnico pop per laboratori di paper craft e adesivi'],
  ['Lana Morbida & Ferri', 'CALORE PURO', 'knitting-yarn', 'Sticker autunnale pop per accessori fatti a mano in lana'],
  ['Sigillo Artigiano Verace', '100% HANDMADE', 'wax-seal', 'Bollino autentico per certificare la produzione artigianale'],
  ['Grazie Sostieni Artigiani', 'SUPPORTA IL FATTO A MANO', 'thank-you-card', 'Messaggio manifesto per post social e biglietti dentro i pacchi'],
  ['Etichetta Edizione Studio', 'SERIE LIMITATA', 'barcode-tag', 'Tag pop per capsule limitate di borse, cucito e ceramica'],
  ['Scatola Materiali Creativi', 'TROPPI HOBBY', 'pack-order-box', 'Grafica umoristica da stampare su tazze e t-shirt per maker'],
  ['Forbici Non Toccare!', 'SOLO PER TESSUTI', 'tailor-shears', 'Adesivo ironico cult per sarte e laboratori di cucito'],
  ['Punto Croce & Cuori', 'RICAMO POP', 'thread-spool', 'Sticker Y2K per appassionate di ricamo moderno e tela Aida'],
  ['Candela Magica da Tavolo', 'LUCE CALDA', 'scented-candle', 'Illustrazione pop per linee di candele decorative e regali'],
  ['Vaso Argilla Sorriso Pop', 'TERRA COTTA', 'pottery-mug', 'Adesivo allegro per vasi fatti a mano, piantine e ceramiche'],
  ['Sublimazione a Caldo Pop', 'PRESSA CALDA', 'cricut-blade', 'Badge studio per chi crea tazze, borracce e gadget sublimati'],
  ['Gomitolo Rosa Shock', 'FATTO A MAGLIA', 'knitting-yarn', 'Sticker vivace per shop di filati e schemi uncinetto'],
  ['Bollino Zero Fabbrica', 'FATTO IN CASA', 'wax-seal', 'Sigillo orgoglioso per micro-produzioni domestiche di qualità'],
  ['Biglietto Ordine Creativo', 'CON PASSIONE', 'thank-you-card', 'Cartolina pop-retrò da inserire in ogni creazione spedita'],
  ['Tag Mercatino Creativo', 'FIERA HANDMADE', 'barcode-tag', 'Grafica per cartelli prezzo, espositori e borse ai mercatini'],
  ['Pacco Forniture Craft', 'NUOVI PROGETTI', 'pack-order-box', 'Adesivo divertente per pacchi di tessuti, vinili e perline'],
  ['Sartoria Indipendente Pop', 'STILE UNICO', 'tailor-shears', 'Badge identità per brand indipendenti di moda e cucito'],
  ['Filo Dorato Ricamo', 'DETTAGLIO ORO', 'thread-spool', 'Sticker pop per personalizzazioni ricamate e iniziali'],
  ['Candela Profumo Agrumi', 'AROMA FRESCO', 'scented-candle', 'Etichetta colorata per candele estive ed essenze per la casa'],
  ['Studio Ceramica Creativa', 'MANI IN PASTA', 'pottery-mug', 'Grafica pop per workshop, grembiuli e tazze laboratorio'],
  ['Manifesto Maker Club', 'CREO QUINDI SONO', 'cricut-blade', 'Sticker manifesto per community creative, blog e gruppi social'],
];

const SERIES_45: StickerItem[] = EXTRA_45_ENTRIES.map(
  ([name, motto, motif, descIt], idx) => {
    const num = String(idx + 6).padStart(2, '0');
    const code = `CHS-${num}`;
    const id = `chs-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e Cricut, categoria Crafting Handmade & Sewing Studio, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'crafting-handmade-sewing',
      motto,
      prompt,
      tags: [
        'crafting',
        'handmade',
        'sewing',
        'cricut',
        'sublimazione',
        'cucito',
        'candele',
        'ceramica',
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

export const CRAFTING_HANDMADE_SEWING_STICKERS: StickerItem[] = [
  ...KEY_BESPOKE_5,
  ...SERIES_45,
];
