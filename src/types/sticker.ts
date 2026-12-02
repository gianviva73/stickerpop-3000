import type { ReactNode } from 'react';

export type StickerCategory =
  | 'anti-valentine'
  | 'western'
  | 'retro-y2k'
  | 'checkerboard-animalier'
  | 'snack-drink-ribelli'
  | 'figure-femminili-pop'
  | 'tattoo-flash-ribelli'
  | 'anni-60-proibizionismo'
  | 'street-food-notte'
  | 'baddie-hustle-packaging'
  | 'baddie-hustle-ita'
  | 'kpop-stage-pop'
  | 'beauty-selfcare-baddie'
  | 'coffee-bakery-street-food'
  | 'packaging-small-business-badges'
  | 'crafting-handmade-sewing'
  | 'boss-babe-femme-creator'
  | 'booktok-dark-romance'
  | 'mental-health-adhd-club'
  | 'festive-holiday-2027'
  | 'clean-tok-cozy-home'
  | 'birthday-party-pop';

export interface CategoryMeta {
  id: StickerCategory;
  label: string;
  shortLabel: string;
  targetCount: number;
  description: string;
  accent: string;
}

export interface StickerExportJsonRecord {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: StickerCategory;
  motto?: string;
  prompt: string;
  tags: string[];
  palette: string[];
  motif?: string;
  frame?: 'none' | 'badge' | 'starburst' | 'ticket' | 'stamp' | 'circle';
  pattern?: 'solid' | 'checker' | 'dots' | 'stripes';
}

export interface StickerItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: StickerCategory;
  motto?: string;
  prompt: string;
  tags: string[];
  palette: string[];
  featured?: boolean;
  motif?: string;
  frame?: 'none' | 'badge' | 'starburst' | 'ticket' | 'stamp' | 'circle';
  pattern?: 'solid' | 'checker' | 'dots' | 'stripes';
  render: (uid: string) => ReactNode;
}

export type DieCutThickness = 'none' | 'thin' | 'classic' | 'bold';
export type PopShadowStyle = 'none' | 'soft' | 'brutal';
export type MarginPreset = 'compact' | 'standard' | 'wide';
export type ExportBgMode = 'transparent' | 'white' | 'black' | 'pink';
export type PreviewBackdrop = 'alpha' | 'alpha-dark' | 'white' | 'black' | 'pink';

export interface ExportOptions {
  dieCut: DieCutThickness;
  shadow: PopShadowStyle;
  margin: MarginPreset;
  bgMode: ExportBgMode;
  sizePx: 3000 | 1500 | 1000;
}
