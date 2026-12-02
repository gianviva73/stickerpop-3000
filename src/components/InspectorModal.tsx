import { Check, Download, FileCode2, FileText, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  formatMsg,
  getLocalizedCategory,
  getLocalizedSticker,
  type Language,
  UI_TEXT,
} from '../i18n/translations';
import type {
  DieCutThickness,
  ExportBgMode,
  ExportOptions,
  MarginPreset,
  PopShadowStyle,
  PreviewBackdrop,
  StickerItem,
} from '../types/sticker';
import {
  downloadPromptsTxt,
  downloadStickerPng,
  downloadStickerSvg,
  slugifyFilename,
} from '../utils/exporter';
import { getBackdropClass } from './StickerCard';
import { StickerSvg } from './StickerSvg';

interface InspectorModalProps {
  lang: Language;
  sticker: StickerItem | null;
  initialDieCut: DieCutThickness;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onClose: () => void;
}

export function InspectorModal({
  lang,
  sticker,
  initialDieCut,
  isSelected,
  onToggleSelect,
  onClose,
}: InspectorModalProps) {
  const [dieCut, setDieCut] = useState<DieCutThickness>(initialDieCut);
  const [shadow, setShadow] = useState<PopShadowStyle>('soft');
  const [margin, setMargin] = useState<MarginPreset>('standard');
  const [bgMode, setBgMode] = useState<ExportBgMode>('transparent');
  const [sizePx, setSizePx] = useState<3000 | 1500 | 1000>(3000);
  const [backdrop, setBackdrop] = useState<PreviewBackdrop>('alpha');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setDieCut(initialDieCut);
  }, [initialDieCut, sticker?.id]);

  useEffect(() => {
    if (!sticker) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [sticker, onClose]);

  if (!sticker) return null;

  const category = getLocalizedCategory(sticker.category, lang);
  const localized = getLocalizedSticker(sticker, lang);
  const t = UI_TEXT[lang].inspector;

  const exportOptions: ExportOptions = {
    dieCut,
    shadow,
    margin,
    bgMode,
    sizePx,
  };

  const handlePngDownload = async () => {
    setIsExporting(true);
    try {
      await downloadStickerPng(sticker, exportOptions, lang);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSvgDownload = () => {
    downloadStickerSvg(sticker, exportOptions, true, lang);
  };

  const handleSingleTxt = () => {
    const slug = slugifyFilename(`${sticker.code}-${localized.name}`);
    downloadPromptsTxt([sticker], `${slug}-prompt.txt`, lang);
  };

  const activeStageClass =
    bgMode === 'transparent'
      ? getBackdropClass(backdrop)
      : bgMode === 'white'
      ? 'bg-white'
      : bgMode === 'black'
      ? 'bg-[#111111]'
      : 'bg-[#FF1476]';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111111]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E4E4E7] rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: High-res Stage */}
        <div className="lg:col-span-7 p-6 bg-[#FAFAFA] border-b lg:border-b-0 lg:border-r border-[#E4E4E7] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#52525B] min-w-0">
              <span className="font-mono tabular-nums font-semibold text-[#111111] shrink-0">
                {sticker.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{category.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums shrink-0">1:1 ({sizePx}px)</span>
            </div>

            <div className="flex items-center gap-1 p-1 bg-white border border-[#E4E4E7] rounded-lg shrink-0">
              {(
                [
                  { id: 'alpha', label: t.backdrops.alpha },
                  { id: 'alpha-dark', label: t.backdrops['alpha-dark'] },
                  { id: 'white', label: t.backdrops.white },
                  { id: 'pink', label: t.backdrops.pink },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBackdrop(item.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    backdrop === item.id
                      ? 'bg-[#111111] text-white'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`aspect-square w-full rounded-xl border border-[#E4E4E7] ${activeStageClass} p-8 flex items-center justify-center overflow-hidden`}
          >
            <StickerSvg
              sticker={sticker}
              dieCut={dieCut}
              shadow={shadow}
              margin={margin}
              bgMode="transparent"
              className="w-full h-full max-w-[420px] max-h-[420px]"
            />
          </div>

          <div className="space-y-2">
            <div className="p-3 rounded-lg bg-white border border-[#E4E4E7] text-xs text-[#52525B] leading-relaxed">
              <span className="font-semibold text-[#111111]">{t.promptLabel} </span>
              {localized.prompt}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#52525B]">
              <div className="flex items-center gap-2">
                <span>{t.paletteLabel}</span>
                <div className="flex items-center gap-1.5">
                  {sticker.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="w-4 h-4 rounded-sm border border-[#111111]/20 inline-block"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <span className="font-mono tabular-nums">{t.specsReadout}</span>
            </div>
          </div>
        </div>

        {/* Right: Customization & Export */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="inspector-title"
                  className="font-display text-2xl font-bold text-[#111111] tracking-tight"
                >
                  {localized.name}
                </h2>
                <p className="text-sm text-[#52525B] mt-1">{localized.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeAria}
                className="w-9 h-9 rounded-lg border border-[#E4E4E7] hover:border-[#111111] flex items-center justify-center text-[#111111] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.dieCutLabel}
              </label>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#F4F4F5] rounded-lg">
                {(
                  [
                    { id: 'none', label: t.dieCuts.none },
                    { id: 'thin', label: t.dieCuts.thin },
                    { id: 'classic', label: t.dieCuts.classic },
                    { id: 'bold', label: t.dieCuts.bold },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDieCut(opt.id)}
                    className={`py-2 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      dieCut === opt.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.shadowLabel}
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F4F5] rounded-lg">
                {(
                  [
                    { id: 'none', label: t.shadows.none },
                    { id: 'soft', label: t.shadows.soft },
                    { id: 'brutal', label: t.shadows.brutal },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setShadow(opt.id)}
                    className={`py-2 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      shadow === opt.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.marginLabel}
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F4F5] rounded-lg">
                {(
                  [
                    { id: 'compact', label: t.margins.compact },
                    { id: 'standard', label: t.margins.standard },
                    { id: 'wide', label: t.margins.wide },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMargin(opt.id)}
                    className={`py-2 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      margin === opt.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.bgModeLabel}
              </label>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#F4F4F5] rounded-lg">
                {(
                  [
                    { id: 'transparent', label: t.bgModes.transparent },
                    { id: 'white', label: t.bgModes.white },
                    { id: 'black', label: t.bgModes.black },
                    { id: 'pink', label: t.bgModes.pink },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBgMode(opt.id)}
                    className={`py-2 px-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                      bgMode === opt.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.resolutionLabel}
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F4F5] rounded-lg">
                {([3000, 1500, 1000] as const).map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setSizePx(res)}
                    className={`py-2 px-2 rounded-md text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sizePx === res
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {res}×{res}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E4E4E7]">
            <button
              type="button"
              onClick={handlePngDownload}
              disabled={isExporting}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF1476] hover:bg-[#e01066] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              {isExporting
                ? t.generatingPng
                : formatMsg(t.downloadPngSize, { size: sizePx })}
            </button>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleSvgDownload}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                {t.svgCanva}
              </button>
              <button
                type="button"
                onClick={handleSingleTxt}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border border-[#E4E4E7] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                {t.promptTxt}
              </button>
              <button
                type="button"
                onClick={() => onToggleSelect(sticker.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E4E4E7] hover:border-[#111111] text-[#111111]'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    {t.inPack}
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    {t.addToPack}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
