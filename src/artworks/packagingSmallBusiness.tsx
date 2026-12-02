import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from './motifEngine';
import type { StickerItem } from '../types/sticker';

const INK = '#111111';

const KEY_BESPOKE_4: StickerItem[] = [
  {
    id: 'psb-01',
    code: 'PSB-01',
    name: 'Badge Pop-Retrò "Thank You Babe"',
    subtitle: 'Biglietto badge pop-retrò di ringraziamento per pacchi Etsy, Vinted e TikTok Shop',
    category: 'packaging-small-business-badges',
    motto: 'THANK YOU BABE',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, badge biglietto di ringraziamento rosa shocking e crema con cuoricini, stelline e scritta THANK YOU BABE, contorni neri marcati stile sticker small business',
    tags: ['thank you babe', 'badge', 'ringraziamento', 'small business', 'etsy', 'vinted', 'tiktok'],
    palette: ['#FF1476', '#FFD400', '#FFFDF5', '#00E5FF'],
    featured: true,
    render: (uid) => (
      <g transform="rotate(-4 200 200)">
        <defs>
          <linearGradient id={`psb-ty-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF4791" />
            <stop offset="100%" stopColor="#FF1476" />
          </linearGradient>
        </defs>
        {/* Perforated ticket-card frame */}
        <path
          d="M54 102 L346 102 L346 176 A22 22 0 0 0 346 224 L346 298 L54 298 L54 224 A22 22 0 0 0 54 176 Z"
          fill="#FFFDF5"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Inner hot-pink border */}
        <rect x="70" y="118" width="260" height="164" rx="16" fill={`url(#psb-ty-${uid})`} stroke={INK} strokeWidth="7" />
        {/* Top cream label strip */}
        <rect x="116" y="84" width="168" height="36" rx="18" fill="#FFD400" stroke={INK} strokeWidth="6" />
        <text x="200" y="108" textAnchor="middle" fill={INK} fontSize="15" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SMALL BIZ LOVE
        </text>
        {/* Main lettering */}
        <text x="200" y="182" textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth="2" fontSize="34" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          THANK YOU
        </text>
        <text x="200" y="242" textAnchor="middle" fill="#FFD400" stroke={INK} strokeWidth="2.5" fontSize="48" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          BABE!
        </text>
        {/* Y2K heart & sparkles */}
        <path
          d="M96 244 C88 232, 74 234, 74 246 C74 258, 96 270, 96 270 C96 270, 118 258, 118 246 C118 234, 104 232, 96 244 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M312 146 L318 160 L332 166 L318 172 L312 186 L306 172 L292 166 L306 160 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'psb-02',
    code: 'PSB-02',
    name: 'Etichetta Pop-Retrò "Fragile"',
    subtitle: 'Adesivo segnaletico Fragile con bordi a strisce, calice e contorni neri marcati',
    category: 'packaging-small-business-badges',
    motto: 'FRAGILE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, etichetta adesiva FRAGILE con strisce gialle e nere, calice pop incrinato e scritta bold FRAGILE, contorni neri netti per pacchi e spedizioni',
    tags: ['fragile', 'etichetta', 'pacco', 'spedizione', 'vinted', 'etsy', 'avviso'],
    palette: ['#FFD400', '#E11D48', '#FFFFFF', '#111111'],
    featured: true,
    render: () => (
      <g transform="rotate(3 200 200)">
        {/* Outer warning frame */}
        <rect x="64" y="76" width="272" height="248" rx="22" fill="#FFD400" stroke={INK} strokeWidth="9" />
        {/* Top hazard stripe bar */}
        <rect x="78" y="90" width="244" height="34" rx="8" fill="#E11D48" stroke={INK} strokeWidth="6" />
        <text x="200" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" letterSpacing="2" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HANDLE WITH CARE
        </text>
        {/* Center cream badge */}
        <rect x="78" y="134" width="244" height="122" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        {/* Cracked pop wine glass icon */}
        <path d="M174 148 L226 148 L216 190 C212 204, 188 204, 184 190 Z" fill="#FF77B7" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M200 150 L193 168 L207 173 L196 194" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="200" y1="202" x2="200" y2="232" stroke={INK} strokeWidth="6" />
        <line x1="174" y1="234" x2="226" y2="234" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {/* Side arrows */}
        <polygon points="102,194 126,174 126,186 144,186 144,202 126,202 126,214" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="298,194 274,174 274,186 256,186 256,202 274,202 274,214" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        {/* Bold FRAGILE strip */}
        <rect x="78" y="264" width="244" height="46" rx="10" fill={INK} />
        <text x="200" y="299" textAnchor="middle" fill="#FFD400" fontSize="36" fontWeight="900" letterSpacing="4" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          FRAGILE
        </text>
      </g>
    ),
  },
  {
    id: 'psb-03',
    code: 'PSB-03',
    name: 'Adesivo Sigillo Buste e Pacchi Y2K',
    subtitle: 'Sticker sigillo pop-retrò per chiudere buste, sacchetti e pacchetti instagrammabili',
    category: 'packaging-small-business-badges',
    motto: 'SEALED WITH LOVE',
    prompt:
      'Clip art Y2K pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, adesivo sigillo per buste e pacchi con chiusura a cuore fucsia, bordo scacchi e scritta SEALED WITH LOVE, contorni neri marcati',
    tags: ['sigillo', 'buste', 'pacchi', 'seal sticker', 'y2k', 'packaging', 'ko-fi'],
    palette: ['#FF1476', '#00E5FF', '#FFD400', '#FFFFFF'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`psb-chk-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#FFFFFF" />
            <rect x="0" y="0" width="12" height="12" fill={INK} />
            <rect x="12" y="12" width="12" height="12" fill={INK} />
          </pattern>
        </defs>
        {/* Outer scalloped seal circle */}
        <circle cx="200" cy="200" r="134" fill={`url(#psb-chk-${uid})`} stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="200" r="112" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        {/* Envelope graphic inside */}
        <rect x="116" y="126" width="168" height="106" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <path d="M118 130 L200 188 L282 130" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Glossy pink seal heart */}
        <path
          d="M200 220 C172 198, 162 180, 162 166 C162 150, 176 142, 188 148 C194 151, 198 157, 200 163 C202 157, 206 151, 212 148 C224 142, 238 150, 238 166 C238 180, 228 198, 200 220 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="6"
        />
        <circle cx="182" cy="162" r="5" fill="#FFFFFF" />
        {/* Bottom curved banner */}
        <rect x="92" y="242" width="216" height="44" rx="22" fill={INK} stroke="#FFD400" strokeWidth="5" />
        <text x="200" y="271" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SEALED WITH LOVE
        </text>
      </g>
    ),
  },
  {
    id: 'psb-04',
    code: 'PSB-04',
    name: 'Badge "Pack an Order With Me" Pop-Retrò',
    subtitle: 'Grafica iconica Small Business TikTok con pacco aperto, carta velina e scritta virale',
    category: 'packaging-small-business-badges',
    motto: 'PACK AN ORDER',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, badge Small Business TikTok con scatola pacco fucsia piena di carta velina e cuori e scritta PACK AN ORDER WITH ME, contorni neri marcati',
    tags: ['pack an order with me', 'tiktok shop', 'small business', 'pacco', 'badge', 'reels'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#FFFFFF'],
    featured: true,
    render: () => (
      <g>
        {/* Starburst pop badge behind */}
        <polygon
          points="200,48 234,114 304,88 282,158 348,196 282,234 304,304 234,278 200,344 166,278 96,304 118,234 52,196 118,158 96,88 166,114"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Tissue paper bursts */}
        <path
          d="M126 154 C132 104, 174 102, 188 136 C202 94, 238 98, 244 138 C260 112, 284 122, 276 156 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Shipping box */}
        <rect x="122" y="150" width="156" height="96" rx="12" fill="#FF1476" stroke={INK} strokeWidth="8" />
        {/* Box flap */}
        <polygon points="106,150 294,150 278,128 122,128" fill="#00E5FF" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        {/* Video Play icon sticker on box */}
        <rect x="170" y="168" width="60" height="44" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <polygon points="193,179 193,201 214,190" fill="#FF1476" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Bottom double-line ribbon */}
        <rect x="66" y="232" width="268" height="62" rx="14" fill={INK} stroke="#00E5FF" strokeWidth="6" />
        <text x="200" y="259" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PACK AN ORDER
        </text>
        <text x="200" y="283" textAnchor="middle" fill="#FFD400" fontSize="20" fontWeight="900" letterSpacing="1.5" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          WITH ME!
        </text>
      </g>
    ),
  },
];

type PackagingSeed = [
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
  ['#00E5FF', '#FF1476', '#FEF08A', '#111111'],
  ['#E11D48', '#FFD400', '#FFFFFF', '#111111'],
  ['#EC4899', '#4ADE80', '#FFD400', '#111111'],
];

const EXTRA_46_ENTRIES: PackagingSeed[] = [
  ['Biglietto Grazie Small Business', 'GRAZIE DI CUORE', 'thank-you-card', 'Biglietto di ringraziamento pop-retrò per ordini Etsy, Vinted e TikTok Shop'],
  ['Etichetta Apri Con Gioia', 'APRI CON GIOIA', 'pack-order-box', 'Adesivo pop per scatole e pacchi dedicati agli unboxing instagrammabili'],
  ['Sigillo Busta Cuore Y2K', 'CON AMORE', 'envelope-seal', 'Sticker chiudibusta con cuore lucido per spedizioni curate a mano'],
  ['Avviso Pacco Fragile Pop', 'MANEGGIA BENE', 'fragile-label', 'Etichetta ad alta visibilità con contorni neri netti per oggetti delicati'],
  ['Badge Vinted Top Seller', 'SPEDITO OGGI', 'parcel-box', 'Adesivo pop per pacchi Vinted con spedizione veloce in giornata'],
  ['Tag Spedizione Etsy Pop', 'FATTO A MANO', 'barcode-tag', 'Etichetta stile pop-retro per creazioni artigianali e ordini Etsy'],
  ['Scontrino Ordine Saldato', 'GRAZIE MILLE', 'receipt-paid', 'Grafica scontrino pop-art per inserire un grazie simpatico nel pacco'],
  ['Ceralacca Cuore Small Biz', 'SIGILLO POP', 'wax-seal', 'Sigillo finta ceralacca Y2K per chiudere buste di carta e shopper'],
  ['Shopper Club Small Business', 'SUPPORTA INDIE', 'tote-boss', 'Badge pop per promuovere i piccoli brand indipendenti sui social'],
  ['Sticker Happy Mail Club', 'HAPPY MAIL', 'envelope-seal', 'Adesivo colorato Y2K per rendere ogni busta postale speciale'],
  ['Cartolina Grazie Mille Babe', 'SEI SPECIALE', 'thank-you-card', 'Biglietto inserto per fidelizzare le clienti con messaggio dolce'],
  ['Etichetta Non Piegare', 'NON PIEGARE', 'fragile-label', 'Avviso postale pop-retrò per buste rigide, stampe e sticker pack'],
  ['Pacco Pronto per TikTok', 'ORDINE IN PARTENZA', 'pack-order-box', 'Grafica ideale per video Pack an Order With Me e storie Instagram'],
  ['Sigillo Ko-fi Supporter', 'GRAZIE SUPPORTER', 'wax-seal', 'Adesivo ringraziamento dedicato ai sostenitori e clienti Ko-fi'],
  ['Etichetta Codice a Barre VIP', 'PACCO VIP', 'barcode-tag', 'Tag spedizione Y2K con codice a barre decorativo e stile pop'],
  ['Ricevuta Zero Rimpianti', 'SCELTA TOP', 'receipt-paid', 'Inserto pacco ironico stile ricevuta vintage da boutique online'],
  ['Busta Postale Rosa Shock', 'POSTA FELICE', 'envelope-seal', 'Adesivo chiudipacco con busta pop rosa e dettagli a scacchi'],
  ['Badge Apri Qui Subito', 'APRI QUI', 'parcel-box', 'Etichetta freccia e sigillo per facilitare l’apertura delle scatole'],
  ['Cartellino Omaggio Sorpresa', 'OMAGGIO PER TE', 'thank-you-card', 'Badge piccolo regalo incluso nell’ordine per sorprendere chi acquista'],
  ['Avviso Tenere Asciutto', 'TIENI ASCIUTTO', 'fragile-label', 'Etichetta protettiva stile pop per spedizioni sicure con pioggia'],
  ['Spedito Con Furore Pop', 'SPEDITO CON AMORE', 'pack-order-box', 'Adesivo energico per packaging curato di piccoli negozi online'],
  ['Sigillo Chiusura Bustina', 'CHIUSO BENE', 'wax-seal', 'Bollino adesivo rotondo per sigillare bustine di gioielli e sticker'],
  ['Shopper Boutique Indipendente', 'SHOP SMALL', 'tote-boss', 'Badge manifesto della community Small Business in stile anni 2000'],
  ['Etichetta Tagga La Foto', 'TAGGACI ORA', 'barcode-tag', 'Invito pop a condividere l’unboxing su TikTok e Instagram Stories'],
  ['Scontrino Amore Puro', '100% PASSIONE', 'receipt-paid', 'Bigliettino pop che racconta la passione dietro ogni pacco preparato'],
  ['Busta Spedizione Express', 'ARRIVO LAMPO', 'envelope-seal', 'Adesivo dinamico per spedizioni prioritarie e consegne rapide'],
  ['Avviso Lato Alto Qui', 'ALTO QUI', 'fragile-label', 'Etichetta direzionale pop-retrò per scatole delicate e fragili'],
  ['Badge Piccola Impresa', 'PICCOLO BRAND', 'thank-you-card', 'Sticker orgoglio Small Business da applicare su scatole e quaderni'],
  ['Pacco Imballato a Mano', 'IMBALLATO A MANO', 'parcel-box', 'Sigillo artigianale per sottolineare la cura manuale di ogni ordine'],
  ['Etichetta Sconto Prossimo Ordine', 'TORNA PRESTO', 'barcode-tag', 'Grafica inserto per coupon e codici promozionali nei pacchetti'],
  ['Sigillo Stella Y2K Pacco', 'STELLA VIP', 'wax-seal', 'Adesivo chiudibusta stellato stile Y2K per buste imbottite'],
  ['Shopper E-Commerce Regalo', 'REGALO PRONTO', 'tote-boss', 'Badge elegante ma pop per ordini confezionati come idea regalo'],
  ['Cartolina Grazie Ordine', 'ORDINE FELICE', 'thank-you-card', 'Biglietto di benvenuto e ringraziamento per nuovi clienti boutique'],
  ['Etichetta Vetro e Ceramica', 'ATTENZIONE VETRO', 'fragile-label', 'Adesivo pop ad alto contrasto per tazze, candele e ceramiche'],
  ['Pacco Viral Unboxing', 'UNBOXING TIME', 'pack-order-box', 'Grafica pensata per i video unboxing su TikTok Shop e Reels'],
  ['Busta Postale Cuore Neon', 'POSTA CON AMORE', 'envelope-seal', 'Sticker chiudibusta neon per lettere, cartoline e ordini piatti'],
  ['Ricevuta Cliente Preferita', 'CLIENTE TOP', 'receipt-paid', 'Badge gratitudine stile scontrino retrò per clienti abituali'],
  ['Tag Edizione Limitata Shop', 'EDIZIONE LIMITATA', 'barcode-tag', 'Etichetta pop per drop limitati e collezioni speciali Small Business'],
  ['Scatola Consegna Fucsia', 'ECCO IL PACCO', 'parcel-box', 'Adesivo allegro per rendere subito riconoscibili le tue consegne'],
  ['Sigillo Oro Rosa Chiusura', 'APRI CON CALMA', 'wax-seal', 'Bollino chiudipacco pop per proteggere carta velina e nastri'],
  ['Shopper Merch & Adesivi', 'GRAZIE DEL SUPPORTO', 'tote-boss', 'Sticker ideale per artisti, illustratori e venditori su Ko-fi'],
  ['Biglietto Recensione 5 Stelle', '5 STELLE GRAZIE', 'thank-you-card', 'Badge inserto simpatico per ricordare di lasciare una recensione'],
  ['Avviso Non Schiacciare', 'NON SCHIACCIARE', 'fragile-label', 'Etichetta pop con contorni marcati per proteggere i pacchi delicati'],
  ['Pacco Fatto Con Gioia', 'CONFEZIONATO TOP', 'pack-order-box', 'Adesivo di qualità per pacchi curati nei minimi dettagli'],
  ['Busta Sorpresa Boutique', 'SORPRESA DENTRO', 'envelope-seal', 'Sigillo chiudibusta perfetto per mystery bag e pack creativi'],
  ['Scontrino Finale Grazie', 'ALLA PROSSIMA!', 'receipt-paid', 'Badge pop-retrò di chiusura ideale per ogni pacchetto e-commerce'],
];

const SERIES_46: StickerItem[] = EXTRA_46_ENTRIES.map(
  ([name, motto, motif, descIt], idx) => {
    const num = String(idx + 5).padStart(2, '0');
    const code = `PSB-${num}`;
    const id = `psb-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, categoria Packaging & Small Business Badges, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'packaging-small-business-badges',
      motto,
      prompt,
      tags: [
        'packaging',
        'small business',
        'tiktok',
        'vinted',
        'etsy',
        'ko-fi',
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

export const PACKAGING_SMALL_BUSINESS_STICKERS: StickerItem[] = [
  ...KEY_BESPOKE_4,
  ...SERIES_46,
];
