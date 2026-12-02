import type { StickerItem } from '../types/sticker';

const INK = '#111111';

export const SNACK_DRINK_STICKERS: StickerItem[] = [
  {
    id: 'sd-01',
    code: 'SD-01',
    name: 'Lattina Zero Drammi',
    subtitle: 'Lattina soda frizzante rosa con linguetta metallica',
    category: 'snack-drink-ribelli',
    motto: 'ZERO DRAMMI',
    prompt: 'Clip art pop 3000x3000 trasparente, lattina soda fucsia e ciano con bollicine e scritta italiana ZERO DRAMMI',
    tags: ['lattina', 'bibita', 'soda', 'zero drammi'],
    palette: ['#FF1476', '#00E5FF', '#E4E4E7', '#111111'],
    featured: true,
    render: () => (
      <g transform="rotate(-7 200 200)">
        <rect x="128" y="92" width="144" height="224" rx="22" fill="#FF1476" stroke={INK} strokeWidth="8" />
        <path d="M138 92 L152 72 L248 72 L262 92 Z" fill="#E4E4E7" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="128" y="138" width="144" height="122" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <text x="200" y="192" textAnchor="middle" fill={INK} fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          ZERO
        </text>
        <text x="200" y="230" textAnchor="middle" fill="#FF1476" fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          DRAMMI
        </text>
        <circle cx="294" cy="112" r="10" fill="#00E5FF" stroke={INK} strokeWidth="5" />
        <circle cx="306" cy="84" r="6" fill="#FFD400" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'sd-02',
    code: 'SD-02',
    name: 'Tazza Caffè & Caos',
    subtitle: 'Tazza bollente del mattino per sopravvivere alla giornata',
    category: 'snack-drink-ribelli',
    motto: 'CAFFÈ & CAOS',
    prompt: 'Sticker pop 3000x3000 trasparente, tazza gialla fumante con vapore a cuore e scritta CAFFÈ & CAOS',
    tags: ['caffè', 'tazza', 'caos', 'mattina'],
    palette: ['#FFD400', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <path d="M164 114 Q152 88 172 70 M204 110 Q192 80 212 62 M242 114 Q230 88 248 70" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M276 154 C318 154, 324 228, 276 232" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
        <path d="M276 154 C318 154, 324 228, 276 232" fill="none" stroke="#FFD400" strokeWidth="10" strokeLinecap="round" />
        <path d="M108 132 L284 132 L268 274 C264 302, 236 314, 196 314 C156 314, 128 302, 124 274 Z" fill="#FFD400" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="132" y="176" width="128" height="72" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <text x="196" y="208" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CAFFÈ
        </text>
        <text x="196" y="236" textAnchor="middle" fill="#FF1476" fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          &amp; CAOS
        </text>
      </g>
    ),
  },
  {
    id: 'sd-03',
    code: 'SD-03',
    name: 'Patatine Salate',
    subtitle: 'Pacchetto patatine fritte croccanti dal gusto tagliente',
    category: 'snack-drink-ribelli',
    motto: 'EXTRA SALATA',
    prompt: 'Clip art retro pop 3000x3000 PNG trasparente, pacchetto rosso e giallo di patatine fritte con scritta EXTRA SALATA',
    tags: ['patatine', 'snack', 'salata', 'fast food'],
    palette: ['#E11D48', '#FFD400', '#FFFFFF', '#111111'],
    render: () => (
      <g>
        {[140, 166, 192, 218, 244].map((x, idx) => (
          <rect
            key={x}
            x={x - 10}
            y={82 + (idx % 2) * 14}
            width="22"
            height="104"
            rx="6"
            transform={`rotate(${(idx - 2) * 6} ${x} 140)`}
            fill="#FFD400"
            stroke={INK}
            strokeWidth="6"
          />
        ))}
        <path d="M112 154 Q200 184 288 154 L268 318 L132 318 Z" fill="#E11D48" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="132" y="206" width="136" height="62" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <text x="200" y="234" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          EXTRA
        </text>
        <text x="200" y="258" textAnchor="middle" fill="#E11D48" fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SALATA
        </text>
      </g>
    ),
  },
  {
    id: 'sd-04',
    code: 'SD-04',
    name: 'Cartone Latte Scaduto',
    subtitle: 'Brik pastello ironico per relazioni ormai scadute',
    category: 'snack-drink-ribelli',
    motto: 'SCADUTO',
    prompt: 'Sticker Y2K 3000x3000 trasparente, brik del latte azzurro e rosa con faccia triste e scritta SCADUTO',
    tags: ['latte', 'brik', 'scaduto', 'ironia'],
    palette: ['#67E8F9', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <polygon points="154,76 246,76 274,128 126,128" fill="#67E8F9" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="126" y="128" width="148" height="190" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="8" />
        <rect x="126" y="168" width="148" height="84" fill="#67E8F9" stroke={INK} strokeWidth="6" />
        <text x="200" y="216" textAnchor="middle" fill={INK} fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          SCADUTO
        </text>
        <circle cx="176" cy="284" r="6" fill={INK} />
        <circle cx="224" cy="284" r="6" fill={INK} />
        <path d="M186 298 Q200 288 214 298" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'sd-05',
    code: 'SD-05',
    name: 'Accendino Fuoco Pop',
    subtitle: 'Accendino vintage lucido con fiammella brillante',
    category: 'snack-drink-ribelli',
    motto: 'SCINTILLA',
    prompt: 'Clip art tattoo pop 3000x3000 PNG trasparente, accendino fucsia con cappuccio cromato e fiamma viva',
    tags: ['accendino', 'fuoco', 'scintilla', 'fucsia'],
    palette: ['#FF1476', '#E4E4E7', '#FFD400', '#111111'],
    render: () => (
      <g>
        <path d="M200 62 C228 96, 232 130, 200 144 C168 130, 172 96, 200 62 Z" fill="#FFD400" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <path d="M200 88 C214 106, 214 128, 200 136 C186 128, 186 106, 200 88 Z" fill="#FF5722" />
        <rect x="150" y="142" width="100" height="46" rx="8" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <rect x="142" y="184" width="116" height="138" rx="16" fill="#FF1476" stroke={INK} strokeWidth="8" />
        <rect x="158" y="218" width="84" height="68" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <text x="200" y="260" textAnchor="middle" fill={INK} fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          FUOCO
        </text>
      </g>
    ),
  },
  {
    id: 'sd-06',
    code: 'SD-06',
    name: 'Bomboletta Spray Caos',
    subtitle: 'Spray street art lime e viola con nuvola di colore',
    category: 'snack-drink-ribelli',
    motto: 'ARTE & CAOS',
    prompt: 'Sticker street art 3000x3000 trasparente, bomboletta spray verde acido e viola con nuvoletta di vernice rosa',
    tags: ['spray', 'graffiti', 'caos', 'street'],
    palette: ['#C6FF00', '#7C3AED', '#FF1476', '#111111'],
    render: () => (
      <g transform="rotate(-8 200 200)">
        <rect x="184" y="84" width="32" height="24" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <path d="M148 144 C148 108, 252 108, 252 144 Z" fill="#E4E4E7" stroke={INK} strokeWidth="7" />
        <rect x="140" y="142" width="120" height="174" rx="16" fill="#7C3AED" stroke={INK} strokeWidth="8" />
        <rect x="140" y="182" width="120" height="84" fill="#C6FF00" stroke={INK} strokeWidth="6" />
        <text x="200" y="232" textAnchor="middle" fill={INK} fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CAOS
        </text>
        <circle cx="136" cy="90" r="14" fill="#FF1476" stroke={INK} strokeWidth="5" />
        <circle cx="106" cy="76" r="9" fill="#FF77B7" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'sd-07',
    code: 'SD-07',
    name: 'Biscotto della Fortuna',
    subtitle: 'Biscotto spezzato con bigliettino sarcastico',
    category: 'snack-drink-ribelli',
    motto: 'PENSA A TE',
    prompt: 'Clip art pop 3000x3000 trasparente, biscotto della fortuna dorato spezzato con striscia bianca PENSA A TE',
    tags: ['biscotto', 'fortuna', 'messaggio', 'oro'],
    palette: ['#FBBF24', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <path d="M90 198 C90 120, 178 96, 206 164 L164 234 C118 256, 90 232, 90 198 Z" fill="#FBBF24" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M310 198 C310 120, 222 96, 194 164 L236 234 C282 256, 310 232, 310 198 Z" fill="#F59E0B" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="86" y="226" width="228" height="52" rx="6" transform="rotate(-4 200 252)" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
        <text x="200" y="261" textAnchor="middle" transform="rotate(-4 200 252)" fill="#FF1476" fontSize="26" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PENSA A TE
        </text>
      </g>
    ),
  },
  {
    id: 'sd-08',
    code: 'SD-08',
    name: 'Donut Glassato Ribelle',
    subtitle: 'Ciambella glassata fucsia con codette colorate',
    category: 'snack-drink-ribelli',
    motto: 'ZERO SBATTI',
    prompt: 'Sticker dolcetto pop 3000x3000 trasparente, ciambella con glassa rosa shocking e zuccherini colorati',
    tags: ['donut', 'ciambella', 'dolce', 'rosa'],
    palette: ['#FF1476', '#FCD34D', '#00E5FF', '#111111'],
    render: () => (
      <g>
        <circle cx="200" cy="200" r="118" fill="#FCD34D" stroke={INK} strokeWidth="8" />
        <path
          d="M90 196 C90 126, 148 86, 200 86 C252 86, 310 126, 310 196 C292 224, 266 202, 246 226 C224 248, 202 220, 174 234 C146 246, 114 226, 90 196 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <circle cx="200" cy="200" r="38" fill="#FFFFFF" stroke={INK} strokeWidth="8" />
        <rect x="136" y="130" width="20" height="8" rx="4" transform="rotate(24 146 134)" fill="#FFD400" />
        <rect x="234" y="128" width="20" height="8" rx="4" transform="rotate(-22 244 132)" fill="#00E5FF" />
        <rect x="184" y="114" width="20" height="8" rx="4" fill="#FFFFFF" />
      </g>
    ),
  },
  {
    id: 'sd-09',
    code: 'SD-09',
    name: 'Bottiglia Lacrime di Ex',
    subtitle: 'Ampolla da collezione azzurra con etichetta ironica',
    category: 'snack-drink-ribelli',
    motto: 'LACRIME DI EX',
    prompt: 'Clip art umoristica 3000x3000 PNG trasparente, bottiglia di vetro azzurro con etichetta LACRIME DI EX',
    tags: ['bottiglia', 'lacrime', 'ex', 'ironia'],
    palette: ['#00E5FF', '#FFFFFF', '#FF1476', '#111111'],
    render: () => (
      <g>
        <rect x="176" y="72" width="48" height="36" rx="6" fill="#F59E0B" stroke={INK} strokeWidth="7" />
        <path d="M168 106 L232 106 L278 186 L278 312 C278 322, 270 328, 258 328 L142 328 C130 328, 122 322, 122 312 L122 186 Z" fill="#67E8F9" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="136" y="206" width="128" height="82" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <text x="200" y="242" textAnchor="middle" fill={INK} fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          LACRIME
        </text>
        <text x="200" y="270" textAnchor="middle" fill="#FF1476" fontSize="22" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          DI EX
        </text>
      </g>
    ),
  },
  {
    id: 'sd-10',
    code: 'SD-10',
    name: 'Dadi Fortuna Ribelle',
    subtitle: 'Coppia di dadi rosa e giallo per chi rischia tutto',
    category: 'snack-drink-ribelli',
    motto: 'TUTTO O NIENTE',
    prompt: 'Sticker retro pop 3000x3000 PNG trasparente, due dadi da gioco rosa shocking e giallo fluo inclinati',
    tags: ['dadi', 'fortuna', 'gioco', 'rosa'],
    palette: ['#FF1476', '#FFD400', '#FFFFFF', '#111111'],
    render: () => (
      <g>
        <g transform="translate(154 166) rotate(-14)">
          <rect x="-56" y="-56" width="112" height="112" rx="20" fill="#FF1476" stroke={INK} strokeWidth="8" />
          <circle cx="-26" cy="-26" r="10" fill="#FFFFFF" />
          <circle cx="26" cy="26" r="10" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="10" fill="#FFFFFF" />
        </g>
        <g transform="translate(246 236) rotate(12)">
          <rect x="-56" y="-56" width="112" height="112" rx="20" fill="#FFD400" stroke={INK} strokeWidth="8" />
          <circle cx="-26" cy="-26" r="10" fill={INK} />
          <circle cx="26" cy="-26" r="10" fill={INK} />
          <circle cx="-26" cy="26" r="10" fill={INK} />
          <circle cx="26" cy="26" r="10" fill={INK} />
        </g>
      </g>
    ),
  },
  {
    id: 'sd-11',
    code: 'SD-11',
    name: 'Telecomando Pausa',
    subtitle: 'Telecomando pop per mettere in pausa chi disturba',
    category: 'snack-drink-ribelli',
    motto: 'IN PAUSA',
    prompt: 'Clip art pop 3000x3000 trasparente, telecomando retro viola con tasto pausa gigante rosa e scritta IN PAUSA',
    tags: ['telecomando', 'pausa', 'retro', 'viola'],
    palette: ['#A855F7', '#FF1476', '#FFD400', '#111111'],
    render: () => (
      <g transform="rotate(14 200 200)">
        <rect x="142" y="76" width="116" height="248" rx="24" fill="#A855F7" stroke={INK} strokeWidth="8" />
        <circle cx="200" cy="140" r="32" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <rect x="188" y="126" width="8" height="28" rx="3" fill="#FFFFFF" />
        <rect x="204" y="126" width="8" height="28" rx="3" fill="#FFFFFF" />
        <rect x="164" y="200" width="72" height="44" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <text x="200" y="229" textAnchor="middle" fill={INK} fontSize="18" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          PAUSA
        </text>
        <circle cx="176" cy="278" r="10" fill="#FFD400" stroke={INK} strokeWidth="4" />
        <circle cx="224" cy="278" r="10" fill="#00E5FF" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
];
