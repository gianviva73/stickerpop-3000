import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from '../artworks/motifEngine';
import type { StickerItem } from '../types/sticker';

type CoffeeSeedEntry = [
  name: string,
  motto: string,
  motif: MotifId,
  descriptionIt: string,
];

const FRAMES: FrameType[] = ['circle', 'badge', 'starburst', 'ticket', 'stamp', 'none'];
const PATTERNS: PatternType[] = ['solid', 'dots', 'checker', 'stripes'];

const PALETTES: string[][] = [
  ['#FF1476', '#FFD400', '#00E5FF', '#111111'],
  ['#F59E0B', '#FF1476', '#FEF08A', '#111111'],
  ['#00E5FF', '#FF1476', '#FBBF24', '#111111'],
  ['#E11D48', '#FFD400', '#4ADE80', '#111111'],
  ['#9333EA', '#FFD400', '#FF77B7', '#111111'],
];

const EXTRA_39_ENTRIES: CoffeeSeedEntry[] = [
  ['Tazzina Espresso del Mattino', 'CAFFÈ AL VOLO', 'espresso-cup', 'Adesivo pop per bicchieri e menu da bar con tazzina espresso fumante'],
  ['Iced Latte con Ghiaccio Pop', 'FREDDO E FORTE', 'iced-coffee', 'Grafica Y2K per bevande fredde d’asporto con cubetti di ghiaccio e cannuccia'],
  ['Cupcake Glassa Fucsia', 'DOLCE MORSO', 'cupcake-pop', 'Adesivo pasticceria con cupcake glassato rosa shocking e ciliegina pop'],
  ['Scatola Pasticceria con Fiocco', 'FATTO A MANO', 'pastry-box', 'Sigillo adesivo per scatole dolci artigianali e confezioni regalo'],
  ['Cornetto Caldo da Forno', 'APPENA SFORNATO', 'croissant-bakery', 'Grafica retrò da forno e caffetteria per sacchetti brioche e vetrina'],
  ['Food Truck Pop su Ruote', 'CUCINA ON ROAD', 'food-truck', 'Sticker street food per furgoni, menu da banco e vassoi clienti'],
  ['Torre di Macaron Colorati', 'TRIS GOLOSO', 'macaron-stack', 'Illustrazione pop di tre macaron pastello per pasticceria e box dolci'],
  ["Pancake con Sciroppo d'Acero", 'BRUNCH REALE', 'pancake-stack', 'Grafica diner retrò per menu colazione, brunch e packaging dolce'],
  ['Sacchetto Caffè Tostato', 'TOSTATURA POP', 'coffee-bean-bag', 'Etichetta pop per sacchetti miscela caffè, bar e torrefazioni'],
  ['Ciambella Zuccherata da Banco', 'ZERO DIETA', 'donut-pop', 'Sticker colorato per bancone pasticceria, scatole donut e bicchieri'],
  ['Trancio Pizza da Passeggio', 'PIZZA CALDA', 'neon-pizza', 'Grafica street food retrò per cartoni pizza, food truck e take-away'],
  ['Smash Burger Gourmet Truck', 'DOPPIO MORSO', 'smash-burger', 'Adesivo pop con burger succoso per menu paninoteca e carta panini'],
  ['Bubble Tea Cremoso da Asporto', 'BOBA FRESCO', 'boba-cup', 'Grafica Y2K per bicchieri bubble tea, drink store e adesivi clienti'],
  ['Espresso Ristretto Italiano', 'CARICA PURA', 'espresso-cup', 'Sticker caffetteria con espresso italiano ristretto e contorno nero netto'],
  ['Caffè Shakerato Estivo', 'GHIACCIO POP', 'iced-coffee', 'Illustrazione pop per caffetteria estiva, bicchieri freddi e carte fedeltà'],
  ['Cupcake Pistacchio e Ciliegia', 'SOLO DOLCI', 'cupcake-pop', 'Etichetta pasticceria pop per confezioni cupcake, vetrine e sacchetti'],
  ['Cofanetto Dolci per Asporto', 'PORTA CON TE', 'pastry-box', 'Adesivo sigillo per scatole da pasticceria, dolcerie e delivery'],
  ['Brioche Dorata del Bar', 'BUON GIORNO', 'croissant-bakery', 'Sticker colazione da bar per tovaglioli, menu mattino e tazze asporto'],
  ['Furgone Gelati & Snack', 'SOSTA GOLOSA', 'food-truck', 'Grafica pop retrò per street food estivo, chioschi e gelaterie'],
  ['Macaron Pastello Boutique', 'PICCOLO LUSSO', 'macaron-stack', 'Sticker boutique per scatole pasticceria fine e pacchetti regalo'],
  ['Colazione Americana Pancake', 'MATTINA TOP', 'pancake-stack', 'Illustrazione pop per menu pancake house, diner e brunch'],
  ['Miscela Arabica Premium', 'AROMA VERO', 'coffee-bean-bag', 'Grafica coffee shop per confezioni chicchi, baristi e macchine caffè'],
  ['Donut Caramello e Scintille', 'PAUSA DOLCE', 'donut-pop', 'Adesivo pop Y2K per box ciambelle, merende e bicchieri brandizzati'],
  ['Fetta Margherita Express', 'FORNO VIVO', 'neon-pizza', 'Sticker pizzeria al taglio con fetta fumante per cartoni e sacchetti'],
  ['Panino Burger Croccante', 'GUSTO PIENO', 'smash-burger', 'Grafica food truck per menu hamburger, vassoi e adesivi fedeltà'],
  ['Tè Freddo con Perle Boba', 'SORSO POP', 'boba-cup', 'Adesivo Y2K per bicchieri trasparenti bubble tea e menu drink'],
  ['Tazzina Doppio Espresso', 'SVEGLIA SUBITO', 'espresso-cup', 'Grafica bar pop-retro per tazzine, portabicchieri e sticker clienti'],
  ['Cold Brew Tonico Y2K', 'ENERGIA FREDDA', 'iced-coffee', 'Sticker caffetteria moderna per bicchieri cold brew e menu estivi'],
  ['Muffin Panna e Zuccherini', 'CUORE MORBIDO', 'cupcake-pop', 'Illustrazione bakery con muffin decorato per sacchetti dolci e menu'],
  ['Scatola Regalo Pasticceria', 'GRAZIE MILLE', 'pastry-box', 'Adesivo ringraziamento clienti per ordini pasticceria e packaging'],
  ["Sfogliatella & Cornetto d'Oro", "FORNO D'ORO", 'croissant-bakery', 'Grafica artigianale pop per panifici, pasticcerie e sacchetti pane'],
  ['Street Food Van Retrò', 'GUSTO IN STRADA', 'food-truck', 'Sticker vintage pop per eventi street food, festival e food truck'],
  ['Tris Macaron alla Fragola', 'DOLCE REGALO', 'macaron-stack', 'Adesivo dolce alla fragola per box degustazione e sacchetti clienti'],
  ['Torre Pancake e Burro Fuso', 'DOMENICA DOLCE', 'pancake-stack', 'Grafica retrò per menu colazione della domenica e box take-away'],
  ['Chicchi Tostati Barista', 'SOLO MISCELA', 'coffee-bean-bag', 'Etichetta pop barista per coffee shop indipendenti e sacchetti caffè'],
  ['Ciambella Menta e Cioccolato', 'GOLA LIBERA', 'donut-pop', 'Sticker pasticceria golosa con glassa bicolore e contorni neri marcati'],
  ['Pizza Farcita da Menu', 'FATTA ORA', 'neon-pizza', 'Grafica pizzeria street food per menu illustrati, cartoni e consegne'],
  ['Cheeseburger Doppio Strato', 'MENU DEL GIORNO', 'smash-burger', 'Sticker diner & burgeria per promozioni menu e sacchetti d’asporto'],
  ['Bicchiere Clienti Ordine Speciale', 'ORDINE SPECIALE', 'iced-coffee', 'Adesivo premi e fidelizzazione clienti per bicchieri e scatole dolci'],
];

export const COFFEE_BAKERY_EXTRA_39: StickerItem[] = EXTRA_39_ENTRIES.map(
  ([name, motto, motif, descriptionIt], idx) => {
    const num = String(idx + 12).padStart(2, '0');
    const code = `CB-${num}`;
    const id = `cb-${num}`;
    const frame = FRAMES[idx % FRAMES.length];
    const pattern = PATTERNS[(idx + Math.floor(idx / 5)) % PATTERNS.length];
    const palette = PALETTES[idx % PALETTES.length];
    const subtitle = `${descriptionIt} · Motto "${motto}"`;
    const prompt = `Clip art pop-retro Y2K 1:1 3000x3000 px PNG trasparente compatibile Canva, categoria Coffee Shop Bakery & Street Food, soggetto "${name}" (${descriptionIt}) con scritta "${motto}", contorni neri marcati e fustella die-cut`;

    return {
      id,
      code,
      name,
      subtitle,
      category: 'coffee-bakery-street-food',
      motto,
      prompt,
      tags: [
        'coffee shop',
        'bakery',
        'street food',
        'bar',
        'pasticceria',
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
