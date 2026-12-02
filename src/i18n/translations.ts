import type { StickerCategory, StickerItem } from '../types/sticker';
import { SUBJECTS_EN_A, type SubjectTranslation } from './subjectsEnA';
import { SUBJECTS_EN_B } from './subjectsEnB';

export type Language = 'it' | 'en';

export interface CategoryTranslation {
  label: string;
  shortLabel: string;
  description: string;
}

export const CATEGORY_TRANSLATIONS: Record<
  Language,
  Record<StickerCategory, CategoryTranslation>
> = {
  it: {
    'anti-valentine': {
      label: 'Anti-Valentine & Heartbreaker',
      shortLabel: 'Anti-Valentine',
      description: 'Cuori spezzati, fiamme pop, caramelle sarcastiche e sticker ribelli.',
    },
    western: {
      label: 'Western & Cowgirl/Cowboy',
      shortLabel: 'Western',
      description: 'Stivali cowgirl, cactus disco, lazi dorati e stelle da sceriffo.',
    },
    'retro-y2k': {
      label: 'Retro Pop & Y2K',
      shortLabel: 'Retro Y2K',
      description: 'Flip phone, smiley acidi, CD olografici, monitor CRT e farfalle 2000.',
    },
    'checkerboard-animalier': {
      label: 'Checkerboard & Animalier',
      shortLabel: 'Animalier',
      description: 'Scacchi optical, maculato ambra, zebra, tigre e cow-print.',
    },
    'snack-drink-ribelli': {
      label: 'Snack, Drink & Oggetti Ribelli',
      shortLabel: 'Snack & Drink',
      description: 'Lattine zero drammi, caffè & caos, patatine, accendini e spray.',
    },
    'figure-femminili-pop': {
      label: 'Figure Femminili Pop',
      shortLabel: 'Figure Pop',
      description: 'Icone femminili pop, occhiali cat-eye, tacchi, corone e stile diva.',
    },
    'tattoo-flash-ribelli': {
      label: 'Tattoo Flash & Simboli Ribelli',
      shortLabel: 'Tattoo Flash',
      description: 'Rondini, pantere, serpenti su cuori, ancore old-school e falene.',
    },
    'anni-60-proibizionismo': {
      label: "Anni '60 & Proibizionismo Pop",
      shortLabel: "Anni '60",
      description: 'Fiaschette speakeasy, coppe vintage, jazz sax, vinili 45 giri e scooter.',
    },
    'street-food-notte': {
      label: 'Street Food, Bar & Notte Ribelle',
      shortLabel: 'Street & Bar',
      description: 'Pizza al volo, smash burger, cocktail martini, boba e pinte notturne.',
    },
    'baddie-hustle-packaging': {
      label: 'Baddie & Hustle Boss (Packaging & E-commerce)',
      shortLabel: 'Baddie Pack',
      description: 'Etichette spedizione, sigilli ceralacca, scontrini VIP e shopper.',
    },
    'baddie-hustle-ita': {
      label: 'Baddie & Hustle Boss - Edizione ITA',
      shortLabel: 'Baddie ITA',
      description: 'Motti italiani diretti per pacchi, boutique, regali e ordini e-commerce.',
    },
    'kpop-stage-pop': {
      label: 'K-Pop & Stage Pop',
      shortLabel: 'K-Pop Stage',
      description: 'Lightstick luminosi, photocard olografiche, microfoni e boombox da palco.',
    },
    'beauty-selfcare-baddie': {
      label: 'Beauty, Self-Care & Baddie Aesthetic',
      shortLabel: 'Beauty & Spa',
      description: 'Sieri viso, gua sha in quarzo, specchietti a cuore e routine relax.',
    },
    'coffee-bakery-street-food': {
      label: 'Coffee Shop, Bakery & Street Food',
      shortLabel: 'Coffee & Bakery',
      description:
        "Grafiche per bar, pasticcerie, food truck, bicchieri d'asporto, scatole per dolci, menu e adesivi per clienti.",
    },
    'packaging-small-business-badges': {
      label: 'Packaging & Small Business Badges',
      shortLabel: 'Small Biz Pack',
      description:
        'Grafiche per la community Small Business TikTok, Pack an order with me, Vinted, Etsy, Ko-fi e TikTok Shop: sigilli per buste, biglietti grazie, etichette Fragile e pacchi Instagrammabili.',
    },
    'crafting-handmade-sewing': {
      label: 'Crafting, Handmade & Sewing Studio',
      shortLabel: 'Craft & Sewing',
      description:
        'Dedicata ad artigiani, creativi e appassionati di fai-da-te, Cricut, sublimazione, cucito, candele e ceramica: perfetta per etichette prodotto, packaging, tazze, magliette e post sui gruppi social.',
    },
    'boss-babe-femme-creator': {
      label: 'Boss Babe & Femme Creator Club',
      shortLabel: 'Creator Club',
      description:
        'Dedicata a imprenditrici digitali, creator, freelance, coach e piccoli brand tra Tattoo Flash e Retro Pop Y2K: perfetta per laptop, borracce, agendine, copertine ebook, storie Instagram, miniature YouTube e biglietti nei pacchi.',
    },
    'booktok-dark-romance': {
      label: 'BookTok & Dark Romance Reader',
      shortLabel: 'BookTok',
      description:
        'Dedicata alla community BookTok, lettori dark romance, cover di e-reader Kindle e Kobo, diari di lettura, segnalibri e pacchetti per bookshop indipendenti.',
    },
    'mental-health-adhd-club': {
      label: 'Mental Health, ADHD & Overthinking Club',
      shortLabel: 'Overthinking',
      description:
        'Dedicata ad adesivi terapeutici e autoironici per diari/journaling, borracce, laptop e post di creator su salute mentale, ansia quotidiana, ADHD, burnout e benessere psicologico.',
    },
    'festive-holiday-2027': {
      label: 'Festive, Holiday Gift & New Year 2027',
      shortLabel: 'Holiday & 2027',
      description:
        'Dedicata a regali, packaging natalizio e festivo, chiudipacco, biglietti, storie social, regali handmade, print-on-demand e clip celebrative per il Nuovo Anno 2027.',
    },
    'clean-tok-cozy-home': {
      label: 'CleanTok & Cozy Home Aesthetic',
      shortLabel: 'CleanTok Home',
      description:
        'Dedicata al trend CleanTok, organizzazione casa, etichette personalizzate per barattoli e flaconi detersivo, copertine per video Clean With Me e gadget per home organizer.',
    },
    'birthday-party-pop': {
      label: 'Birthday, Party & Celebration Pop',
      shortLabel: 'Birthday & Party',
      description:
        'Dedicata a compleanni, feste, brindisi, torte, palloncini, coriandoli, badge celebrativi, biglietti, inviti, storie social, adesivi e regali.',
    },
  },
  en: {
    'anti-valentine': {
      label: 'Anti-Valentine & Heartbreaker',
      shortLabel: 'Anti-Valentine',
      description: 'Broken hearts, pop flames, sarcastic candy hearts and rebel stickers.',
    },
    western: {
      label: 'Western & Cowgirl/Cowboy',
      shortLabel: 'Western',
      description: 'Cowgirl boots, disco cactus, golden lassos and sheriff stars.',
    },
    'retro-y2k': {
      label: 'Retro Pop & Y2K',
      shortLabel: 'Retro Y2K',
      description: 'Flip phones, acid smileys, holo CDs, CRT monitors and 2000s butterflies.',
    },
    'checkerboard-animalier': {
      label: 'Checkerboard & Animalier',
      shortLabel: 'Animalier',
      description: 'Optical checkerboards, amber leopard, zebra, tiger and cow-print.',
    },
    'snack-drink-ribelli': {
      label: 'Snack, Drink & Rebel Objects',
      shortLabel: 'Snack & Drink',
      description: 'Zero-drama soda cans, coffee & chaos mugs, fries, lighters and spray.',
    },
    'figure-femminili-pop': {
      label: 'Pop Female Figures',
      shortLabel: 'Pop Figures',
      description: 'Pop diva icons, cat-eye shades, stilettos, crowns and runway flair.',
    },
    'tattoo-flash-ribelli': {
      label: 'Tattoo Flash & Rebel Symbols',
      shortLabel: 'Tattoo Flash',
      description: 'Traditional swallows, panthers, coiled snakes, anchors and moths.',
    },
    'anni-60-proibizionismo': {
      label: "60s & Pop Prohibition",
      shortLabel: "60s Pop",
      description: 'Speakeasy flasks, coupe glasses, jazz sax, 45rpm vinyls and scooters.',
    },
    'street-food-notte': {
      label: 'Street Food, Bar & Rebel Nightlife',
      shortLabel: 'Street & Bar',
      description: 'Late-night pizza, smash burgers, olive martinis, boba cups and pints.',
    },
    'baddie-hustle-packaging': {
      label: 'Baddie & Hustle Boss (Packaging & E-commerce)',
      shortLabel: 'Baddie Pack',
      description: 'Shipping labels, wax seals, VIP paid receipts and boutique totes.',
    },
    'baddie-hustle-ita': {
      label: 'Baddie & Hustle Boss - Italian Edition',
      shortLabel: 'Baddie ITA',
      description: 'Bold Italian slogans for parcels, boutiques, gifts and e-commerce.',
    },
    'kpop-stage-pop': {
      label: 'K-Pop & Stage Pop',
      shortLabel: 'K-Pop Stage',
      description: 'Glowing lightsticks, holo photocards, stage mics and concert boomboxes.',
    },
    'beauty-selfcare-baddie': {
      label: 'Beauty, Self-Care & Baddie Aesthetic',
      shortLabel: 'Beauty & Spa',
      description: 'Glow serums, jade gua sha, heart mirrors and self-care rituals.',
    },
    'coffee-bakery-street-food': {
      label: 'Coffee Shop, Bakery & Street Food',
      shortLabel: 'Coffee & Bakery',
      description:
        'Graphics for coffee shops, bakeries, food trucks, takeaway cups, pastry boxes, menus and customer stickers.',
    },
    'packaging-small-business-badges': {
      label: 'Packaging & Small Business Badges',
      shortLabel: 'Small Biz Pack',
      description:
        'Made for the Small Business TikTok community, Pack an Order With Me, Vinted, Etsy, Ko-fi and TikTok Shop: envelope seals, thank-you cards, Fragile labels and Instagrammable parcels.',
    },
    'crafting-handmade-sewing': {
      label: 'Crafting, Handmade & Sewing Studio',
      shortLabel: 'Craft & Sewing',
      description:
        'Built for makers, crafters, DIY fans, Cricut, sublimation, sewing, candles and pottery: ideal for product labels, packaging, mugs, tees and craft social group posts.',
    },
    'boss-babe-femme-creator': {
      label: 'Boss Babe & Femme Creator Club',
      shortLabel: 'Creator Club',
      description:
        'Made for digital entrepreneurs, women creators, freelancers, coaches and indie brands mixing Tattoo Flash and Retro Pop Y2K attitude: ideal for laptops, water bottles, planners, ebook covers, Instagram Stories, YouTube thumbnails and parcel thank-you cards.',
    },
    'booktok-dark-romance': {
      label: 'BookTok & Dark Romance Reader',
      shortLabel: 'BookTok',
      description:
        'Crafted for the BookTok community, dark romance readers, Kindle and Kobo e-reader covers, reading journals, bookmarks and indie bookshop parcels.',
    },
    'mental-health-adhd-club': {
      label: 'Mental Health, ADHD & Overthinking Club',
      shortLabel: 'Overthinking',
      description:
        'Made for therapeutic and witty self-deprecating stickers on journals, water bottles, laptops and creator posts covering mental health, daily anxiety, ADHD, burnout and wellbeing.',
    },
    'festive-holiday-2027': {
      label: 'Festive, Holiday Gift & New Year 2027',
      shortLabel: 'Holiday & 2027',
      description:
        'Crafted for holiday gifting, festive & Christmas packaging, gift seals, greeting cards, social stories, handmade gifts, print-on-demand and New Year 2027 celebration graphics.',
    },
    'clean-tok-cozy-home': {
      label: 'CleanTok & Cozy Home Aesthetic',
      shortLabel: 'CleanTok Home',
      description:
        'Made for the CleanTok trend, home organization, custom pantry jar and detergent bottle labels, Clean With Me video covers, and home organizer merch.',
    },
    'birthday-party-pop': {
      label: 'Birthday, Party & Celebration Pop',
      shortLabel: 'Birthday & Party',
      description:
        'Crafted for birthdays, parties, toasts, cakes, balloons, confetti, celebratory badges, greeting cards, invites, social stories, stickers and gifts.',
    },
  },
};

