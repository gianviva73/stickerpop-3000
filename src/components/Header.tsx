import { type Language, UI_TEXT } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  selectedCount: number;
  onOpenDrawer: () => void;
}

export function Header({
  lang,
  onChangeLang,
  selectedCount,
  onOpenDrawer,
}: HeaderProps) {
  const t = UI_TEXT[lang].nav;

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF1476] rounded-sm"
        >
          StickerPop 3000
        </a>

        <nav
          aria-label={lang === 'en' ? 'Main navigation' : 'Navigazione principale'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <a
            href="#catalogo"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.catalog}
          </a>
          <a
            href="#collezioni"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.collections}
          </a>
          <a
            href="#specifiche"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.specs}
          </a>
          <button
            type="button"
            onClick={onOpenDrawer}
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.exportPack}
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.langSwitchAria}
            className="inline-flex items-center p-0.5 bg-[#F1F1F4] border border-[#E4E4E7] rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('it')}
              aria-pressed={lang === 'it'}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'it'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenDrawer}
            className="px-4 py-2 rounded-lg bg-[#111111] hover:bg-[#FF1476] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1476]"
          >
            {t.pack} (<span className="font-mono tabular-nums">{selectedCount}</span>)
          </button>
        </div>
      </div>
    </header>
  );
}
