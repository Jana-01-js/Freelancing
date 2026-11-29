import React from 'react';

export type StudioPalette = 'gold' | 'cobalt' | 'emerald' | 'crimson';

export const PALETTES: {
  id: StudioPalette;
  label: string;
  swatch: string;
  secondarySwatch: string;
  title: string;
}[] = [
  {
    id: 'gold',
    label: 'Gold',
    swatch: '#f2be49',
    secondarySwatch: '#60a5fa',
    title: 'Sovereign Gold',
  },
  {
    id: 'cobalt',
    label: 'Cobalt',
    swatch: '#4f8cff',
    secondarySwatch: '#f2be49',
    title: 'Royal Cobalt',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    swatch: '#22d39a',
    secondarySwatch: '#f2be49',
    title: 'Emerald Precision',
  },
  {
    id: 'crimson',
    label: 'Rose',
    swatch: '#fb7185',
    secondarySwatch: '#fbbf24',
    title: 'Velvet Rose',
  },
];

interface ThemeAuraBarProps {
  palette: StudioPalette;
  autoShift: boolean;
  onSelectPalette: (palette: StudioPalette) => void;
  onToggleAutoShift: () => void;
}

export const ThemeAuraBar: React.FC<ThemeAuraBarProps> = ({
  palette,
  autoShift,
  onSelectPalette,
  onToggleAutoShift,
}) => {
  const activeMeta = PALETTES.find((p) => p.id === palette) || PALETTES[0];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0b0d13]/90 border border-white/[0.08] theme-smooth">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 theme-smooth"
            style={{
              background: `linear-gradient(135deg, ${activeMeta.swatch}, ${activeMeta.secondarySwatch})`,
              boxShadow: `0 0 10px ${activeMeta.swatch}`,
            }}
            aria-hidden="true"
          />
          <span className="text-[11px] font-display font-semibold text-on-surface-variant whitespace-nowrap">
            Obsidian Theme ·{' '}
            <strong className="text-on-surface">{activeMeta.title}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center gap-1" role="group" aria-label="Accent color theme">
            {PALETTES.map((p) => {
              const selected = palette === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPalette(p.id)}
                  aria-pressed={selected}
                  aria-label={`Switch theme to ${p.title}`}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-display font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#171c2b] text-on-surface border border-[var(--accent-ring)] shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: p.swatch }}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{p.label}</span>
                </button>
              );
            })}
          </div>

          <span className="h-4 w-px bg-white/10 mx-0.5 hidden sm:inline-block" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleAutoShift}
            aria-pressed={autoShift}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-display font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              autoShift
                ? 'cta-luminous font-bold'
                : 'bg-[#121622] text-on-surface-variant hover:text-on-surface border border-white/[0.08]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">palette</span>
            <span>{autoShift ? 'Auto Shift: On' : 'Auto Shift'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
