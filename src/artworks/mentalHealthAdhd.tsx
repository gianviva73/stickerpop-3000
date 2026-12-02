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
    id: 'mha-01',
    code: 'MHA-01',
    name: 'Cervello Anni ’30 che Suda e Corre in Fiamme',
    subtitle: 'Cervello rubber hose anni ’30 in fuga tra fiamme pop e gocce di sudore per giornate ADHD',
    category: 'mental-health-adhd-club',
    motto: 'PENSIERI A MILLE',
    prompt:
      'Clip art cartone anni 30 rubber hose e pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva, cervello che suda e corre in fiamme con scarpe cartoon e contorni neri marcati',
    tags: ['cervello', 'anni 30', 'rubber hose', 'fiamme', 'adhd', 'overthinking'],
    palette: ['#FF77B7', '#FFD400', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Flames behind running brain */}
        <path
          d="M118 164 C96 116, 134 86, 146 118 C166 70, 200 56, 202 102 C210 62, 246 72, 256 118 C272 90, 306 118, 282 164 Z"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M148 162 C142 130, 166 116, 174 134 C186 108, 214 108, 222 134 C234 118, 254 132, 248 162 Z"
          fill="#FF1476"
        />
        {/* Rubber-hose running legs & cartoon shoes */}
        <path d="M174 252 Q150 288 122 292" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <path d="M226 252 Q256 286 286 280" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="116" cy="298" rx="22" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <ellipse cx="292" cy="284" rx="22" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        {/* Rubber-hose waving arms & gloves */}
        <path d="M114 202 C88 188, 86 156, 98 144" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M286 202 C314 190, 318 160, 304 146" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <circle cx="98" cy="142" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <circle cx="304" cy="144" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        {/* Pink cartoon brain body */}
        <path
          d="M112 204 C98 158, 144 126, 200 128 C256 126, 302 158, 288 204 C300 236, 268 266, 226 260 C210 272, 190 272, 174 260 C132 266, 100 236, 112 204 Z"
          fill="#FF77B7"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Brain lobes */}
        <path d="M200 130 V258 M136 178 Q160 158 182 182 M218 182 Q240 158 264 178" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        {/* Panicked 1930s pie-cut eyes & sweat mouth */}
        <ellipse cx="176" cy="204" rx="13" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <ellipse cx="224" cy="204" rx="13" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
        <circle cx="180" cy="206" r="5" fill={INK} />
        <circle cx="228" cy="206" r="5" fill={INK} />
        <ellipse cx="200" cy="236" rx="14" ry="10" fill={INK} />
        {/* Cyan sweat drops */}
        <path d="M84 196 C70 214, 86 226, 94 212 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" />
        <path d="M320 198 C334 216, 318 228, 310 214 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" />
      </g>
    ),
  },
  {
    id: 'mha-02',
    code: 'MHA-02',
    name: 'Batteria Scarica all’1% "Social Battery Dead"',
    subtitle: 'Indicatore batteria rossa all’1% con fulmine pop e fascia "Social Battery Dead"',
    category: 'mental-health-adhd-club',
    motto: 'SOCIAL BATTERY DEAD',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e journaling, batteria scarica 1% con scritta Social Battery Dead e contorni neri marcati',
    tags: ['batteria scarica', '1%', 'social battery dead', 'introversi', 'burnout', 'y2k'],
    palette: ['#E11D48', '#FFD400', '#FFFDF5', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Outer Battery Shell */}
        <rect x="66" y="106" width="246" height="146" rx="26" fill="#FFFDF5" stroke={INK} strokeWidth="9" />
        <rect x="312" y="150" width="24" height="58" rx="10" fill={INK} />
        {/* Tiny 1% red bar */}
        <rect x="86" y="126" width="38" height="106" rx="10" fill="#E11D48" stroke={INK} strokeWidth="6" />
        {/* 1% numeric & bolt */}
        <text x="196" y="198" textAnchor="middle" fill={INK} fontSize="54" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          1%
        </text>
        <polygon points="268,128 242,174 262,174 250,214 288,164 266,164" fill="#FFD400" stroke={INK} strokeWidth="5.5" strokeLinejoin="round" />
        {/* Social Battery Dead bottom pill */}
        <rect x="64" y="274" width="272" height="50" rx="14" fill="#18181B" stroke="#FF1476" strokeWidth="6" />
        <text
          x="200"
          y="306"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="19"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif"
        >
          SOCIAL BATTERY DEAD
        </text>
      </g>
    ),
  },
  {
    id: 'mha-03',
    code: 'MHA-03',
    name: 'Scritta Groovy "Overthinking Club"',
    subtitle: 'Tipografia groovy retrò ondulata "Overthinking Club" con nuvolette e spirali pop',
    category: 'mental-health-adhd-club',
    motto: 'OVERTHINKING CLUB',
    prompt:
      'Clip art retro groovy pop 1:1 3000x3000 px PNG trasparente compatibile Canva e borracce, scritta groovy Overthinking Club con stelle, spirali e contorni neri marcati',
    tags: ['overthinking club', 'groovy', 'salute mentale', 'retro 70s', 'adhd'],
    palette: ['#9333EA', '#FFD400', '#00E5FF', '#FF1476'],
    featured: true,
    render: () => (
      <g>
        {/* Starburst & groovy pill card */}
        <rect x="58" y="90" width="284" height="220" rx="48" fill="#00E5FF" stroke={INK} strokeWidth="9" />
        <rect x="74" y="106" width="252" height="188" rx="36" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Groovy stacked lettering */}
        <text x="200" y="164" textAnchor="middle" fill="#FF1476" stroke={INK} strokeWidth="7" paintOrder="stroke" fontSize="34" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          OVER
        </text>
        <text x="200" y="216" textAnchor="middle" fill="#FFD400" stroke={INK} strokeWidth="7" paintOrder="stroke" fontSize="34" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          THINKING
        </text>
        <text x="200" y="268" textAnchor="middle" fill="#9333EA" stroke={INK} strokeWidth="7" paintOrder="stroke" fontSize="38" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          CLUB
        </text>
        {/* Thought spirals flanking */}
        <path d="M98 164 C84 150, 108 136, 108 152 C108 164, 92 162, 98 152" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M306 218 L312 232 L326 238 L312 244 L306 258 L300 244 L286 238 L300 232 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'mha-04',
    code: 'MHA-04',
    name: 'Cerotto a Forma di Cuore con Stelle',
    subtitle: 'Cerotto sticker terapeutico a forma di cuore rosa con garza crema e stelline gialle',
    category: 'mental-health-adhd-club',
    motto: 'GUARIGIONE POP',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e journaling, cerotto a forma di cuore con stelle brillanti e contorni neri marcati',
    tags: ['cerotto', 'cuore', 'stelle', 'self care', 'salute mentale', 'journaling'],
    palette: ['#FF1476', '#FFD400', '#FFFDF5', '#00E5FF'],
    featured: true,
    render: () => (
      <g>
        {/* Heart-shaped adhesive bandage */}
        <path
          d="M200 322 C110 262, 82 208, 82 162 C82 114, 120 88, 160 104 C182 114, 192 128, 200 144 C208 128, 218 114, 240 104 C280 88, 318 114, 318 162 C318 208, 290 262, 200 322 Z"
          fill="#FF77B7"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Band-aid perforation dots */}
        <circle cx="128" cy="144" r="5" fill="#FF1476" />
        <circle cx="118" cy="166" r="5" fill="#FF1476" />
        <circle cx="272" cy="144" r="5" fill="#FF1476" />
        <circle cx="282" cy="166" r="5" fill="#FF1476" />
        {/* Center cream gauze pad */}
        <rect x="138" y="156" width="124" height="92" rx="18" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <circle cx="164" cy="184" r="5" fill={INK} />
        <circle cx="200" cy="184" r="5" fill={INK} />
        <circle cx="236" cy="184" r="5" fill={INK} />
        <circle cx="164" cy="218" r="5" fill={INK} />
        <circle cx="200" cy="218" r="5" fill={INK} />
        <circle cx="236" cy="218" r="5" fill={INK} />
        {/* Shining stars */}
        <path d="M94 94 L100 110 L116 116 L100 122 L94 138 L88 122 L72 116 L88 110 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M306 238 L311 250 L323 255 L311 260 L306 272 L301 260 L289 255 L301 250 Z" fill="#00E5FF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'mha-05',
    code: 'MHA-05',
    name: 'Pillola Felice Pop Art con Faccina Smiley',
    subtitle: 'Capsula bicolore stile Pop Art con puntini halftone, scintille e sorriso smiley',
    category: 'mental-health-adhd-club',
    motto: 'SEROTONINA POP',
    prompt:
      'Clip art Pop Art Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e adesivi, pillola felice bicolore con faccina smiley, scintille e contorni neri marcati',
    tags: ['pillola', 'smiley', 'pop art', 'serotonina', 'salute mentale'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
    featured: true,
    render: (uid) => (
      <g>
        <defs>
          <pattern id={`mha-dots-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#00E5FF" />
            <circle cx="8" cy="8" r="3.2" fill="#FFFFFF" opacity="0.55" />
          </pattern>
        </defs>
        {/* Tilted Pop Art Pill */}
        <g transform="rotate(-26 200 200)">
          <rect x="76" y="138" width="248" height="124" rx="62" fill={`url(#mha-dots-${uid})`} stroke={INK} strokeWidth="9" />
          <path d="M200 138 H262 A62 62 0 0 1 262 262 H200 Z" fill="#FF1476" stroke={INK} strokeWidth="9" />
          {/* Smiley face on cyan half */}
          <circle cx="136" cy="186" r="9" fill={INK} />
          <circle cx="172" cy="186" r="9" fill={INK} />
          <path d="M134 214 Q154 236 174 214" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          {/* Gloss highlight on pink half */}
          <path d="M242 162 C264 162, 280 174, 284 192" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        </g>
        {/* Y2K Sparkles */}
        <path d="M96 98 L102 114 L118 120 L102 126 L96 142 L90 126 L74 120 L90 114 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M306 248 L312 262 L326 268 L312 274 L306 288 L300 274 L286 268 L300 262 Z" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'mha-06',
    code: 'MHA-06',
    name: 'Tazza con Scritto "Anxiety Juice"',
    subtitle: 'Tazza di caffè tremolante con gocce di vapore e scritta ironica "Anxiety Juice"',
    category: 'mental-health-adhd-club',
    motto: 'ANXIETY JUICE',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e borracce, tazza con scritta Anxiety Juice, caffè scuro e contorni neri marcati',
    tags: ['tazza', 'anxiety juice', 'ansia', 'caffè', 'autoironia', 'adhd'],
    palette: ['#FFD400', '#FF1476', '#FFFDF5', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Jittery steam & lightning */}
        <path d="M150 116 C132 90, 168 72, 148 48 M204 112 C188 86, 224 68, 204 44" fill="none" stroke="#FF1476" strokeWidth="7" strokeLinecap="round" />
        <polygon points="260,64 242,96 258,96 248,124 280,88 262,88" fill="#FFD400" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {/* Mug handle */}
        <path d="M270 174 C324 174, 324 274, 268 274" fill="none" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M270 174 C324 174, 324 274, 268 274" fill="none" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" />
        {/* Mug body */}
        <rect x="88" y="138" width="186" height="180" rx="28" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <ellipse cx="181" cy="144" rx="93" ry="18" fill="#451A03" stroke={INK} strokeWidth="7" />
        {/* Label Plate */}
        <rect x="108" y="182" width="146" height="104" rx="16" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <text x="181" y="226" textAnchor="middle" fill={INK} fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          ANXIETY
        </text>
        <text x="181" y="264" textAnchor="middle" fill="#FF1476" fontSize="28" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          JUICE
        </text>
      </g>
    ),
  },
  {
    id: 'mha-07',
    code: 'MHA-07',
    name: 'Nuvoletta Temporalesca con Arcobaleno che Spunta',
    subtitle: 'Nuvola cartoon imbronciata con fulmine giallo e arcobaleno brillante che spunta dietro',
    category: 'mental-health-adhd-club',
    motto: 'DOPO LA TEMPESTA',
    prompt:
      'Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva e diari, nuvoletta temporalesca cartoon con arcobaleno che spunta dietro e contorni neri marcati',
    tags: ['nuvoletta', 'arcobaleno', 'tempesta', 'speranza', 'salute mentale'],
    palette: ['#FF1476', '#FFD400', '#00E5FF', '#9333EA'],
    featured: true,
    render: () => (
      <g>
        {/* Rainbow peeking from behind upper right */}
        <path d="M168 184 C194 74, 314 74, 326 184" fill="none" stroke="#FF1476" strokeWidth="18" strokeLinecap="round" />
        <path d="M186 184 C208 94, 298 94, 308 184" fill="none" stroke="#FFD400" strokeWidth="16" strokeLinecap="round" />
        <path d="M204 184 C222 114, 282 114, 290 184" fill="none" stroke="#00E5FF" strokeWidth="14" strokeLinecap="round" />
        <path d="M222 184 C236 134, 266 134, 272 184" fill="none" stroke="#9333EA" strokeWidth="12" strokeLinecap="round" />
        {/* Storm Cloud foreground */}
        <path
          d="M96 254 H268 C298 254, 308 214, 278 198 C276 154, 224 144, 198 168 C176 140, 114 148, 108 192 C68 194, 58 244, 96 254 Z"
          fill="#E4E4E7"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Cute grumpy cloud face */}
        <circle cx="152" cy="206" r="7" fill={INK} />
        <circle cx="204" cy="206" r="7" fill={INK} />
        <path d="M142 194 L160 200 M214 194 L196 200" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M166 226 Q178 216 190 226" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        {/* Lightning & raindrops */}
        <polygon points="184,254 158,298 180,298 168,334 210,282 186,282" fill="#FFD400" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M118 274 C110 290, 124 298, 128 286 Z" fill="#00E5FF" stroke={INK} strokeWidth="4" />
        <path d="M244 274 C236 290, 250 298, 254 286 Z" fill="#00E5FF" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'mha-08',
    code: 'MHA-08',
    name: 'Sveglia che Esplode "5 More Minutes"',
    subtitle: 'Sveglia retrò in esplosione fumetto con campane volanti e scritta "5 More Minutes"',
    category: 'mental-health-adhd-club',
    motto: '5 MORE MINUTES',
    prompt:
      'Clip art Pop Art e cartone anni 30 1:1 3000x3000 px PNG trasparente compatibile Canva, sveglia che esplode con scritta 5 More Minutes e contorni neri marcati',
    tags: ['sveglia', '5 more minutes', 'sonno', 'adhd', 'burnout', 'pop art'],
    palette: ['#FFD400', '#FF1476', '#00E5FF', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Explosion burst rays behind */}
        <polygon
          points="200,58 232,112 294,84 276,144 338,168 284,208 318,266 250,256 226,318 188,266 124,296 138,234 74,218 118,170 84,114 154,122"
          fill="#FFD400"
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Flying twin bells */}
        <path d="M98 114 C96 86, 134 76, 146 102 Z" fill="#FF1476" stroke={INK} strokeWidth="6" />
        <path d="M302 114 C304 86, 266 76, 254 102 Z" fill="#FF1476" stroke={INK} strokeWidth="6" />
        {/* Round Retro Alarm Clock */}
        <circle cx="200" cy="186" r="76" fill="#00E5FF" stroke={INK} strokeWidth="8" />
        <circle cx="200" cy="186" r="58" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        <line x1="200" y1="186" x2="200" y2="146" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <line x1="200" y1="186" x2="232" y2="198" stroke="#FF1476" strokeWidth="7" strokeLinecap="round" />
        <circle cx="200" cy="186" r="7" fill={INK} />
        {/* Banner */}
        <rect x="74" y="274" width="252" height="46" rx="14" fill="#FF1476" stroke={INK} strokeWidth="7" />
        <text x="200" y="305" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" letterSpacing="1" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          5 MORE MINUTES
        </text>
      </g>
    ),
  },
  {
    id: 'mha-09',
    code: 'MHA-09',
    name: 'Cuore nel Filo Spinato "Handle With Care"',
    subtitle: 'Cuore tattoo-pop avvolto in filo spinato con cartellino etichetta "Handle With Care"',
    category: 'mental-health-adhd-club',
    motto: 'HANDLE WITH CARE',
    prompt:
      'Clip art tattoo-pop retro 1:1 3000x3000 px PNG trasparente compatibile Canva e journaling, cuore avvolto nel filo spinato con cartellino Handle With Care e contorni neri marcati',
    tags: ['cuore', 'filo spinato', 'handle with care', 'sensibilità', 'tattoo pop'],
    palette: ['#FF1476', '#E4E4E7', '#FFD400', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Heart */}
        <path
          d="M200 302 C116 244, 90 194, 90 150 C90 104, 126 80, 162 96 C182 104, 192 118, 200 132 C208 118, 218 104, 238 96 C274 80, 310 104, 310 150 C310 194, 284 244, 200 302 Z"
          fill="#FF1476"
          stroke={INK}
          strokeWidth="9"
        />
        {/* Barbed wire wrapping */}
        <path d="M94 176 Q200 144 306 168" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M108 214 Q200 244 294 202" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {/* Wire barbs */}
        <path d="M138 154 L148 176 M148 154 L138 176 M252 150 L262 172 M262 150 L252 172 M174 214 L184 236 M184 214 L174 236" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {/* Handle With Care hanging shipping tag */}
        <rect x="86" y="254" width="228" height="54" rx="12" fill="#FFD400" stroke={INK} strokeWidth="7" />
        <circle cx="108" cy="281" r="6" fill="#FFFDF5" stroke={INK} strokeWidth="4" />
        <text x="208" y="289" textAnchor="middle" fill={INK} fontSize="20" fontWeight="900" letterSpacing="0.8" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          HANDLE WITH CARE
        </text>
      </g>
    ),
  },
  {
    id: 'mha-10',
    code: 'MHA-10',
    name: 'Labirinto Retrò Dentro Testa Stilizzata',
    subtitle: 'Profilo pop bicolore con labirinto retrò dentro la mente tra colori ciano, rosa e giallo',
    category: 'mental-health-adhd-club',
    motto: 'LABIRINTO MENTALE',
    prompt:
      'Clip art pop-retro geometrica 1:1 3000x3000 px PNG trasparente compatibile Canva e creator, labirinto retrò dentro una testa stilizzata con contorni neri marcati',
    tags: ['labirinto', 'testa stilizzata', 'overthinking', 'adhd', 'retro pop'],
    palette: ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
    featured: true,
    render: () => (
      <g>
        {/* Stylized Head Silhouette */}
        <path
          d="M148 318 L148 274 C108 262, 102 222, 106 182 C108 118, 152 76, 212 78 C268 80, 304 126, 298 182 L316 212 L294 222 L290 256 C286 276, 266 284, 242 284 L242 318 Z"
          fill="#00E5FF"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />
        {/* Inner Maze Circle */}
        <circle cx="200" cy="176" r="68" fill="#FFFDF5" stroke={INK} strokeWidth="7" />
        <circle cx="200" cy="176" r="46" fill="none" stroke="#FF1476" strokeWidth="7" strokeDasharray="78 24" />
        <circle cx="200" cy="176" r="24" fill="none" stroke="#9333EA" strokeWidth="7" strokeDasharray="48 18" />
        <path d="M200 108 V130 M200 222 V244 M154 176 H176 M224 176 H246" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="200" cy="176" r="9" fill="#FFD400" stroke={INK} strokeWidth="4.5" />
        {/* Pop sparkles outside */}
        <path d="M88 106 L94 120 L108 126 L94 132 L88 146 L82 132 L68 126 L82 120 Z" fill="#FFD400" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'mha-11',
    code: 'MHA-11',
    name: 'Medaglia d’Oro "I Survived Today"',
    subtitle: 'Medaglia premio dorata con nastro rosa e ciano e scritta incoraggiante "I Survived Today"',
    category: 'mental-health-adhd-club',
    motto: 'I SURVIVED TODAY',
    prompt:
      'Clip art pop-retro 1:1 3000x3000 px PNG trasparente compatibile Canva e journaling, medaglia d oro con nastro e scritta I Survived Today, contorni neri marcati',
    tags: ['medaglia', 'i survived today', 'incoraggiamento', 'salute mentale', 'adhd'],
    palette: ['#FFD400', '#FF1476', '#00E5FF', '#FFFDF5'],
    featured: true,
    render: () => (
      <g>
        {/* Medal Ribbon */}
        <polygon points="122,68 182,68 206,162 146,162" fill="#FF1476" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <polygon points="278,68 218,68 194,162 254,162" fill="#00E5FF" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        {/* Clasp ring */}
        <rect x="172" y="138" width="56" height="22" rx="10" fill="#FFFDF5" stroke={INK} strokeWidth="6" />
        {/* Gold Medal Disc */}
        <circle cx="200" cy="238" r="92" fill="#FFD400" stroke={INK} strokeWidth="9" />
        <circle cx="200" cy="238" r="72" fill="#FFFDF5" stroke={INK} strokeWidth="6" strokeDasharray="10 6" />
        {/* Center text & star */}
        <polygon points="200,178 206,192 220,192 209,201 213,215 200,206 187,215 191,201 180,192 194,192" fill="#FF1476" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <text x="200" y="242" textAnchor="middle" fill={INK} fontSize="21" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          I SURVIVED
        </text>
        <text x="200" y="274" textAnchor="middle" fill="#FF1476" fontSize="24" fontWeight="900" fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif">
          TODAY
        </text>
      </g>
    ),
  },
];

