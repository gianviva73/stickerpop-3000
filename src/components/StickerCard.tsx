import { Check, Download, Maximize2 } from 'lucide-react';
import {
  formatMsg,
  getLocalizedCategory,
  getLocalizedSticker,
  type Language,
  UI_TEXT,
} from '../i18n/translations';
import type {
  DieCutThickness,
  PreviewBackdrop,
  StickerItem,
} from '../types/sticker';
import { StickerSvg } from './StickerSvg';

interface StickerCardProps {
  lang: Language;
  sticker: StickerItem;
  backdrop: PreviewBackdrop;
  dieCut: DieCutThickness;
  isSelected: boolean;
  isExporting: boolean;
  onToggleSelect: (id: string) => void;
  onInspect: (sticker: StickerItem) => void;
  onQuickDownload: (sticker: StickerItem) => void;
}

export function getBackdropClass(backdrop: PreviewBackdrop): string {
  switch (backdrop) {
    case 'alpha':
      return 'alpha-checkerboard';
    case 'alpha-dark':
      return 'alpha-checkerboard-dark';
    case 'white':
      return 'bg-white';
    case 'black':
      return 'bg-[#111111]';
    case 'pink':
      return 'bg-[#FF1476]';
  }
}

export function StickerCard({
  lang,
  sticker,
  backdrop,
  dieCut,
  isSelected,
  isExporting,
  onToggleSelect,
  onInspect,
  onQuickDownload,
}: StickerCardProps) {
  const category = getLocalizedCategory(sticker.category, lang);
  const localized = getLocalizedSticker(sticker, lang);
  const t = UI_TEXT[lang].card;

  return (
    <article
      className={`group bg-white rounded-xl border transition-all duration-150 flex flex-col overflow-hidden ${
        isSelected
          ? 'border-[#FF1476] ring-1 ring-[#FF1476]'
          : 'border-[#E4E4E7] hover:border-[#111111]/30 hover:-translate-y-0.5'
      }`}
    >
      <div
        className={`relative aspect-square w-full ${getBackdropClass(
          backdrop,
        )} border-b border-[#E4E4E7] p-5 flex items-center justify-center`}
      >
        <button
          type="button"
          onClick={() => onInspect(sticker)}
          aria-label={formatMsg(t.openPreviewAria, { name: localized.name })}
          className="w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF1476] rounded-lg"
        >
          <StickerSvg
            sticker={sticker}
            dieCut={dieCut}
            shadow={dieCut === 'none' ? 'none' : 'soft'}
            margin="standard"
            className="w-full h-full transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleSelect(sticker.id)}
          aria-pressed={isSelected}
          aria-label={formatMsg(isSelected ? t.removeAria : t.selectAria, {
            name: localized.name,
          })}
          className={`absolute top-3 right-3 w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF1476] ${
            isSelected
              ? 'bg-[#FF1476] border-[#FF1476] text-white'
              : 'bg-white/95 border-[#D4D4D8] text-[#52525B] hover:border-[#111111] hover:text-[#111111]'
          }`}
        >
          <Check className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-[#52525B]">
            <span className="font-mono tabular-nums">{sticker.code}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{category.shortLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">3000px</span>
          </div>
          <h3 className="text-base font-semibold text-[#111111] truncate">
            {localized.name}
          </h3>
          <p className="text-xs text-[#52525B] line-clamp-1">
            {localized.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onInspect(sticker)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            {t.customize}
          </button>
          <button
            type="button"
            onClick={() => onQuickDownload(sticker)}
            disabled={isExporting}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#111111] hover:bg-[#FF1476] disabled:opacity-60 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            {isExporting ? t.exporting : t.png3000}
          </button>
        </div>
      </div>
    </article>
  );
}
