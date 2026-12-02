import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  type FrameType,
  type MotifId,
  type PatternType,
  renderCompositionSticker,
} from '../artworks/motifEngine';
import { StickerSvg } from '../components/StickerSvg';
import { CATEGORIES, getCategoryMeta } from '../data/catalog';
import {
  getLocalizedCategory,
  getLocalizedSticker,
  type Language,
} from '../i18n/translations';
import type {
  ExportOptions,
  StickerCategory,
  StickerExportJsonRecord,
  StickerItem,
} from '../types/sticker';

export function slugifyFilename(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildStickerSvgMarkup(
  sticker: StickerItem,
  options: ExportOptions,
  includeDimensions = true,
  canvaSafeSvg = false,
): string {
  const uid = `exp-${sticker.id}-${Date.now().toString(36)}`;
  const effectiveOptions: ExportOptions = canvaSafeSvg
    ? { ...options, dieCut: 'none', shadow: 'none' }
    : options;

  const svgMarkup = renderToStaticMarkup(
    createElement(StickerSvg, {
      sticker,
      dieCut: effectiveOptions.dieCut,
      shadow: effectiveOptions.shadow,
      margin: effectiveOptions.margin,
      bgMode: effectiveOptions.bgMode,
      exportSize: includeDimensions ? effectiveOptions.sizePx : undefined,
      uidOverride: uid,
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n${svgMarkup}`;
}

export async function rasterizeStickerToPngBlob(
  sticker: StickerItem,
  options: ExportOptions,
): Promise<Blob> {
  const svgString = buildStickerSvgMarkup(sticker, options, true, false);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Errore durante il rendering vettoriale'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = options.sizePx;
    canvas.height = options.sizePx;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contesto Canvas 2D non disponibile');
    }

    ctx.clearRect(0, 0, options.sizePx, options.sizePx);
    ctx.drawImage(img, 0, 0, options.sizePx, options.sizePx);

    const pngBlob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });

    if (!pngBlob) {
      throw new Error('Impossibile generare il file PNG');
    }

    return pngBlob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export async function downloadStickerPng(
  sticker: StickerItem,
  options: ExportOptions,
  lang: Language = 'it',
): Promise<void> {
  const blob = await rasterizeStickerToPngBlob(sticker, options);
  const localized = getLocalizedSticker(sticker, lang);
  const slug = slugifyFilename(`${sticker.code}-${localized.name}`);
  triggerBlobDownload(blob, `${slug}-${options.sizePx}x${options.sizePx}.png`);
}

export function downloadStickerSvg(
  sticker: StickerItem,
  options: ExportOptions,
  canvaSafe = true,
  lang: Language = 'it',
): void {
  const markup = buildStickerSvgMarkup(sticker, options, false, canvaSafe);
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const localized = getLocalizedSticker(sticker, lang);
  const slug = slugifyFilename(`${sticker.code}-${localized.name}`);
  triggerBlobDownload(blob, `${slug}${canvaSafe ? '-canva' : ''}.svg`);
}

// Scarica Prompt (.TXT)
export function downloadPromptsTxt(
  stickers: StickerItem[],
  filename = 'StickerPop3000-Prompt-Catalogo.txt',
  lang: Language = 'it',
): void {
  const isEn = lang === 'en';
  const header = [
    '====================================================================',
    isEn
      ? 'STICKERPOP 3000 — 1:1 CLIP ART PROMPT ARCHIVE (3000x3000 ALPHA PNG)'
      : 'STICKERPOP 3000 — ARCHIVIO PROMPT CLIP ART 1:1 (3000x3000 PNG ALFA)',
    isEn
      ? `Total exported subjects: ${stickers.length}`
      : `Totale soggetti esportati: ${stickers.length}`,
    isEn
      ? 'Canva Ready · 300 DPI Print · Italian Sticker Lettering'
      : 'Compatibile Canva · Stampa 300 DPI · Scritte in Italiano',
    '====================================================================',
    '',
  ].join('\n');

  const body = stickers
    .map((s) => {
      const cat = getLocalizedCategory(s.category, lang);
      const loc = getLocalizedSticker(s, lang);
      return [
        `[${s.code}] ${loc.name}`,
        `${isEn ? 'Description' : 'Descrizione'}: ${loc.subtitle}`,
        `${isEn ? 'Category' : 'Categoria'}: ${cat.label}`,
        `Motto IT: ${s.motto ?? '-'}`,
        `Palette: ${s.palette.join(', ')}`,
        `Prompt: ${loc.prompt}`,
        '--------------------------------------------------------------------',
      ].join('\n');
    })
    .join('\n\n');

  const blob = new Blob([`${header}${body}\n`], {
    type: 'text/plain;charset=utf-8',
  });
  triggerBlobDownload(blob, filename);
}

// Esporta JSON
export function exportCatalogJson(
  stickers: StickerItem[],
  filename = 'StickerPop3000-Catalogo.json',
  lang: Language = 'it',
): void {
  const records: StickerExportJsonRecord[] = stickers.map((s) => {
    const loc = getLocalizedSticker(s, lang);
    return {
      id: s.id,
      code: s.code,
      name: loc.name,
      subtitle: loc.subtitle,
      category: s.category,
      motto: s.motto,
      prompt: loc.prompt,
      tags: s.tags,
      palette: s.palette,
      motif: s.motif,
      frame: s.frame,
      pattern: s.pattern,
    };
  });

  const payload = {
    app: 'StickerPop 3000',
    format: '1:1',
    resolutionPx: 3000,
    transparentPng: true,
    canvaCompatible: true,
    artworkLanguage: 'it',
    uiLanguage: lang,
    totalSubjects: records.length,
    exportedAt: new Date().toISOString(),
    items: records,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerBlobDownload(blob, filename);
}

const VALID_CATEGORIES = new Set<StickerCategory>(CATEGORIES.map((c) => c.id));
const VALID_FRAMES = new Set<FrameType>(['none', 'badge', 'starburst', 'ticket', 'stamp', 'circle']);
const VALID_PATTERNS = new Set<PatternType>(['solid', 'checker', 'dots', 'stripes']);
const VALID_MOTIFS: MotifId[] = [
  'diva-glasses',
  'stiletto',
  'queen-crown',
  'diva-lips',
  'handbag-pop',
  'swallow-tattoo',
  'panther-head',
  'snake-heart',
  'anchor-rose',
  'skull-moth',
  'speakeasy-flask',
  'coupe-glass',
  'jazz-sax',
  'vinyl-45',
  'scooter-pop',
  'neon-pizza',
  'smash-burger',
  'cocktail-martini',
  'boba-cup',
  'beer-mug',
  'parcel-box',
  'barcode-tag',
  'tote-boss',
  'wax-seal',
  'receipt-paid',
  'lightstick',
  'mic-stage',
  'photocard',
  'boombox',
  'serum-dropper',
  'gua-sha',
  'mirror-compact',
  'espresso-cup',
  'iced-coffee',
  'cupcake-pop',
  'pastry-box',
  'croissant-bakery',
  'food-truck',
  'macaron-stack',
  'pancake-stack',
  'coffee-bean-bag',
  'donut-pop',
  'thank-you-card',
  'fragile-label',
  'envelope-seal',
  'pack-order-box',
  'tailor-shears',
  'thread-spool',
  'scented-candle',
  'pottery-mug',
  'cricut-blade',
  'knitting-yarn',
  'rebel-laptop',
  'tattoo-flame-heart',
  'creator-bottle',
  'tattoo-planner',
  'creator-headphones',
  'boss-crown-dagger',
  'flaming-books',
  'dagger-heart',
  'skull-tea-mug',
  'bookmark-ribbon',
  'antique-key',
  'padlocked-book',
  'cartoon-brain',
  'low-battery',
  'heart-bandaid',
  'happy-pill',
  'storm-rainbow',
  'gold-medal',
  'gift-box-bow',
  'bauble-ornament',
  'cocoa-marshmallows',
  'champagne-pop',
  'firework-2027',
  'countdown-clock',
  'spray-bottle',
  'rubber-gloves',
  'retro-vacuum',
  'soap-bubbles',
  'laundry-basket',
  'pantry-jar',
  'birthday-cake',
  'party-balloons',
  'party-popper',
  'disco-ball',
  'party-hat',
  'pinata-star',
];

// Importa JSON
export function parseImportedCatalogJson(
  rawText: string,
  existingById: Map<string, StickerItem>,
  lang: Language = 'it',
): StickerItem[] {
  const parsed: unknown = JSON.parse(rawText);
  const rawList: unknown[] = Array.isArray(parsed)
    ? parsed
    : typeof parsed === 'object' &&
      parsed !== null &&
      Array.isArray((parsed as { items?: unknown[] }).items)
    ? (parsed as { items: unknown[] }).items
    : [];

  if (rawList.length === 0) {
    throw new Error(
      lang === 'en'
        ? 'The JSON file contains no valid items.'
        : 'Il file JSON non contiene alcun elemento valido.',
    );
  }

  const imported: StickerItem[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const rec = rawList[i] as Partial<StickerExportJsonRecord>;
    if (!rec || typeof rec !== 'object' || !rec.name) {
      continue;
    }

    const id = typeof rec.id === 'string' && rec.id.trim() ? rec.id.trim() : `imp-${Date.now()}-${i}`;
    const existing = existingById.get(id);
    const category: StickerCategory =
      rec.category && VALID_CATEGORIES.has(rec.category)
        ? rec.category
        : existing?.category ?? 'baddie-hustle-ita';
    const motto =
      typeof rec.motto === 'string' && rec.motto.trim()
        ? rec.motto.trim()
        : rec.name.toUpperCase();
    const palette =
      Array.isArray(rec.palette) && rec.palette.length >= 2
        ? rec.palette.map(String)
        : existing?.palette ?? ['#FF1476', '#FFD400', '#00E5FF'];
    const motif: MotifId =
      rec.motif && VALID_MOTIFS.includes(rec.motif as MotifId)
        ? (rec.motif as MotifId)
        : (existing?.motif as MotifId) ?? VALID_MOTIFS[i % VALID_MOTIFS.length];
    const frame: FrameType =
      rec.frame && VALID_FRAMES.has(rec.frame) ? rec.frame : existing?.frame ?? 'circle';
    const pattern: PatternType =
      rec.pattern && VALID_PATTERNS.has(rec.pattern)
        ? rec.pattern
        : existing?.pattern ?? 'solid';

    const renderFn =
      existing && !rec.motif && !rec.frame && !rec.motto
        ? existing.render
        : (uid: string) =>
            renderCompositionSticker({
              uid,
              motif,
              frame,
              pattern,
              motto,
              palette,
            });

    imported.push({
      id,
      code: typeof rec.code === 'string' && rec.code.trim() ? rec.code.trim() : `IMP-${i + 1}`,
      name: String(rec.name),
      subtitle:
        typeof rec.subtitle === 'string' && rec.subtitle.trim()
          ? rec.subtitle
          : `${getCategoryMeta(category).label} · Motto "${motto}"`,
      category,
      motto,
      prompt:
        typeof rec.prompt === 'string' && rec.prompt.trim()
          ? rec.prompt
          : `Clip art 1:1 3000x3000 PNG trasparente compatibile Canva, "${rec.name}" (${motto})`,
      tags: Array.isArray(rec.tags)
        ? rec.tags.map(String)
        : [category, motto.toLowerCase()],
      palette,
      motif,
      frame,
      pattern,
      featured: existing?.featured,
      render: renderFn,
    });
  }

  if (imported.length === 0) {
    throw new Error(
      lang === 'en'
        ? 'No valid subjects found in the JSON file.'
        : 'Nessun soggetto valido trovato nel file JSON.',
    );
  }

  return imported;
}

// Pure TypeScript STORE-mode ZIP builder for instant client-side PNG packs
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function buildZipArchive(
  entries: Array<{ filename: string; data: Uint8Array }>,
): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.filename);
    const data = entry.data;
    const crc = crc32(data);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, data);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => new Uint8Array(u)),
    ...centralParts.map((u) => new Uint8Array(u)),
    new Uint8Array(eocd),
  ];

  return new Blob(blobParts, { type: 'application/zip' });
}
