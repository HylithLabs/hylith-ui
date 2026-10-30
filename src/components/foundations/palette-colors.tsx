'use client';

import { useState } from 'react';
import colors from '@/tokens/tokens/colors.js';
import { ColorGrid, type Row } from './color-grid';
import { TabButtons } from './tab-buttons';

// Fixed ramps that don't change with the theme. `gray-*` holds the light
// theme's values, `dark-gray-*` the dark theme's. Ported from frappe-ui (MIT).

type Ramp = 'lightMode' | 'darkMode';

const HUES = [
  'gray', 'red', 'orange', 'amber', 'yellow', 'green',
  'teal', 'cyan', 'blue', 'violet', 'purple', 'pink',
];

const overlaySteps = Object.keys(colors.overlay.white);

const neutrals: Row[] = [
  {
    name: 'other',
    swatches: (['white', 'black'] as const).map((name) => ({
      copy: `bg-${name}`,
      label: name,
      style: { background: colors.neutral[name] },
    })),
  },
];

export function PaletteColors() {
  const [ramp, setRamp] = useState<Ramp>('lightMode');
  const shades = colors[ramp] as Record<string, Record<string, string>>;
  const steps = Object.keys(shades.gray);
  const prefix = ramp === 'darkMode' ? 'dark-' : '';

  const row = (family: string, name = family, checker = false): Row => {
    const values = shades[family];
    return {
      name,
      checker,
      swatches: steps.map((step) =>
        values[step]
          ? { copy: `bg-${prefix}${family}-${step}`, style: { background: values[step] } }
          : null,
      ),
    };
  };

  const rows: Row[] = [
    row('gray'),
    row('gray-alpha', 'gray alpha', true),
    ...HUES.slice(1).map((hue) => row(hue)),
  ];

  // Overlays have no dark twin. Each is drawn on the color it sits on.
  const overlays: Row[] = (['white', 'black'] as const).map((tone) => ({
    name: `${tone} overlay`,
    swatches: Object.entries(colors.overlay[tone]).map(([step, value]) => ({
      copy: `bg-${tone}-overlay-${step}`,
      style: {
        background: `linear-gradient(${value}, ${value}), ${tone === 'white' ? '#000' : '#fff'}`,
      },
    })),
  }));

  return (
    <div className="not-prose my-8 grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabButtons
          value={ramp}
          onChange={setRamp}
          options={[
            { label: 'gray-*', value: 'lightMode' },
            { label: 'dark-gray-*', value: 'darkMode' },
          ]}
        />
        <span className="text-sm text-ink-gray-5">
          Click a swatch to copy its class
        </span>
      </div>
      <ColorGrid columns={steps.length} steps={steps} rows={rows} />
      <ColorGrid columns={overlaySteps.length} steps={overlaySteps} rows={overlays} />
      <ColorGrid columns={steps.length} rows={neutrals} />
    </div>
  );
}
