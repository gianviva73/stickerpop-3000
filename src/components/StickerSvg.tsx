import { useId } from 'react';
import type {
  DieCutThickness,
  ExportBgMode,
  MarginPreset,
  PopShadowStyle,
  StickerItem,
} from '../types/sticker';

interface StickerSvgProps {
  sticker: StickerItem;
  dieCut?: DieCutThickness;
  shadow?: PopShadowStyle;
  margin?: MarginPreset;
  bgMode?: ExportBgMode;
  exportSize?: number;
  uidOverride?: string;
  className?: string;
}

const DIE_CUT_RADIUS: Record<DieCutThickness, number> = {
  none: 0,
  thin: 3.5,
  classic: 7.5,
  bold: 12,
};

const MARGIN_SCALE: Record<MarginPreset, number> = {
  compact: 1.03,
  standard: 0.92,
  wide: 0.8,
};

const BG_COLOR: Record<ExportBgMode, string | null> = {
  transparent: null,
  white: '#FFFFFF',
  black: '#111111',
  pink: '#FF1476',
};

export function StickerSvg({
  sticker,
  dieCut = 'classic',
  shadow = 'soft',
  margin = 'standard',
  bgMode = 'transparent',
  exportSize,
  uidOverride,
  className = 'w-full h-full',
}: StickerSvgProps) {
  const reactId = useId();
  const safeUid = (uidOverride ?? `${sticker.id}-${reactId}`).replace(/[^a-zA-Z0-9_-]/g, '');
  const filterId = `fx-${safeUid}`;

  const dilateRadius = DIE_CUT_RADIUS[dieCut];
  const scale = MARGIN_SCALE[margin];
  const bgFill = BG_COLOR[bgMode];
  const needsFilter = dilateRadius > 0 || shadow !== 'none';

  const sizeAttrs = exportSize
    ? { width: exportSize, height: exportSize }
    : {};

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      {...sizeAttrs}
      className={exportSize ? undefined : className}
      role="img"
      aria-label={`${sticker.name} — ${sticker.subtitle}`}
    >
      {needsFilter && (
        <defs>
          <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
            {dilateRadius > 0 && (
              <>
                <feMorphology
                  in="SourceAlpha"
                  operator="dilate"
                  radius={dilateRadius}
                  result="DILATED"
                />
                <feFlood floodColor="#FFFFFF" floodOpacity="1" result="WHITE_FLOOD" />
                <feComposite
                  in="WHITE_FLOOD"
                  in2="DILATED"
                  operator="in"
                  result="DIE_CUT_FILL"
                />
                <feMorphology
                  in="SourceAlpha"
                  operator="dilate"
                  radius={dilateRadius + 1.2}
                  result="OUTER_RING"
                />
                <feFlood floodColor="#111111" floodOpacity="0.16" result="RING_FLOOD" />
                <feComposite
                  in="RING_FLOOD"
                  in2="OUTER_RING"
                  operator="in"
                  result="DIE_CUT_EDGE"
                />
              </>
            )}

            {shadow === 'soft' && (
              <>
                <feGaussianBlur
                  in={dilateRadius > 0 ? 'DILATED' : 'SourceAlpha'}
                  stdDeviation="5"
                  result="BLUR"
                />
                <feOffset in="BLUR" dx="0" dy="6" result="OFFSET_SHADOW" />
                <feFlood floodColor="#111111" floodOpacity="0.22" result="SHADOW_COLOR" />
                <feComposite
                  in="SHADOW_COLOR"
                  in2="OFFSET_SHADOW"
                  operator="in"
                  result="FINAL_SHADOW"
                />
              </>
            )}

            {shadow === 'brutal' && (
              <>
                <feOffset
                  in={dilateRadius > 0 ? 'DILATED' : 'SourceAlpha'}
                  dx="8"
                  dy="8"
                  result="OFFSET_BRUTAL"
                />
                <feFlood floodColor="#111111" floodOpacity="1" result="BRUTAL_COLOR" />
                <feComposite
                  in="BRUTAL_COLOR"
                  in2="OFFSET_BRUTAL"
                  operator="in"
                  result="FINAL_SHADOW"
                />
              </>
            )}

            <feMerge>
              {shadow !== 'none' && <feMergeNode in="FINAL_SHADOW" />}
              {dilateRadius > 0 && <feMergeNode in="DIE_CUT_EDGE" />}
              {dilateRadius > 0 && <feMergeNode in="DIE_CUT_FILL" />}
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}

      {bgFill && <rect x="0" y="0" width="400" height="400" fill={bgFill} />}

      <g
        filter={needsFilter ? `url(#${filterId})` : undefined}
        transform={`translate(200 200) scale(${scale}) translate(-200 -200)`}
      >
        {sticker.render(safeUid)}
      </g>
    </svg>
  );
}
