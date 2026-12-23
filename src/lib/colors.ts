import type { SpaceColor } from '../types/studyvault';

export interface PaletteEntry {
  id: SpaceColor;
  label: string;
  swatch: string;
  softBg: string;
  iconText: string;
  accentBorder: string;
}

export const PALETTE: Record<SpaceColor, PaletteEntry> = {
  indigo: {
    id: 'indigo',
    label: 'Indigo',
    swatch: 'bg-indigo-600',
    softBg: 'bg-indigo-500/12',
    iconText: 'text-indigo-500',
    accentBorder: 'border-indigo-500/30',
  },
  emerald: {
    id: 'emerald',
    label: 'Emerald',
    swatch: 'bg-emerald-600',
    softBg: 'bg-emerald-500/12',
    iconText: 'text-emerald-500',
    accentBorder: 'border-emerald-500/30',
  },
  rose: {
    id: 'rose',
    label: 'Rose',
    swatch: 'bg-rose-600',
    softBg: 'bg-rose-500/12',
    iconText: 'text-rose-500',
    accentBorder: 'border-rose-500/30',
  },
  amber: {
    id: 'amber',
    label: 'Amber',
    swatch: 'bg-amber-600',
    softBg: 'bg-amber-500/12',
    iconText: 'text-amber-500',
    accentBorder: 'border-amber-500/30',
  },
  sky: {
    id: 'sky',
    label: 'Sky',
    swatch: 'bg-sky-600',
    softBg: 'bg-sky-500/12',
    iconText: 'text-sky-500',
    accentBorder: 'border-sky-500/30',
  },
  violet: {
    id: 'violet',
    label: 'Violet',
    swatch: 'bg-violet-600',
    softBg: 'bg-violet-500/12',
    iconText: 'text-violet-500',
    accentBorder: 'border-violet-500/30',
  },
  teal: {
    id: 'teal',
    label: 'Teal',
    swatch: 'bg-teal-600',
    softBg: 'bg-teal-500/12',
    iconText: 'text-teal-500',
    accentBorder: 'border-teal-500/30',
  },
  orange: {
    id: 'orange',
    label: 'Orange',
    swatch: 'bg-orange-600',
    softBg: 'bg-orange-500/12',
    iconText: 'text-orange-500',
    accentBorder: 'border-orange-500/30',
  },
};

export const PALETTE_LIST: PaletteEntry[] = Object.values(PALETTE);

export const SPACE_ICONS = ['📚', '🧠', '📐', '💻', '⚗️', '🏛️', '🌐', '📝', '🎯', '🔬', '📊', '🎨'];
