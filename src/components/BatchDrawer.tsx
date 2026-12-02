import { Archive, FileJson, FileText, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import {
  formatMsg,
  getLocalizedSticker,
  type Language,
  UI_TEXT,
} from '../i18n/translations';
import type { DieCutThickness, ExportOptions, StickerItem } from '../types/sticker';
import {
  buildZipArchive,
  downloadPromptsTxt,
  exportCatalogJson,
  rasterizeStickerToPngBlob,
  slugifyFilename,
  triggerBlobDownload,
} from '../utils/exporter';
import { StickerSvg } from './StickerSvg';

interface BatchDrawerProps {
  lang: Language;
  isOpen: boolean;
  selectedStickers: StickerItem[];
  dieCut: DieCutThickness;
  onChangeDieCut: (val: DieCutThickness) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export function BatchDrawer({
  lang,
  isOpen,
  selectedStickers,
  dieCut,
  onChangeDieCut,
  onRemove,
  onClearAll,
  onClose,
}: BatchDrawerProps) {
  const [sizePx, setSizePx] = useState<3000 | 1500 | 1000>(3000);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = UI_TEXT[lang].drawer;

  const handleExportZip = async () => {
    if (selectedStickers.length === 0) return;
    setExportError(null);
    setProgress({ current: 0, total: selectedStickers.length });

    try {
      const options: ExportOptions = {
        dieCut,
        shadow: dieCut === 'none' ? 'none' : 'soft',
        margin: 'standard',
        bgMode: 'transparent',
        sizePx,
      };

      const entries: Array<{ filename: string; data: Uint8Array }> = [];

      for (let i = 0; i < selectedStickers.length; i++) {
        const sticker = selectedStickers[i];
        const pngBlob = await rasterizeStickerToPngBlob(sticker, options);
        const arrayBuf = await pngBlob.arrayBuffer();
        const localized = getLocalizedSticker(sticker, lang);
        const slug = slugifyFilename(`${sticker.code}-${localized.name}`);
        entries.push({
          filename: `${slug}-${sizePx}x${sizePx}.png`,
          data: new Uint8Array(arrayBuf),
        });
        setProgress({ current: i + 1, total: selectedStickers.length });
      }

      const zipBlob = buildZipArchive(entries);
      triggerBlobDownload(
        zipBlob,
        `StickerPop3000-Pack-${selectedStickers.length}-PNG-${sizePx}px.zip`,
      );
    } catch {
      setExportError(t.zipError);
    } finally {
      setProgress(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111111]/60 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full border-l border-[#E4E4E7] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[#E4E4E7] flex items-center justify-between gap-4">
          <div>
            <h2
              id="drawer-title"
              className="font-display text-xl font-bold text-[#111111]"
            >
              {t.title}
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5 font-mono tabular-nums">
              {formatMsg(t.subtitle, { count: selectedStickers.length })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="w-9 h-9 rounded-lg border border-[#E4E4E7] hover:border-[#111111] flex items-center justify-center text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {selectedStickers.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <p className="text-sm font-semibold text-[#111111]">{t.emptyTitle}</p>
              <p className="text-xs text-[#52525B] mt-1 max-w-[26ch]">{t.emptyHint}</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4E4E7]">
              {selectedStickers.map((sticker) => {
                const localized = getLocalizedSticker(sticker, lang);
                return (
                  <li
                    key={sticker.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-lg alpha-checkerboard border border-[#E4E4E7] p-1.5 shrink-0">
                        <StickerSvg
                          sticker={sticker}
                          dieCut={dieCut}
                          shadow="none"
                          margin="standard"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#111111] truncate">
                          {localized.name}
                        </p>
                        <p className="text-xs text-[#52525B] font-mono tabular-nums">
                          {sticker.code} · {sizePx}×{sizePx} px
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(sticker.id)}
                      aria-label={formatMsg(t.removeAria, { name: localized.name })}
                      className="w-8 h-8 rounded-lg text-[#52525B] hover:text-[#E11D48] hover:bg-[#FAFAFA] flex items-center justify-center cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="p-6 border-t border-[#E4E4E7] bg-[#FAFAFA] space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.dieCutLabel}
              </label>
              <select
                value={dieCut}
                onChange={(e) => onChangeDieCut(e.target.value as DieCutThickness)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E4E4E7] bg-white text-xs font-medium text-[#111111]"
              >
                <option value="none">{t.dieCuts.none}</option>
                <option value="thin">{t.dieCuts.thin}</option>
                <option value="classic">{t.dieCuts.classic}</option>
                <option value="bold">{t.dieCuts.bold}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#111111] block">
                {t.resolutionLabel}
              </label>
              <select
                value={sizePx}
                onChange={(e) => setSizePx(Number(e.target.value) as 3000 | 1500 | 1000)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E4E4E7] bg-white text-xs font-mono tabular-nums font-medium text-[#111111]"
              >
                <option value={3000}>3000×3000 px</option>
                <option value={1500}>1500×1500 px</option>
                <option value={1000}>1000×1000 px</option>
              </select>
            </div>
          </div>

          {exportError && (
            <p className="text-xs text-[#E11D48] font-medium">{exportError}</p>
          )}

          {progress && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#52525B] font-mono tabular-nums">
                <span>{t.renderingProgress}</span>
                <span>
                  {progress.current}/{progress.total}
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#E4E4E7] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF1476] transition-all duration-150"
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                downloadPromptsTxt(
                  selectedStickers,
                  `StickerPop3000-Pack-${selectedStickers.length}-Prompt.txt`,
                  lang,
                )
              }
              disabled={selectedStickers.length === 0}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4E4E7] bg-white hover:border-[#111111] disabled:opacity-50 text-xs font-semibold text-[#111111] cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              {t.downloadTxt}
            </button>
            <button
              type="button"
              onClick={() =>
                exportCatalogJson(
                  selectedStickers,
                  `StickerPop3000-Pack-${selectedStickers.length}.json`,
                  lang,
                )
              }
              disabled={selectedStickers.length === 0}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4E4E7] bg-white hover:border-[#111111] disabled:opacity-50 text-xs font-semibold text-[#111111] cursor-pointer whitespace-nowrap"
            >
              <FileJson className="w-3.5 h-3.5" />
              {t.exportJson}
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            {selectedStickers.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                disabled={progress !== null}
                className="px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] hover:border-[#111111] bg-white text-xs font-semibold text-[#111111] cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {t.clear}
              </button>
            )}
            <button
              type="button"
              onClick={handleExportZip}
              disabled={selectedStickers.length === 0 || progress !== null}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF1476] hover:bg-[#e01066] disabled:bg-[#D4D4D8] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Archive className="w-4 h-4" />
              {progress
                ? formatMsg(t.processing, {
                    current: progress.current,
                    total: progress.total,
                  })
                : formatMsg(t.exportZip, { count: selectedStickers.length })}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