type MentalHealthSeed = [
  nameIt: string,
  motto: string,
  motif: MotifId,
  descIt: string,
];

const FRAMES: FrameType[] = ['circle', 'starburst', 'badge', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#9333EA', '#FFD400', '#FF77B7', '#111111'],
  ['#00E5FF', '#FF1476', '#FFD400', '#111111'],
  ['#E11D48', '#4ADE80', '#FFD400', '#111111'],
  ['#EC4899', '#00E5FF', '#FFFDF5', '#111111'],
];

const EXTRA_39_ENTRIES: MentalHealthSeed[] = [
  ['Club 47 Schede Aperte', '47 SCHEDE APERTE', 'cartoon-brain', 'Adesivo autoironico per laptop su mente ADHD piena di idee simultanee'],
  ['Ricarica Batteria Sociale', 'IN RICARICA', 'low-battery', 'Badge per introversi che hanno bisogno di silenzio e pausa'],
  ['Cerotto Giornata Difficile', 'UN PASSO AL GIORNO', 'heart-bandaid', 'Sticker dolce per bullet journal e quaderni terapia'],
  ['Dose Extra di Calma', 'CALMA & FOCUS', 'happy-pill', 'Pillola pop sorridente per promemoria benessere quotidiano'],
  ['Arcobaleno Dopo l’Ansia', 'PASSA ANCHE QUESTA', 'storm-rainbow', 'Illustrazione incoraggiante per diari e post salute mentale'],
  ['Premio Minimo Sforzo', 'HO FATTO IL POSSIBILE', 'gold-medal', 'Medaglia ironica per celebrare le piccole vittorie di ogni giorno'],
  ['Cervello Modalità Iperfocus', 'IPERFOCUS ON', 'cartoon-brain', 'Grafica vivace per chi perde la nozione del tempo creando'],
  ['Modalità Aereo Attiva', 'MODO AEREO', 'low-battery', 'Adesivo perfetto per borracce e cover telefoni anti-notifiche'],
  ['Cuore Rammendato Pop', 'OGGI MI RIPOSO', 'heart-bandaid', 'Sticker self-care per giornate lente senza sensi di colpa'],
  ['Capsula Dopamina Pura', 'DOPAMINA CLUB', 'happy-pill', 'Badge Y2K per creator ADHD e routine gratificanti'],
  ['Nuvola Pensieri Leggeri', 'RESPIRA PROFONDO', 'storm-rainbow', 'Grafica rilassante per carte promemoria respiro e mindfulness'],
  ['Trofeo Uscita dal Letto', 'SONO QUI!', 'gold-medal', 'Medaglia comico-terapeutica per mattine difficili'],
  ['Brain Fog Totale Pop', 'CERVELLO IN PAUSA', 'cartoon-brain', 'Adesivo umoristico per borracce, agende e scrivanie burnout'],
  ['Energia al 2% Avviso', 'SOLO EMERGENZE', 'low-battery', 'Etichetta divertente per segnalare limite energia sociale'],
  ['Cerotto Gentilezza Interna', 'SIÌ GENTILE CON TE', 'heart-bandaid', 'Messaggio terapeutico per specchi, diari e pacchi benessere'],
  ['Pillola Sorriso del Giorno', 'TUTTO OK', 'happy-pill', 'Sticker pop-art allegro per planner settimanali'],
  ['Tempesta Passeggera Pop', 'TORNA IL SERENO', 'storm-rainbow', 'Patch emotiva per contenuti social dedicati al supporto psicologico'],
  ['Medaglia Confini Sani', 'HO DETTO NO', 'gold-medal', 'Premio pop per chi impara a proteggere tempo ed energie'],
  ['Cervello Troppi Progetti', 'DOPO LO FINISCO', 'cartoon-brain', 'Sticker cult per menti creative che iniziano dieci cose insieme'],
  ['Batteria Zero Chiavi', 'DOVE SONO LE CHIAVI', 'low-battery', 'Grafica ironica sul classico momento di distrazione ADHD'],
  ['Cuore Protetto con Cura', 'PROTETTO', 'heart-bandaid', 'Adesivo per custodie notebook e diari emotivi personali'],
  ['Capsula Buonumore Y2K', 'BUONE VIBRAZIONI', 'happy-pill', 'Illustrazione brillante per tazze e cover telefono'],
  ['Arcobaleno Senza Fretta', 'CON CALMA', 'storm-rainbow', 'Badge anti-fretta per contrastare lo stress quotidiano'],
  ['Medaglia Sopravvissuto Call', 'FINE RIUNIONE', 'gold-medal', 'Sticker lavorativo ironico contro il burnout da ufficio'],
  ['Cervello Notturno Sveglio', 'PERCHÉ ALLE 3?!', 'cartoon-brain', 'Adesivo notturno sull’overthinking prima di addormentarsi'],
  ['Carica Sociale Esaurita', 'TORNO A CASA', 'low-battery', 'Patch simpatica per introversi alle feste e fiere'],
  ['Cerotto Bordo Dorato', 'GUARISCO PIANO', 'heart-bandaid', 'Grafica delicata ma pop per tracking umore e terapia'],
  ['Pillola Anti-Sovraccarico', 'MENO DRAMMI', 'happy-pill', 'Sticker colorato per proteggere la propria pace mentale'],
  ['Nuvola & Fulmine Creativo', 'CAOS CREATIVO', 'storm-rainbow', 'Emblema energetico per menti neurodivergenti geniali'],
  ['Medaglia Giorno Completato', 'CE L’HO FATTA', 'gold-medal', 'Badge soddisfazione per checklist serali sul diario'],
  ['Tazza Caffè Anti-Burnout', 'CAFFÈ & PAUSA', 'espresso-cup', 'Illustrazione pop per ricordare la pausa obbligatoria'],
  ['Agenda Checklist Senza Stress', 'UNA COSA ALLA VOLTA', 'tattoo-planner', 'Sticker planner pensato per organizzare le priorità ADHD'],
  ['Candela Silenzio & Pace', 'PAUSA MENTALE', 'scented-candle', 'Grafica per serate detox lontano dagli schermi'],
  ['Specchietto Affermazione Pop', 'BASTO COSÌ', 'mirror-compact', 'Adesivo positivo per specchi e trousse self-love'],
  ['Cuffie Isolamento Totale', 'NO RUMORE', 'creator-headphones', 'Sticker per chi lavora o studia con cuffie antirumore'],
  ['Borraccia Ricorda Acqua', 'BEVI ACQUA!', 'creator-bottle', 'Promemoria salvavita ADHD per ricordarsi di bere durante il lavoro'],
  ['Laptop Modalità Riposo', 'STOP SCHERMI', 'rebel-laptop', 'Adesivo serale per chiudere il computer in orario'],
  ['Cuore Fiamme Autoestima', 'VALGO TANTO', 'tattoo-flame-heart', 'Patch motivazionale ad alto impatto per diari e post social'],
  ['Badge Club Sopravvissuti', 'OVERTHINKING OK', 'gold-medal', 'Sigillo manifesto finale Mental Health, ADHD & Overthinking Club'],
];

const SERIES_39: StickerItem[] = EXTRA_39_ENTRIES.map(
  ([name, motto, motif, descIt], idx) => {
    const num = String(idx + 12).padStart(2, '0');
    const code = `MHA-${num}`;
    const id = `mha-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 4)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K rubber-hose 1:1 3000x3000 px PNG trasparente compatibile Canva e journaling, categoria Mental Health ADHD & Overthinking Club, soggetto "${name}" (${descIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'mental-health-adhd-club',
      motto,
      prompt,
      tags: [
        'mental health',
        'adhd',
        'overthinking',
        'burnout',
        'journaling',
        'self care',
        'autoironia',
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

export const MENTAL_HEALTH_ADHD_STICKERS: StickerItem[] = [
  ...KEY_BESPOKE_11,
  ...SERIES_39,
];
