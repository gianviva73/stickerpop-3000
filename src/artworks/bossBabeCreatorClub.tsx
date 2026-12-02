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
    id: 'bbc-01',
    code: 'BBC-01',
    name: 'Laptop con Adesivi Ribelli e Scintille Pop-Y2K',
    subtitle: 'Laptop aperto tappezzato di adesivi tattoo flash, fiamme e scintille Y2K con contorni neri marcati',
    category: 'boss-babe-femme-creator',
    motto: 'CEO DIGITALE',
    prompt:
      'Clip art Tattoo Flash e Retro Pop Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, laptop aperto coperto di adesivi ribelli, fulmini, cuori e scintille Y2K, contorni neri marcati, per creator e imprenditrici digitali',
    tags: ['laptop', 'adesivi', 'y2k', 'creator', 'boss babe', 'tattoo flash', 'scintille'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bbc-scr-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        {/* Laptop lid */}
        <rect x="86" y="88" width="228" height="148" rx="18" fill={INK} stroke={INK} strokeWidth="8" />
        <rect x="102" y="104" width="196" height="116" rx="10" fill={`url(#bbc-scr-${uid})`} stroke="#FFFFFF" strokeWidth="4" />
        {/* Rebel sticker patches on screen */}
        <path
          d="M148 158 C142 142, 120 144, 120 160 C120 176, 148 194, 148 194 C148 194, 176 176, 176 160 C176 144, 154 142, 148 158 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="5.5"
        />
        <polygon
          points="206,120 186,158 202,158 192,190 226,148 208,148"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <rect x="234" y="138" width="52" height="24" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="4.5" transform="rotate(-10 260 150)" />
        <text x="260" y="155" textAnchor="middle" fill={INK} fontSize="13" fontWeight="900" transform="rotate(-10 260 150)" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BOSS
        </text>
        {/* Sticker patch corner tab */}
        <circle cx="256" cy="190" r="18" fill="#4ADE80" stroke={INK} strokeWidth="4.5" />
        <text x="256" y="195" textAnchor="middle" fill={INK} fontSize="14" fontWeight="900" fontFamily="'JetBrains Mono', monospace">
          VIP
        </text>
        {/* Keyboard base */}
        <polygon points="84,240 316,240 344,292 56,292" fill="#FF1476" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <polygon points="104,252 296,252 314,274 86,274" fill="#FFFDF5" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <rect x="164" y="278" width="72" height="10" rx="5" fill="#FFD400" stroke={INK} strokeWidth="3.5" />
        {/* Pop Y2K Sparkles */}
        <path
          d="M74 106 L80 122 L96 128 L80 134 L74 150 L68 134 L52 128 L68 122 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M328 112 L333 124 L345 129 L333 134 L328 146 L323 134 L311 129 L323 124 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'bbc-02',
    code: 'BBC-02',
    name: 'Cuore Tatuato con Fiamme e Nastro "Boss Babe"',
    subtitle: 'Cuore sacred tattoo flash avvolto da fiamme gialle e cartiglio nero e crema "Boss Babe"',
    category: 'boss-babe-femme-creator',
    motto: 'BOSS BABE',
    prompt:
      'Clip art Tattoo Flash Pop-Retro 1:1 3000x3000 px PNG trasparente compatibile Canva e social, cuore tatuato old school con fiamme pop e nastro Boss Babe, contorni neri marcati',
    tags: ['cuore tatuato', 'fiamme', 'boss babe', 'tattoo flash', 'nastro', 'creator'],
    palette: ['#FF1476', '#FFD400', '#FFFDF5', '#00E5FF'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bbc-hrt-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5CA8" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        {/* Tattoo flash flames rising from top */}
        <path
          d="M126 176 C98 132, 134 94, 146 126 C162 76, 200 58, 200 106 C200 58, 238 76, 254 126 C266 94, 302 132, 274 176 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Sacred Heart */}
        <path
          d="M200 318 C118 260, 96 210, 96 172 C96 132, 128 108, 162 122 C180 130, 192 144, 200 158 C208 144, 220 130, 238 122 C272 108, 304 132, 304 172 C304 210, 282 260, 200 318 Z"
          fill={`url(#bbc-hrt-${uid})`}
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Inner shine highlight */}
        <path
          d="M132 152 C140 138, 156 136, 168 144"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Scroll ribbon swallowtails */}
        <polygon points="62,196 106,196 106,246 62,246 80,221" fill="#00E5FF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <polygon points="338,196 294,196 294,246 338,246 320,221" fill="#00E5FF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Main ribbon banner */}
        <rect x="88" y="186" width="224" height="58" rx="14" fill="#FFFDF5" stroke={INK} strokeWidth="8" />
        <text
          x="200"
          y="225"
          textAnchor="middle"
          fill={INK}
          fontSize="30"
          fontWeight="900"
          letterSpacing="1.5"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          BOSS BABE
        </text>
        {/* Small tattoo star */}
        <polygon points="200,262 206,274 218,274 208,282 212,294 200,286 188,294 192,282 182,274 194,274" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'bbc-03',
    code: 'BBC-03',
    name: 'Borraccia & Tazza con Fulmini "Creator Club"',
    subtitle: 'Borraccia termica pop-retrò con fulmini gialli, tappo a scacchi e fascia "Creator Club"',
    category: 'boss-babe-femme-creator',
    motto: 'CREATOR CLUB',
    prompt:
      'Clip art Retro Pop Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e stampa, borraccia e tazza per content creator con fulmini elettrici e scritta Creator Club, contorni neri marcati',
    tags: ['borraccia', 'tazza', 'fulmini', 'creator club', 'retro pop', 'y2k'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bbc-btl-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        {/* Handle loop & bottle cap */}
        <path d="M174 84 C174 58, 226 58, 226 84" fill="none" stroke={INK} strokeWidth="10" />
        <rect x="166" y="82" width="68" height="30" rx="8" fill={INK} stroke={INK} strokeWidth="6" />
        <rect x="176" y="88" width="48" height="14" rx="4" fill="#FFD400" />
        {/* Insulated tumbler / bottle body */}
        <rect x="128" y="112" width="144" height="218" rx="32" fill={`url(#bbc-btl-${uid})`} stroke={INK} strokeWidth="9" />
        {/* Pink band label */}
        <rect x="128" y="170" width="144" height="100" fill="#FF1476" stroke={INK} strokeWidth="8" />
        <text x="200" y="210" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CREATOR
        </text>
        <text x="200" y="242" textAnchor="middle" fill="#FFD400" fontSize="26" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CLUB
        </text>
        {/* Twin electric lightning bolts */}
        <polygon points="104,132 76,178 96,178 82,220 120,168 98,168" fill="#FFD400" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <polygon points="296,132 276,168 296,168 282,216 322,162 300,162" fill="#FFD400" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        {/* Shine sparkles */}
        <circle cx="158" cy="138" r="7" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
        <circle cx="242" cy="298" r="7" fill="#FFD400" stroke={INK} strokeWidth="3.5" />
      </g>
    ),
  },
  {
    id: 'bbc-04',
    code: 'BBC-04',
    name: 'Agendina e Penna Stilografica Tattoo Flash con Stelle',
    subtitle: 'Agenda planner a spirale e penna stilografica dorata con stelle tattoo flash e contorni marcati',
    category: 'boss-babe-femme-creator',
    motto: 'PIANI DA BOSS',
    prompt:
      'Clip art Tattoo Flash 1:1 3000x3000 px PNG trasparente compatibile Canva, agendina planner con penna stilografica, stelle tattoo flash e contorni neri marcati per freelance e coach',
    tags: ['agendina', 'planner', 'penna stilografica', 'stelle', 'tattoo flash', 'freelance'],
    palette: ['#9333EA', '#FFD400', '#FF1476', '#FFFDF5'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bbc-pln-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        {/* Planner hard cover */}
        <rect x="98" y="84" width="176" height="232" rx="18" fill={`url(#bbc-pln-${uid})`} stroke={INK} strokeWidth="9" />
        {/* Spiral binding */}
        <path
          d="M84 114 H112 M84 148 H112 M84 182 H112 M84 216 H112 M84 250 H112 M84 284 H112"
          stroke={INK}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Label plate */}
        <rect x="130" y="122" width="118" height="72" rx="12" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <text x="189" y="154" textAnchor="middle" fill={INK} fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BOSS
        </text>
        <text x="189" y="178" textAnchor="middle" fill="#FF1476" fontSize="17" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PLANNER
        </text>
        {/* Tattoo flash star badge on cover */}
        <polygon
          points="188,214 198,238 224,238 204,254 212,280 188,264 164,280 172,254 152,238 178,238"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Golden Fountain Pen resting across right */}
        <polygon points="248,224 316,104 338,116 270,236" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <polygon points="248,224 236,266 270,236" fill="#FFFFFF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <line x1="252" y1="244" x2="238" y2="264" stroke={INK} strokeWidth="4" />
        <circle cx="326" cy="110" r="10" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        {/* Floating tattoo stars */}
        <path d="M298 258 L304 272 L318 278 L304 284 L298 298 L292 284 L278 278 L292 272 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'bbc-05',
    code: 'BBC-05',
    name: 'Cuffie e Microfono Pop-Retrò Y2K Content Creator',
    subtitle: 'Cuffie studio e microfono podcast rosa e ciano stile pop-retrò Y2K per creator e coach',
    category: 'boss-babe-femme-creator',
    motto: 'ON AIR BOSS',
    prompt:
      'Clip art Retro Pop Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, YouTube miniature ed ebook, cuffie e microfono content creator con onde sonore e stelle, contorni neri marcati',
    tags: ['cuffie', 'microfono', 'podcast', 'content creator', 'youtube', 'y2k'],
    palette: ['#FF1476', '#00E5FF', '#FFD400', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <linearGradient id={`bbc-mic-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF77B7" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        {/* Outer Y2K headphones arc */}
        <path d="M98 206 C98 92, 302 92, 302 206" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
        <path d="M98 206 C98 92, 302 92, 302 206" fill="none" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" />
        {/* Left and Right Ear Cups */}
        <rect x="74" y="180" width="44" height="84" rx="18" fill={`url(#bbc-mic-${uid})`} stroke={INK} strokeWidth="8" />
        <rect x="282" y="180" width="44" height="84" rx="18" fill={`url(#bbc-mic-${uid})`} stroke={INK} strokeWidth="8" />
        <rect x="112" y="194" width="12" height="56" rx="6" fill="#FFD400" stroke={INK} strokeWidth="4" />
        <rect x="276" y="194" width="12" height="56" rx="6" fill="#FFD400" stroke={INK} strokeWidth="4" />
        {/* Center Studio Condenser Mic */}
        <rect x="166" y="148" width="68" height="106" rx="34" fill="#FFD400" stroke={INK} strokeWidth="8" />
        <path d="M166 196 H234 M172 174 H228 M172 218 H228" stroke={INK} strokeWidth="5" />
        {/* Mic U-mount & stand */}
        <path d="M148 228 C148 272, 252 272, 252 228" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <line x1="200" y1="262" x2="200" y2="306" stroke={INK} strokeWidth="9" />
        <rect x="158" y="302" width="84" height="18" rx="9" fill="#00E5FF" stroke={INK} strokeWidth="6" />
        {/* ON AIR pill badge */}
        <rect x="148" y="72" width="104" height="32" rx="16" fill={INK} stroke="#FFD400" strokeWidth="5" />
        <text x="200" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          ON AIR
        </text>
      </g>
    ),
  },
];

type BossCreatorSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['starburst', 'badge', 'circle', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#9333EA', '#FFD400', '#FF77B7', '#111111'],
  ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
  ['#E11D48', '#FDE047', '#00E5FF', '#111111'],
  ['#EC4899', '#A855F7', '#FFFDF5', '#111111'],
];

const EXTRA_45_ENTRIES: BossCreatorSeed[] = [
  ['Regina del Business Digitale', 'FEMME CEO', 'queen-crown', 'Corona tattoo flash per imprenditrici digitali, cover ebook e laptop'],
  ['Pugnale & Corona Boss Babe', 'AMBIZIONE PURA', 'boss-crown-dagger', 'Simbolo tattoo ribelle per founder indipendenti e brand personali'],
  ['Laptop Cafè & Fatturato', 'LAVORO OVUNQUE', 'rebel-laptop', 'Sticker pop-Y2K per nomadi digitali, freelance e storie Instagram'],
  ['Cuore Sacro Impresa Ribelle', 'ZERO SCUSE', 'tattoo-flame-heart', 'Cuore fiammeggiante stile tattoo flash per donne che guidano il proprio brand'],
  ['Borraccia Idratazione & Obiettivi', 'CARICA TOTALE', 'creator-bottle', 'Grafica pop per decorare borracce termiche, desk setup e planner'],
  ['Agenda Lancio Progetto', 'PIANO D’AZIONE', 'tattoo-planner', 'Adesivo planner con stelle tattoo flash per coach, mentor e creatrici'],
  ['Cuffie Podcast Femminile', 'VOCE LIBERA', 'creator-headphones', 'Illustrazione Y2K per copertine podcast, miniature YouTube e reel'],
  ['Occhiali Cat-Eye Visionaria', 'SOLO VISIONI TOP', 'diva-glasses', 'Sticker iconico pop-retro per profili creator, Canva e bio digitali'],
  ['Tacco a Spillo Startup Pop', 'PASSO DECISO', 'stiletto', 'Grafica grintosa per lanci di corsi, eventi networking e biglietti'],
  ['Borsa VIP Freelance Life', 'MODO CAPO', 'handbag-pop', 'Adesivo stiloso per buste ordini, sticker laptop e post social'],
  ['Rondine Libertà Finanziaria', 'VOLO LIBERO', 'swallow-tattoo', 'Tattoo flash classico rivisitato in chiave pop per imprenditrici autonome'],
  ['Pantera Energia Creativa', 'GRINTA CREATOR', 'panther-head', 'Illustrazione bold black outline per brand che non chiedono permesso'],
  ['Serpente & Cuore Strategia', 'MENTE BRILLANTE', 'snake-heart', 'Simbolo tattoo flash pop per designer, social media manager e copywriter'],
  ['Ancora Focus & Costanza', 'ROTTA FISSA', 'anchor-rose', 'Patch stile traditional per agenda settimanale, ebook e borracce'],
  ['Scontrino Vendita Notturna', 'ORDINE MENTRE DORMO', 'receipt-paid', 'Badge pop-Y2K cult per creator di infoprodotti e negozi digitali'],
  ['Microfono Live & Masterclass', 'MICROFONO ACCESO', 'mic-stage', 'Sticker brillante per annunci live, webinar e miniature YouTube'],
  ['Photocard Cover Ebook Pop', 'NUOVO EBOOK', 'photocard', 'Cornice grafica Y2K perfetta per lanci digitali e template Canva'],
  ['Biglietto Grazie Ordine Boss', 'GRAZIE TESORO', 'thank-you-card', 'Cartolina pop-retro da inserire nei pacchi di piccoli brand al femminile'],
  ['Sigillo Ceralacca Femme Brand', 'FIRMA CREATOR', 'wax-seal', 'Bollino identitario per chiudere buste, ebook PDF e kit benvenuto'],
  ['Tote Bag Ufficio Portatile', 'PORTA TUTTO', 'tote-boss', 'Sticker per shop di shopper personalizzate, agende e laptop'],
  ['Laptop Idee da Milioni', 'IDEE D’ORO', 'rebel-laptop', 'Adesivo Y2K per post motivazionali, scrivania e newsletter creator'],
  ['Cuore & Fiamme Carisma', 'CARISMA ON', 'tattoo-flame-heart', 'Grafica ad alto impatto per personal branding e storie Instagram'],
  ['Borraccia Energia Mattutina', 'CAFFÈ & CARRIERA', 'creator-bottle', 'Badge divertente per routine mattutine di freelance e founder'],
  ['Diario Obiettivi Mensili', 'CHECKLIST FATTA', 'tattoo-planner', 'Sticker planner per tracciare obiettivi, lanci e contenuti social'],
  ['Cuffie Editing & Montaggio', 'MODO MONTAGGIO', 'creator-headphones', 'Grafica essenziale per video editor, creator TikTok e YouTuber'],
  ['Corona & Spada Indipendenza', 'FATTO DA SOLA', 'boss-crown-dagger', 'Emblema tattoo flash fiero per chi costruisce il proprio impero'],
  ['Labbra Pop Dirette Social', 'PARLO CHIARO', 'diva-lips', 'Adesivo espressivo per miniature YouTube e citazioni social'],
  ['Tag Prezzo Valore Unico', 'VALORE REALE', 'barcode-tag', 'Etichetta pop per coach e consulenti sui propri servizi digitali'],
  ['Pacco Brand Indipendente', 'PACCO CON ANIMA', 'pack-order-box', 'Sticker packaging per titolari di brand indipendenti su Etsy e web'],
  ['Tazza Espresso Brainstorming', 'GENIO AL LAVORO', 'espresso-cup', 'Illustrazione pop per chi crea strategie tra un espresso e l’altro'],
  ['Laptop Zero Riunioni Inutili', 'SOLO RISULTATI', 'rebel-laptop', 'Sticker ironico cult per freelance stanche delle call infinite'],
  ['Cuore Tatuato Forza Donna', 'GIRL POWER POP', 'tattoo-flame-heart', 'Patch tattoo flash classico con fiamme vibranti e contorni netti'],
  ['Borraccia Studio & Coaching', 'MENTE LUCIDA', 'creator-bottle', 'Adesivo colorato per sessioni di coaching, studio e formazione'],
  ['Stilografica & Firma Contratto', 'FIRMA QUI', 'tattoo-planner', 'Icona tattoo flash per clienti nuovi, accordi e lanci professionali'],
  ['Cuffie Playlist Produttiva', 'FOCUS TOTALE', 'creator-headphones', 'Grafica Y2K perfetta su cover laptop, tablet e storie lavoro'],
  ['Daga & Corona Creativa', 'REGINA DEL FEED', 'boss-crown-dagger', 'Badge pop provocatorio per social media strategist e creator'],
  ['Specchietto Glam Before Live', 'PRIMA DEL LIVE', 'mirror-compact', 'Sticker Y2K per creator beauty, lifestyle e host di dirette'],
  ['Boombox Ritmo Contenuti', 'REEL VIRALE', 'boombox', 'Grafica retro-pop per annunciare nuovi video, audio e trend'],
  ['Siero Glow Imprenditrice', 'GLOW & GROW', 'serum-dropper', 'Adesivo brillante per coach di mindset, wellness e lifestyle'],
  ['Busta Sigillata con Cuore', 'NUOVO DROP', 'envelope-seal', 'Sigillo busta per newsletter VIP, invii stampa e pacchi creator'],
  ['Laptop Modalità Lancio', 'LANCIO LIVE!', 'rebel-laptop', 'Grafica energetica per countdown su Instagram e pagine vendita'],
  ['Fiamme Tattoo Sul Cuore', 'PASSIONE RIBELLE', 'tattoo-flame-heart', 'Sticker grintoso per notebook, copertine quaderni e laptop'],
  ['Tazza Termica Deadline', 'CHIUDO TUTTO', 'creator-bottle', 'Adesivo comico-pop per superare le scadenze con stile'],
  ['Planner Settimana d’Oro', 'PIANIFICA E VINCI', 'tattoo-planner', 'Illustrazione tattoo flash per template Notion, PDF ed ebook'],
  ['Club Femme Creator Manifesto', 'CREO IL MIO FUTURO', 'boss-crown-dagger', 'Sigillo finale Boss Babe & Femme Creator Club pronto stampa e Canva'],
];

const SERIES_45: StickerItem[] = EXTRA_45_ENTRIES.map(
  ([name, motto, motif, descIt], idx) => {
    const num = String(idx + 6).padStart(2, '0');
    const code = `BBC-${num}`;
    const id = `bbc-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art Tattoo Flash & Retro Pop Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, categoria Boss Babe & Femme Creator Club, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'boss-babe-femme-creator',
      motto,
      prompt,
      tags: [
        'boss babe',
        'femme creator',
        'tattoo flash',
        'retro pop y2k',
        'imprenditoria femminile',
        'freelance',
        'coach',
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

export const BOSS_BABE_CREATOR_CLUB_STICKERS: StickerItem[] = [
  ...KEY_BESPOKE_5,
  ...SERIES_45,
];