export const UI_TEXT = {
  it: {
    nav: {
      catalog: 'Catalogo',
      collections: 'Collezioni',
      specs: 'Specifiche',
      exportPack: 'Esporta Pack',
      pack: 'Raccolta',
      langSwitchAria: 'Seleziona lingua',
    },
    hero: {
      title: '905 clip art pop 3000×3000 pronte per Canva e stampa.',
      lead: 'Ventidue collezioni complete con 905 soggetti originali in formato quadrato 1:1 PNG trasparente a 3000×3000 px. Scarica singole grafiche, prompt testuali (.TXT) o esporta e importa il catalogo JSON.',
      ctaExplore: 'Esplora tutti i {count} soggetti',
      ctaTxt: 'Scarica Prompt (.TXT)',
      ctaPack: 'Raccolta',
      prevArtwork: 'Grafica precedente',
      nextArtwork: 'Grafica successiva',
      dieCutLabel: 'Fustella',
      on: 'Attiva',
      off: 'Off',
      generating: 'Generazione...',
      downloadPng3000: 'Scarica PNG 3000px',
    },
    metrics: {
      subjects: 'Soggetti totali bilingui IT/EN',
      categories: 'Categorie tematiche complete',
      format: 'Formato 1:1 PNG trasparente',
      canvaTitle: 'Pronto Canva',
      canva: 'PNG alfa + SVG pulito + TXT/JSON',
    },
    collections: {
      heading: 'Tutte le 22 categorie del catalogo',
      subheading:
        '5 serie da 11 grafiche e 17 serie espanse da 50 soggetti ciascuna (905 clip art totali).',
    },
    catalog: {
      searchPlaceholder: 'Cerca tra i 905 soggetti per nome, motto o tag...',
      searchAria: 'Cerca nel catalogo',
      clearSearch: 'Cancella ricerca',
      downloadTxt: 'Scarica Prompt (.TXT)',
      exportJson: 'Esporta JSON',
      importJson: 'Importa JSON',
      resetCatalog: 'Ripristina 905',
      allCategories: 'Tutte',
      backdropLabel: 'Sfondo:',
      backdrops: {
        alpha: 'Alfa',
        'alpha-dark': 'Scuro',
        white: 'Carta',
        black: 'Nero',
        pink: 'Rosa',
      },
      dieCutLabel: 'Fustella:',
      dieCuts: {
        none: 'Nessuno',
        thin: 'Sottile',
        classic: 'Classico',
        bold: 'Spesso',
      },
      subjectsCount: '{count} soggetti',
      selectPage: 'Seleziona pagina ({count})',
      deselectPage: 'Deseleziona pagina',
      emptyTitle: 'Nessuna clip art trovata per “{query}”',
      emptyHint: 'Prova a cambiare parola chiave o visualizza tutte le 22 categorie.',
      resetFilters: 'Ripristina filtri',
      showingAll: 'Visualizzati tutti i {total} soggetti',
      pageStatus: 'Pagina {page} di {totalPages} · Soggetti {from}–{to} di {total}',
      prev: 'Precedente',
      next: 'Successiva',
      showAllBtn: 'Mostra tutti ({total})',
      backTo50Btn: 'Torna a 50 per pagina',
      importSuccess: 'Importati {count} soggetti dal file "{file}".',
      importError: 'Errore durante la lettura del file JSON.',
      resetSuccess: 'Catalogo ripristinato ai {count} soggetti originali.',
    },
    card: {
      customize: 'Personalizza',
      exporting: 'Esporto...',
      png3000: 'PNG 3000',
      openPreviewAria: 'Apri anteprima e personalizzazione per {name}',
      selectAria: 'Seleziona {name}',
      removeAria: 'Rimuovi {name} dalla raccolta',
    },
    inspector: {
      closeAria: 'Chiudi anteprima',
      backdrops: {
        alpha: 'Alfa',
        'alpha-dark': 'Scuro',
        white: 'Bianco',
        pink: 'Rosa',
      },
      promptLabel: 'Prompt soggetto:',
      paletteLabel: 'Palette:',
      specsReadout: 'Formato 1:1 · Compatibile Canva · 300 DPI',
      dieCutLabel: 'Bordo Fustella Sticker (Die-Cut)',
      dieCuts: {
        none: 'Nessuno',
        thin: 'Sottile',
        classic: 'Classico',
        bold: 'Spesso',
      },
      shadowLabel: 'Ombra Portata',
      shadows: {
        none: 'Nessuna',
        soft: 'Morbida',
        brutal: 'Offset Pop',
      },
      marginLabel: 'Margine di Sicurezza',
      margins: {
        compact: 'Compatto',
        standard: 'Standard',
        wide: 'Ampio',
      },
      bgModeLabel: 'Sfondo del File Esportato',
      bgModes: {
        transparent: 'Trasparente',
        white: 'Bianco',
        black: 'Nero',
        pink: 'Rosa Pop',
      },
      resolutionLabel: 'Risoluzione Output PNG (1:1)',
      generatingPng: 'Generazione PNG in corso...',
      downloadPngSize: 'Scarica PNG {size}×{size} px',
      svgCanva: 'SVG Canva',
      promptTxt: 'Prompt .TXT',
      inPack: 'Nel Pack',
      addToPack: 'Aggiungi',
    },
    drawer: {
      title: 'Raccolta Esportazione',
      subtitle: '{count} grafiche selezionate · PNG 1:1 trasparente',
      closeAria: 'Chiudi raccolta',
      emptyTitle: 'Nessuna clip art nella raccolta',
      emptyHint:
        'Seleziona una o più grafiche dal catalogo per scaricarle insieme in ZIP, TXT o JSON.',
      removeAria: 'Rimuovi {name}',
      dieCutLabel: 'Bordo Die-Cut',
      dieCuts: {
        none: 'Senza bordo',
        thin: 'Sottile',
        classic: 'Classico sticker',
        bold: 'Spesso',
      },
      resolutionLabel: 'Risoluzione PNG',
      renderingProgress: 'Rendering PNG 3000px...',
      downloadTxt: 'Scarica Prompt (.TXT)',
      exportJson: 'Esporta JSON',
      clear: 'Svuota',
      processing: 'Elaborazione {current}/{total}...',
      exportZip: 'Esporta ZIP ({count})',
      zipError: 'Si è verificato un errore durante la creazione del pacchetto ZIP.',
    },
    specs: {
      heading: 'Specifiche tecniche e compatibilità Canva',
      subheading:
        'Ogni clip art viene esportata in formato quadrato 1:1 a 3000×3000 pixel reali con canale alfa puro.',
      cards: [
        {
          title: 'PNG Trasparente per Canva',
          body: 'Dimensioni esatte 3000×3000 px su sfondo trasparente sRGB, pronte per il caricamento diretto su Canva, Cricut, Etsy e Print-on-Demand senza perdita di qualità.',
        },
        {
          title: 'Scritte 100% in Italiano e Inglese',
          body: 'Tutti i titoli, i motti grafici, le etichette packaging e i prompt esportabili (.TXT e .JSON) supportano la doppia lingua italiano e inglese per merch, adesivi e brand locali e internazionali.',
        },
        {
          title: 'Esporta e Importa Catalogo',
          body: 'Scarica l’elenco completo dei prompt in formato .TXT, esporta la struttura completa in .JSON o importa nuove collezioni personalizzate.',
        },
      ],
    },
    footer: {
      brand: 'StickerPop 3000 — {count} Clip Art PNG 3000×3000 · 22 Categorie',
      catalog: 'Catalogo ({count})',
      collections: '22 Collezioni',
      specs: 'Specifiche',
    },
  },
  en: {
    nav: {
      catalog: 'Catalog',
      collections: 'Collections',
      specs: 'Specs',
      exportPack: 'Export Pack',
      pack: 'Pack',
      langSwitchAria: 'Select language',
    },
    hero: {
      title: '905 pop clip arts 3000×3000 ready for Canva & print.',
      lead: 'Twenty-two complete collections with 905 original subjects in 1:1 square transparent PNG at 3000×3000 px. Download individual graphics, text prompts (.TXT), or export and import the full JSON catalog.',
      ctaExplore: 'Explore all {count} subjects',
      ctaTxt: 'Download Prompts (.TXT)',
      ctaPack: 'Pack',
      prevArtwork: 'Previous artwork',
      nextArtwork: 'Next artwork',
      dieCutLabel: 'Die-Cut',
      on: 'On',
      off: 'Off',
      generating: 'Generating...',
      downloadPng3000: 'Download 3000px PNG',
    },
    metrics: {
      subjects: 'Total bilingual IT/EN subjects',
      categories: 'Complete themed categories',
      format: '1:1 Transparent PNG format',
      canvaTitle: 'Canva Ready',
      canva: 'Alpha PNG + Clean SVG + TXT/JSON',
    },
    collections: {
      heading: 'All 22 catalog categories',
      subheading:
        '5 series of 11 artworks and 17 expanded series of 50 subjects each (905 clip arts total).',
    },
    catalog: {
      searchPlaceholder: 'Search 905 subjects by name, motto, or tag...',
      searchAria: 'Search catalog',
      clearSearch: 'Clear search',
      downloadTxt: 'Download Prompts (.TXT)',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      resetCatalog: 'Reset 905',
      allCategories: 'All',
      backdropLabel: 'Backdrop:',
      backdrops: {
        alpha: 'Alpha',
        'alpha-dark': 'Dark',
        white: 'Paper',
        black: 'Black',
        pink: 'Pink',
      },
      dieCutLabel: 'Die-Cut:',
      dieCuts: {
        none: 'None',
        thin: 'Thin',
        classic: 'Classic',
        bold: 'Bold',
      },
      subjectsCount: '{count} subjects',
      selectPage: 'Select page ({count})',
      deselectPage: 'Deselect page',
      emptyTitle: 'No clip art found for “{query}”',
      emptyHint: 'Try a different keyword or browse all 22 categories.',
      resetFilters: 'Reset filters',
      showingAll: 'Showing all {total} subjects',
      pageStatus: 'Page {page} of {totalPages} · Subjects {from}–{to} of {total}',
      prev: 'Previous',
      next: 'Next',
      showAllBtn: 'Show all ({total})',
      backTo50Btn: 'Back to 50 per page',
      importSuccess: 'Imported {count} subjects from "{file}".',
      importError: 'Error reading the JSON file.',
      resetSuccess: 'Catalog restored to the original {count} subjects.',
    },
    card: {
      customize: 'Customize',
      exporting: 'Exporting...',
      png3000: 'PNG 3000',
      openPreviewAria: 'Open preview and customization for {name}',
      selectAria: 'Select {name}',
      removeAria: 'Remove {name} from pack',
    },
    inspector: {
      closeAria: 'Close preview',
      backdrops: {
        alpha: 'Alpha',
        'alpha-dark': 'Dark',
        white: 'White',
        pink: 'Pink',
      },
      promptLabel: 'Subject prompt:',
      paletteLabel: 'Palette:',
      specsReadout: '1:1 Format · Canva Ready · 300 DPI',
      dieCutLabel: 'Sticker Die-Cut Border',
      dieCuts: {
        none: 'None',
        thin: 'Thin',
        classic: 'Classic',
        bold: 'Bold',
      },
      shadowLabel: 'Drop Shadow',
      shadows: {
        none: 'None',
        soft: 'Soft',
        brutal: 'Pop Offset',
      },
      marginLabel: 'Safe Margin',
      margins: {
        compact: 'Compact',
        standard: 'Standard',
        wide: 'Wide',
      },
      bgModeLabel: 'Exported File Background',
      bgModes: {
        transparent: 'Transparent',
        white: 'White',
        black: 'Black',
        pink: 'Hot Pink',
      },
      resolutionLabel: 'PNG Output Resolution (1:1)',
      generatingPng: 'Generating PNG...',
      downloadPngSize: 'Download {size}×{size} px PNG',
      svgCanva: 'Canva SVG',
      promptTxt: 'Prompt .TXT',
      inPack: 'In Pack',
      addToPack: 'Add',
    },
    drawer: {
      title: 'Export Pack',
      subtitle: '{count} selected graphics · 1:1 transparent PNG',
      closeAria: 'Close pack drawer',
      emptyTitle: 'No clip art in your pack',
      emptyHint:
        'Select one or more graphics from the catalog to export them as ZIP, TXT, or JSON.',
      removeAria: 'Remove {name}',
      dieCutLabel: 'Die-Cut Border',
      dieCuts: {
        none: 'No border',
        thin: 'Thin',
        classic: 'Classic sticker',
        bold: 'Bold',
      },
      resolutionLabel: 'PNG Resolution',
      renderingProgress: 'Rendering 3000px PNGs...',
      downloadTxt: 'Download Prompts (.TXT)',
      exportJson: 'Export JSON',
      clear: 'Clear',
      processing: 'Processing {current}/{total}...',
      exportZip: 'Export ZIP ({count})',
      zipError: 'An error occurred while creating the ZIP archive.',
    },
    specs: {
      heading: 'Technical specs & Canva compatibility',
      subheading:
        'Every clip art is exported in true 1:1 square 3000×3000 px resolution with a pure alpha channel.',
      cards: [
        {
          title: 'Transparent PNG for Canva',
          body: 'Exact 3000×3000 px dimensions on a transparent sRGB background, ready for direct upload to Canva, Cricut, Etsy, and Print-on-Demand.',
        },
        {
          title: '100% Italian & English Copy',
          body: 'All titles, graphic mottos, packaging labels, and exportable prompts (.TXT & .JSON) feature complete bilingual IT/EN support for merch, stickers, and global brands.',
        },
        {
          title: 'Export & Import Catalog',
          body: 'Download the full prompt list as .TXT, export the structured .JSON archive, or import custom collections in one click.',
        },
      ],
    },
    footer: {
      brand: 'StickerPop 3000 — {count} Clip Arts 3000×3000 PNG · 22 Categories',
      catalog: 'Catalog ({count})',
      collections: '22 Collections',
      specs: 'Specs',
    },
  },
} as const;

