import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileJson,
  FileText,
  Layers,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { BatchDrawer } from './components/BatchDrawer';
import { Header } from './components/Header';
import { InspectorModal } from './components/InspectorModal';
import { getBackdropClass, StickerCard } from './components/StickerCard';
import { StickerSvg } from './components/StickerSvg';
import { ALL_STICKERS, CATEGORIES } from './data/catalog';
import {
  formatMsg,
  getLocalizedCategory,
  getLocalizedSticker,
  type Language,
  UI_TEXT,
} from './i18n/translations';
import type {
  DieCutThickness,
  PreviewBackdrop,
  StickerCategory,
  StickerItem,
} from './types/sticker';
import {
  downloadPromptsTxt,
  downloadStickerPng,
  exportCatalogJson,
  parseImportedCatalogJson,
} from './utils/exporter';

const PAGE_SIZE = 50;
const LANG_STORAGE_KEY = 'stickerpop-lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'it' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'it';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [catalogStickers, setCatalogStickers] = useState<StickerItem[]>(ALL_STICKERS);
  const [activeCategory, setActiveCategory] = useState<'all' | StickerCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [backdrop, setBackdrop] = useState<PreviewBackdrop>('alpha');
  const [dieCut, setDieCut] = useState<DieCutThickness>('classic');
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'avh-01',
    'ws-01',
    'y2k-01',
    'ca-01',
    'sd-01',
  ]);
  const [inspectedSticker, setInspectedSticker] = useState<StickerItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [exportingId, setExportingId] = useState<string | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroExporting, setHeroExporting] = useState(false);
  const [page, setPage] = useState(1);
  const [showAllPages, setShowAllPages] = useState(false);
  const [importNotice, setImportNotice] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const t = UI_TEXT[lang];

  const featuredList = useMemo(() => {
    const featured = catalogStickers.filter((s) => s.featured);
    return featured.length > 0 ? featured : catalogStickers.slice(0, 8);
  }, [catalogStickers]);

  const heroSticker =
    featuredList[heroIndex % featuredList.length] ?? catalogStickers[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<StickerCategory, number> = {
      'anti-valentine': 0,
      western: 0,
      'retro-y2k': 0,
      'checkerboard-animalier': 0,
      'snack-drink-ribelli': 0,
      'figure-femminili-pop': 0,
      'tattoo-flash-ribelli': 0,
      'anni-60-proibizionismo': 0,
      'street-food-notte': 0,
      'baddie-hustle-packaging': 0,
      'baddie-hustle-ita': 0,
      'kpop-stage-pop': 0,
      'beauty-selfcare-baddie': 0,
      'coffee-bakery-street-food': 0,
      'packaging-small-business-badges': 0,
      'crafting-handmade-sewing': 0,
      'boss-babe-femme-creator': 0,
      'booktok-dark-romance': 0,
      'mental-health-adhd-club': 0,
      'festive-holiday-2027': 0,
      'clean-tok-cozy-home': 0,
      'birthday-party-pop': 0,
    };
    for (const s of catalogStickers) {
      counts[s.category] += 1;
    }
    return counts;
  }, [catalogStickers]);

  const filteredStickers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogStickers.filter((sticker) => {
      if (activeCategory !== 'all' && sticker.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const enText = getLocalizedSticker(sticker, 'en');
      const catIt = getLocalizedCategory(sticker.category, 'it').label.toLowerCase();
      const catEn = getLocalizedCategory(sticker.category, 'en').label.toLowerCase();
      return (
        sticker.name.toLowerCase().includes(q) ||
        sticker.code.toLowerCase().includes(q) ||
        sticker.subtitle.toLowerCase().includes(q) ||
        enText.name.toLowerCase().includes(q) ||
        enText.subtitle.toLowerCase().includes(q) ||
        catIt.includes(q) ||
        catEn.includes(q) ||
        (sticker.motto?.toLowerCase().includes(q) ?? false) ||
        sticker.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [catalogStickers, activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredStickers.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleStickers = useMemo(() => {
    if (showAllPages || filteredStickers.length <= PAGE_SIZE) {
      return filteredStickers;
    }
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredStickers.slice(start, start + PAGE_SIZE);
  }, [filteredStickers, safePage, showAllPages]);

  const selectedStickers = useMemo(
    () => catalogStickers.filter((s) => selectedIds.includes(s.id)),
    [catalogStickers, selectedIds],
  );

  const handleCategoryChange = (cat: 'all' | StickerCategory) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectVisible = () => {
    const visibleIds = visibleStickers.map((s) => s.id);
    const allVisibleSelected =
      visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleQuickDownload = async (sticker: StickerItem) => {
    setExportingId(sticker.id);
    try {
      await downloadStickerPng(
        sticker,
        {
          dieCut,
          shadow: dieCut === 'none' ? 'none' : 'soft',
          margin: 'standard',
          bgMode: 'transparent',
          sizePx: 3000,
        },
        lang,
      );
    } finally {
      setExportingId(null);
    }
  };

  const handleHeroDownload = async () => {
    setHeroExporting(true);
    try {
      await downloadStickerPng(
        heroSticker,
        {
          dieCut,
          shadow: dieCut === 'none' ? 'none' : 'soft',
          margin: 'standard',
          bgMode: 'transparent',
          sizePx: 3000,
        },
        lang,
      );
    } finally {
      setHeroExporting(false);
    }
  };

  const handlePickCollection = (cat: StickerCategory) => {
    handleCategoryChange(cat);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImportJsonChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const existingMap = new Map(catalogStickers.map((s) => [s.id, s]));
      const imported = parseImportedCatalogJson(text, existingMap, lang);

      setCatalogStickers((prev) => {
        const merged = new Map(prev.map((item) => [item.id, item]));
        for (const item of imported) {
          merged.set(item.id, item);
        }
        return Array.from(merged.values());
      });
      setPage(1);
      setImportNotice({
        type: 'success',
        message: formatMsg(t.catalog.importSuccess, {
          count: imported.length,
          file: file.name,
        }),
      });
    } catch (err) {
      setImportNotice({
        type: 'error',
        message: err instanceof Error ? err.message : t.catalog.importError,
      });
    }
  };

  const handleResetCatalog = () => {
    setCatalogStickers(ALL_STICKERS);
    setActiveCategory('all');
    setSearchQuery('');
    setPage(1);
    setImportNotice({
      type: 'success',
      message: formatMsg(t.catalog.resetSuccess, { count: ALL_STICKERS.length }),
    });
  };

  const allVisibleSelected =
    visibleStickers.length > 0 &&
    visibleStickers.every((s) => selectedIds.includes(s.id));

  const isModifiedCatalog = catalogStickers.length !== ALL_STICKERS.length;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        selectedCount={selectedIds.length}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="max-w-[1280px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold tracking-tight leading-[1.05] text-[#111111] text-balance">
                  {t.hero.title}
                </h1>
                <p className="text-base sm:text-lg text-[#52525B] max-w-[56ch] leading-relaxed">
                  {t.hero.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#catalogo"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#FF1476] hover:bg-[#e01066] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {formatMsg(t.hero.ctaExplore, { count: catalogStickers.length })}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    downloadPromptsTxt(
                      filteredStickers,
                      `StickerPop3000-Prompt-${filteredStickers.length}.txt`,
                      lang,
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-[#E4E4E7] bg-white hover:border-[#111111] text-sm font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  {t.hero.ctaTxt}
                </button>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-[#E4E4E7] bg-white hover:border-[#111111] text-sm font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Layers className="w-4 h-4" />
                  {t.hero.ctaPack} ({selectedIds.length})
                </button>
              </div>
            </div>

            {/* Right Hero Interactive Workbench */}
            <div className="lg:col-span-5">
              <div className="h-full bg-white border border-[#E4E4E7] rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-[#52525B]">
                      <span className="font-mono tabular-nums font-semibold text-[#111111]">
                        {heroSticker.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {getLocalizedCategory(heroSticker.category, lang).shortLabel}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#111111] truncate">
                      {getLocalizedSticker(heroSticker, lang).name}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setHeroIndex(
                          (i) => (i - 1 + featuredList.length) % featuredList.length,
                        )
                      }
                      aria-label={t.hero.prevArtwork}
                      className="w-8 h-8 rounded-lg border border-[#E4E4E7] hover:border-[#111111] flex items-center justify-center text-[#111111] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroIndex((i) => (i + 1) % featuredList.length)
                      }
                      aria-label={t.hero.nextArtwork}
                      className="w-8 h-8 rounded-lg border border-[#E4E4E7] hover:border-[#111111] flex items-center justify-center text-[#111111] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  className={`flex-1 min-h-[260px] rounded-xl border border-[#E4E4E7] ${getBackdropClass(
                    backdrop,
                  )} p-6 flex items-center justify-center cursor-pointer`}
                  onClick={() => setInspectedSticker(heroSticker)}
                >
                  <StickerSvg
                    sticker={heroSticker}
                    dieCut={dieCut}
                    shadow={dieCut === 'none' ? 'none' : 'soft'}
                    margin="standard"
                    className="w-full h-full max-w-[260px] max-h-[260px]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setDieCut((prev) => (prev === 'none' ? 'classic' : 'none'))
                    }
                    className="px-3 py-2 rounded-lg border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.hero.dieCutLabel}: {dieCut === 'none' ? t.hero.off : t.hero.on}
                  </button>
                  <button
                    type="button"
                    onClick={handleHeroDownload}
                    disabled={heroExporting}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111111] hover:bg-[#FF1476] disabled:opacity-60 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {heroExporting ? t.hero.generating : t.hero.downloadPng3000}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#E4E4E7] py-6">
            <div>
              <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111]">
                {catalogStickers.length}
              </p>
              <p className="text-xs text-[#52525B] mt-0.5">{t.metrics.subjects}</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111]">
                {CATEGORIES.length}
              </p>
              <p className="text-xs text-[#52525B] mt-0.5">{t.metrics.categories}</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111]">
                3000×3000
              </p>
              <p className="text-xs text-[#52525B] mt-0.5">{t.metrics.format}</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111]">
                {t.metrics.canvaTitle}
              </p>
              <p className="text-xs text-[#52525B] mt-0.5">{t.metrics.canva}</p>
            </div>
          </div>
        </section>

        {/* 22 Collections Overview */}
        <section id="collezioni" className="max-w-[1280px] mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                {t.collections.heading}
              </h2>
              <p className="text-sm text-[#52525B] mt-1">{t.collections.subheading}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => {
              const catText = getLocalizedCategory(cat.id, lang);
              const samples = catalogStickers
                .filter((s) => s.category === cat.id)
                .slice(0, 3);
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handlePickCollection(cat.id)}
                  className={`text-left p-4 rounded-xl border bg-white transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                    isActive
                      ? 'border-[#FF1476] ring-1 ring-[#FF1476]'
                      : 'border-[#E4E4E7] hover:border-[#111111]/40 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="grid grid-cols-3 gap-1.5">
                    {samples.map((sample) => (
                      <div
                        key={sample.id}
                        className="aspect-square rounded-lg alpha-checkerboard border border-[#E4E4E7] p-1"
                      >
                        <StickerSvg
                          sticker={sample}
                          dieCut="none"
                          shadow="none"
                          margin="standard"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#111111] truncate">
                        {catText.label}
                      </h3>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#FF1476] shrink-0">
                        {categoryCounts[cat.id]}
                      </span>
                    </div>
                    <p className="text-xs text-[#52525B] mt-1 line-clamp-2">
                      {catText.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Catalog */}
        <section id="catalogo" className="max-w-[1280px] mx-auto px-6 py-10">
          <div className="space-y-4 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-[#E4E4E7] rounded-xl p-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  aria-label={t.catalog.searchAria}
                  className="w-full h-10 pl-10 pr-9 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:border-[#FF1476]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label={t.catalog.clearSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#52525B] hover:text-[#111111] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadPromptsTxt(
                      filteredStickers,
                      `StickerPop3000-Prompt-${filteredStickers.length}.txt`,
                      lang,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4E4E7] hover:border-[#111111] bg-white text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-[#FF1476]" />
                  {t.catalog.downloadTxt}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    exportCatalogJson(
                      filteredStickers,
                      lang === 'en'
                        ? `StickerPop3000-Catalog-${filteredStickers.length}.json`
                        : `StickerPop3000-Catalogo-${filteredStickers.length}.json`,
                      lang,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4E4E7] hover:border-[#111111] bg-white text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileJson className="w-3.5 h-3.5 text-[#FF1476]" />
                  {t.catalog.exportJson}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111111] hover:bg-[#FF1476] text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {t.catalog.importJson}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJsonChange}
                  className="hidden"
                />

                {isModifiedCatalog && (
                  <button
                    type="button"
                    onClick={handleResetCatalog}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#52525B] hover:text-[#111111] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {t.catalog.resetCatalog}
                  </button>
                )}
              </div>
            </div>

            {importNotice && (
              <div
                className={`flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl border text-xs font-medium ${
                  importNotice.type === 'success'
                    ? 'bg-white border-[#111111]/20 text-[#111111]'
                    : 'bg-white border-[#E11D48] text-[#E11D48]'
                }`}
              >
                <span>{importNotice.message}</span>
                <button
                  type="button"
                  onClick={() => setImportNotice(null)}
                  className="text-[#52525B] hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* 22 Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F1F4] rounded-xl">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                {t.catalog.allCategories} ({catalogStickers.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {getLocalizedCategory(cat.id, lang).label} ({categoryCounts[cat.id]})
                </button>
              ))}
            </div>

            {/* Studio Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-white border border-[#E4E4E7] rounded-xl">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-[#52525B]">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span className="font-medium text-[#111111]">
                    {t.catalog.backdropLabel}
                  </span>
                  <div className="flex items-center gap-1 p-0.5 bg-[#F4F4F5] rounded-lg">
                    {(
                      [
                        { id: 'alpha', label: t.catalog.backdrops.alpha },
                        { id: 'alpha-dark', label: t.catalog.backdrops['alpha-dark'] },
                        { id: 'white', label: t.catalog.backdrops.white },
                        { id: 'black', label: t.catalog.backdrops.black },
                        { id: 'pink', label: t.catalog.backdrops.pink },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBackdrop(item.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          backdrop === item.id
                            ? 'bg-white text-[#111111] shadow-xs'
                            : 'text-[#52525B] hover:text-[#111111]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#52525B]">
                  <span className="font-medium text-[#111111]">
                    {t.catalog.dieCutLabel}
                  </span>
                  <select
                    value={dieCut}
                    onChange={(e) => setDieCut(e.target.value as DieCutThickness)}
                    aria-label={t.catalog.dieCutLabel}
                    className="h-8 px-2.5 rounded-lg border border-[#E4E4E7] bg-white text-xs font-medium text-[#111111] cursor-pointer"
                  >
                    <option value="none">{t.catalog.dieCuts.none}</option>
                    <option value="thin">{t.catalog.dieCuts.thin}</option>
                    <option value="classic">{t.catalog.dieCuts.classic}</option>
                    <option value="bold">{t.catalog.dieCuts.bold}</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-[#52525B] font-mono tabular-nums">
                  {formatMsg(t.catalog.subjectsCount, {
                    count: filteredStickers.length,
                  })}
                </span>
                <button
                  type="button"
                  onClick={handleSelectVisible}
                  disabled={visibleStickers.length === 0}
                  className="px-3 py-1.5 rounded-lg border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  {allVisibleSelected
                    ? t.catalog.deselectPage
                    : formatMsg(t.catalog.selectPage, {
                        count: visibleStickers.length,
                      })}
                </button>
              </div>
            </div>
          </div>

          {filteredStickers.length === 0 ? (
            <div className="bg-white border border-[#E4E4E7] rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-[#111111]">
                {formatMsg(t.catalog.emptyTitle, { query: searchQuery })}
              </p>
              <p className="text-sm text-[#52525B] mt-1">{t.catalog.emptyHint}</p>
              <button
                type="button"
                onClick={() => {
                  handleSearchChange('');
                  handleCategoryChange('all');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#111111] text-white text-xs font-semibold cursor-pointer"
              >
                {t.catalog.resetFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibleStickers.map((sticker) => (
                  <StickerCard
                    key={sticker.id}
                    lang={lang}
                    sticker={sticker}
                    backdrop={backdrop}
                    dieCut={dieCut}
                    isSelected={selectedIds.includes(sticker.id)}
                    isExporting={exportingId === sticker.id}
                    onToggleSelect={toggleSelect}
                    onInspect={setInspectedSticker}
                    onQuickDownload={handleQuickDownload}
                  />
                ))}
              </div>

              {filteredStickers.length > PAGE_SIZE && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 py-4 px-5 bg-white border border-[#E4E4E7] rounded-xl">
                  <div className="text-xs text-[#52525B] font-mono tabular-nums">
                    {showAllPages
                      ? formatMsg(t.catalog.showingAll, {
                          total: filteredStickers.length,
                        })
                      : formatMsg(t.catalog.pageStatus, {
                          page: safePage,
                          totalPages,
                          from: (safePage - 1) * PAGE_SIZE + 1,
                          to: Math.min(safePage * PAGE_SIZE, filteredStickers.length),
                          total: filteredStickers.length,
                        })}
                  </div>

                  <div className="flex items-center gap-2">
                    {!showAllPages && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setPage((p) => Math.max(1, p - 1));
                            document
                              .getElementById('catalogo')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          disabled={safePage === 1}
                          className="px-3 py-1.5 rounded-lg border border-[#E4E4E7] hover:border-[#111111] disabled:opacity-40 text-xs font-semibold text-[#111111] cursor-pointer whitespace-nowrap"
                        >
                          {t.catalog.prev}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPage((p) => Math.min(totalPages, p + 1));
                            document
                              .getElementById('catalogo')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          disabled={safePage === totalPages}
                          className="px-3 py-1.5 rounded-lg border border-[#E4E4E7] hover:border-[#111111] disabled:opacity-40 text-xs font-semibold text-[#111111] cursor-pointer whitespace-nowrap"
                        >
                          {t.catalog.next}
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowAllPages((v) => !v)}
                      className="px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#FF1476] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {showAllPages
                        ? t.catalog.backTo50Btn
                        : formatMsg(t.catalog.showAllBtn, {
                            total: filteredStickers.length,
                          })}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Technical Specifications */}
        <section
          id="specifiche"
          className="max-w-[1280px] mx-auto px-6 py-14 border-t border-[#E4E4E7] mt-8"
        >
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              {t.specs.heading}
            </h2>
            <p className="text-sm text-[#52525B] mt-1.5">{t.specs.subheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.specs.cards.map((card) => (
              <div
                key={card.title}
                className="bg-white border border-[#E4E4E7] rounded-xl p-6 space-y-2"
              >
                <h3 className="text-base font-bold text-[#111111]">{card.title}</h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E7] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52525B]">
          <span className="font-medium text-[#111111]">
            {formatMsg(t.footer.brand, { count: catalogStickers.length })}
          </span>
          <div className="flex items-center gap-6">
            <a href="#catalogo" className="hover:text-[#111111]">
              {formatMsg(t.footer.catalog, { count: catalogStickers.length })}
            </a>
            <a href="#collezioni" className="hover:text-[#111111]">
              {t.footer.collections}
            </a>
            <a href="#specifiche" className="hover:text-[#111111]">
              {t.footer.specs}
            </a>
          </div>
        </div>
      </footer>

      <InspectorModal
        lang={lang}
        sticker={inspectedSticker}
        initialDieCut={dieCut}
        isSelected={
          inspectedSticker ? selectedIds.includes(inspectedSticker.id) : false
        }
        onToggleSelect={toggleSelect}
        onClose={() => setInspectedSticker(null)}
      />

      <BatchDrawer
        lang={lang}
        isOpen={isDrawerOpen}
        selectedStickers={selectedStickers}
        dieCut={dieCut}
        onChangeDieCut={setDieCut}
        onRemove={(id) =>
          setSelectedIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => setSelectedIds([])}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
