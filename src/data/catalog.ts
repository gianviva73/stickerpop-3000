import { ANTI_VALENTINE_HEARTBREAKER_STICKERS } from '../artworks/antiValentineHeartbreaker';
import { CHECKERBOARD_ANIMALIER_STICKERS } from '../artworks/checkerboardAnimalier';
import { COFFEE_BAKERY_STREET_FOOD_STICKERS } from '../artworks/coffeeBakeryStreetFood';
import { RETRO_Y2K_STICKERS } from '../artworks/retroY2k';
import { SNACK_DRINK_STICKERS } from '../artworks/snackDrink';
import { WESTERN_STICKERS } from '../artworks/western';
import type { CategoryMeta, StickerCategory, StickerItem } from '../types/sticker';
import {
  ANNI_60_PROIBIZIONISMO_STICKERS,
  FIGURE_FEMMINILI_POP_STICKERS,
  STREET_FOOD_NOTTE_STICKERS,
  TATTOO_FLASH_RIBELLI_STICKERS,
} from './collections50A';
import {
  BADDIE_ITA_STICKERS,
  BADDIE_PACKAGING_STICKERS,
  BEAUTY_SELFCARE_STICKERS,
  KPOP_STAGE_POP_STICKERS,
} from './collections50B';
import { COFFEE_BAKERY_EXTRA_39 } from './coffeeBakeryExtra39';
import { PACKAGING_SMALL_BUSINESS_STICKERS } from '../artworks/packagingSmallBusiness';
import { CRAFTING_HANDMADE_SEWING_STICKERS } from '../artworks/craftingHandmadeSewing';
import { BOSS_BABE_CREATOR_CLUB_STICKERS } from '../artworks/bossBabeCreatorClub';
import { BOOKTOK_DARK_ROMANCE_STICKERS } from '../artworks/booktokDarkRomance';
import { MENTAL_HEALTH_ADHD_STICKERS } from '../artworks/mentalHealthAdhd';
import { FESTIVE_HOLIDAY_2027_STICKERS } from '../artworks/festiveHoliday2027';
import { CLEAN_TOK_COZY_HOME_STICKERS } from '../artworks/cleanTokCozyHome';
import { BIRTHDAY_PARTY_POP_STICKERS } from '../artworks/birthdayPartyPop';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'anti-valentine',
    label: 'Anti-Valentine & Heartbreaker',
    shortLabel: 'Anti-Valentine',
    targetCount: 11,
    description: 'Cuori spezzati, fiamme pop, caramelle sarcastiche e sticker ribelli.',
    accent: '#FF1476',
  },
  {
    id: 'western',
    label: 'Western & Cowgirl/Cowboy',
    shortLabel: 'Western',
    targetCount: 11,
    description: 'Stivali cowgirl, cactus disco, lazi dorati e stelle da sceriffo.',
    accent: '#D97706',
  },
  {
    id: 'retro-y2k',
    label: 'Retro Pop & Y2K',
    shortLabel: 'Retro Y2K',
    targetCount: 11,
    description: 'Flip phone, smiley acidi, CD olografici, monitor CRT e farfalle 2000.',
    accent: '#9333EA',
  },
  {
    id: 'checkerboard-animalier',
    label: 'Checkerboard & Animalier',
    shortLabel: 'Animalier',
    targetCount: 11,
    description: 'Scacchi optical, maculato ambra, zebra, tigre e cow-print.',
    accent: '#111111',
  },
  {
    id: 'snack-drink-ribelli',
    label: 'Snack, Drink & Oggetti Ribelli',
    shortLabel: 'Snack & Drink',
    targetCount: 11,
    description: 'Lattine zero drammi, caffè & caos, patatine, accendini e spray.',
    accent: '#E11D48',
  },
  {
    id: 'figure-femminili-pop',
    label: 'Figure Femminili Pop',
    shortLabel: 'Figure Pop',
    targetCount: 50,
    description: 'Icone femminili pop, occhiali cat-eye, tacchi, corone e stile diva.',
    accent: '#FF1476',
  },
  {
    id: 'tattoo-flash-ribelli',
    label: 'Tattoo Flash & Simboli Ribelli',
    shortLabel: 'Tattoo Flash',
    targetCount: 50,
    description: 'Rondini, pantere, serpenti su cuori, ancore old-school e falene.',
    accent: '#DC2626',
  },
  {
    id: 'anni-60-proibizionismo',
    label: "Anni '60 & Proibizionismo Pop",
    shortLabel: "Anni '60",
    targetCount: 50,
    description: 'Fiaschette speakeasy, coppe vintage, jazz sax, vinili 45 giri e scooter.',
    accent: '#B45309',
  },
  {
    id: 'street-food-notte',
    label: 'Street Food, Bar & Notte Ribelle',
    shortLabel: 'Street & Bar',
    targetCount: 50,
    description: 'Pizza al volo, smash burger, cocktail martini, boba e pinte notturne.',
    accent: '#FF5722',
  },
  {
    id: 'baddie-hustle-packaging',
    label: 'Baddie & Hustle Boss (Packaging & E-commerce)',
    shortLabel: 'Baddie Pack',
    targetCount: 50,
    description: 'Etichette spedizione, sigilli ceralacca, scontrini VIP e shopper.',
    accent: '#9333EA',
  },
  {
    id: 'baddie-hustle-ita',
    label: 'Baddie & Hustle Boss - Edizione ITA',
    shortLabel: 'Baddie ITA',
    targetCount: 50,
    description: 'Motti italiani diretti per pacchi, boutique, regali e ordini e-commerce.',
    accent: '#16A34A',
  },
  {
    id: 'kpop-stage-pop',
    label: 'K-Pop & Stage Pop',
    shortLabel: 'K-Pop Stage',
    targetCount: 50,
    description: 'Lightstick luminosi, photocard olografiche, microfoni e boombox da palco.',
    accent: '#7C3AED',
  },
  {
    id: 'beauty-selfcare-baddie',
    label: 'Beauty, Self-Care & Baddie Aesthetic',
    shortLabel: 'Beauty & Spa',
    targetCount: 50,
    description: 'Sieri viso, gua sha in quarzo, specchietti a cuore e routine relax.',
    accent: '#EC4899',
  },
  {
    id: 'coffee-bakery-street-food',
    label: 'Coffee Shop, Bakery & Street Food',
    shortLabel: 'Coffee & Bakery',
    targetCount: 50,
    description:
      "Grafiche per bar, pasticcerie, food truck, bicchieri d'asporto, scatole per dolci, menu e adesivi per clienti.",
    accent: '#F59E0B',
  },
  {
    id: 'packaging-small-business-badges',
    label: 'Packaging & Small Business Badges',
    shortLabel: 'Small Biz Pack',
    targetCount: 50,
    description:
      'Grafiche per la community Small Business TikTok, Pack an order with me, Vinted, Etsy, Ko-fi e TikTok Shop: sigilli per buste, biglietti grazie, etichette Fragile e pacchi Instagrammabili.',
    accent: '#FF1476',
  },
  {
    id: 'crafting-handmade-sewing',
    label: 'Crafting, Handmade & Sewing Studio',
    shortLabel: 'Craft & Sewing',
    targetCount: 50,
    description:
      'Grafiche per artigiani, creativi, fai-da-te, Cricut, sublimazione, cucito, candele e ceramica: etichette prodotto, packaging, tazze, magliette e post sui gruppi social.',
    accent: '#9333EA',
  },
  {
    id: 'boss-babe-femme-creator',
    label: 'Boss Babe & Femme Creator Club',
    shortLabel: 'Creator Club',
    targetCount: 50,
    description:
      'Dedicata a imprenditrici digitali, creator, freelance, coach e piccoli brand tra Tattoo Flash e Retro Pop Y2K: per laptop, borracce, agendine, copertine ebook, storie Instagram, miniature YouTube e biglietti nei pacchi.',
    accent: '#E11D48',
  },
  {
    id: 'booktok-dark-romance',
    label: 'BookTok & Dark Romance Reader',
    shortLabel: 'BookTok',
    targetCount: 50,
    description:
      'Dedicata alla community BookTok, lettori dark romance, cover di e-reader Kindle e Kobo, diari di lettura, segnalibri e pacchetti per bookshop indipendenti.',
    accent: '#9F1239',
  },
  {
    id: 'mental-health-adhd-club',
    label: 'Mental Health, ADHD & Overthinking Club',
    shortLabel: 'Overthinking',
    targetCount: 50,
    description:
      'Dedicata ad adesivi terapeutici e autoironici per diari/journaling, borracce, laptop e post di creator su salute mentale, ansia quotidiana, ADHD, burnout e benessere psicologico.',
    accent: '#0EA5E9',
  },
  {
    id: 'festive-holiday-2027',
    label: 'Festive, Holiday Gift & New Year 2027',
    shortLabel: 'Holiday & 2027',
    targetCount: 50,
    description:
      'Dedicata a regali, packaging natalizio e festivo, chiudipacco, biglietti, storie social, regali handmade, print-on-demand e grafiche per il Nuovo Anno 2027.',
    accent: '#E11D48',
  },
  {
    id: 'clean-tok-cozy-home',
    label: 'CleanTok & Cozy Home Aesthetic',
    shortLabel: 'CleanTok Home',
    targetCount: 50,
    description:
      'Dedicata al trend CleanTok, organizzazione casa, etichette personalizzate per barattoli e flaconi detersivo, copertine per video Clean With Me e gadget per home organizer.',
    accent: '#06B6D4',
  },
  {
    id: 'birthday-party-pop',
    label: 'Birthday, Party & Celebration Pop',
    shortLabel: 'Birthday & Party',
    targetCount: 50,
    description:
      'Dedicata a compleanni, feste, brindisi, torte, palloncini, coriandoli, badge celebrativi, biglietti, inviti, storie social, adesivi e regali.',
    accent: '#FF1476',
  },
];