export function formatMsg(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
  );
}

export function getLocalizedCategory(
  id: StickerCategory,
  lang: Language,
): CategoryTranslation {
  return CATEGORY_TRANSLATIONS[lang][id];
}

export const SUBJECTS_EN: Record<string, SubjectTranslation> = {
  ...SUBJECTS_EN_A,
  ...SUBJECTS_EN_B,
};

export interface LocalizedStickerText {
  name: string;
  subtitle: string;
  prompt: string;
}

export function getLocalizedSticker(
  sticker: StickerItem,
  lang: Language,
): LocalizedStickerText {
  if (lang === 'it') {
    return {
      name: sticker.name,
      subtitle: sticker.subtitle,
      prompt: sticker.prompt,
    };
  }

  const entry = SUBJECTS_EN[sticker.id];
  const name = entry ? entry[0] : sticker.name;
  const subtitle = entry ? entry[1] : sticker.subtitle;
  const catLabel = getLocalizedCategory(sticker.category, 'en').label;
  const mottoClause = sticker.motto
    ? `, Italian sticker lettering "${sticker.motto}"`
    : '';
  const prompt = entry
    ? `1:1 vector clip art 3000x3000 px transparent PNG, Canva ready, ${catLabel} style, subject "${name}" (${subtitle})${mottoClause}, bold pop ink outline & die-cut contour`
    : sticker.prompt;

  return { name, subtitle, prompt };
}