export const ALL_STICKERS: StickerItem[] = [
  ...ANTI_VALENTINE_HEARTBREAKER_STICKERS,
  ...WESTERN_STICKERS,
  ...RETRO_Y2K_STICKERS,
  ...CHECKERBOARD_ANIMALIER_STICKERS,
  ...SNACK_DRINK_STICKERS,
  ...COFFEE_BAKERY_STREET_FOOD_STICKERS,
  ...COFFEE_BAKERY_EXTRA_39,
  ...PACKAGING_SMALL_BUSINESS_STICKERS,
  ...CRAFTING_HANDMADE_SEWING_STICKERS,
  ...BOSS_BABE_CREATOR_CLUB_STICKERS,
  ...BOOKTOK_DARK_ROMANCE_STICKERS,
  ...MENTAL_HEALTH_ADHD_STICKERS,
  ...FESTIVE_HOLIDAY_2027_STICKERS,
  ...CLEAN_TOK_COZY_HOME_STICKERS,
  ...BIRTHDAY_PARTY_POP_STICKERS,
  ...FIGURE_FEMMINILI_POP_STICKERS,
  ...TATTOO_FLASH_RIBELLI_STICKERS,
  ...ANNI_60_PROIBIZIONISMO_STICKERS,
  ...STREET_FOOD_NOTTE_STICKERS,
  ...BADDIE_PACKAGING_STICKERS,
  ...BADDIE_ITA_STICKERS,
  ...KPOP_STAGE_POP_STICKERS,
  ...BEAUTY_SELFCARE_STICKERS,
];

export const FEATURED_STICKERS: StickerItem[] = ALL_STICKERS.filter((s) => s.featured);

export function getCategoryMeta(id: StickerCategory): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
