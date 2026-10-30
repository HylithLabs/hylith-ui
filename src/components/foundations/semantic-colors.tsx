'use client';

import { type CSSProperties, useMemo, useState } from 'react';
import colors from '@/tokens/tokens/colors.js';
import { ColorGrid, type Row, type Swatch } from './color-grid';
import { TabButtons } from './tab-buttons';

// Swatches paint from the CSS variables, so they follow the theme toggle with
// no state here. Ported from frappe-ui's docs SemanticColors (MIT).

type Category = 'surface' | 'ink' | 'outline';

const TABS: {
  value: Category;
  label: string;
  prefix: string;
  paint: (variable: string) => Pick<Swatch, 'style' | 'text'>;
}[] = [
  {
    value: 'surface',
    label: 'Surface',
    prefix: 'bg-',
    paint: (v) => ({ style: { background: `var(${v})` } }),
  },
  {
    value: 'ink',
    label: 'Ink',
    prefix: 'text-',
    paint: (v) => ({
      style: { background: 'var(--surface-base)', color: `var(${v})` },
      text: 'Aa',
    }),
  },
  {
    value: 'outline',
    label: 'Outline',
    prefix: 'border-',
    paint: (v) => ({
      style: {
        background: 'var(--surface-base)',
        boxShadow: `inset 0 0 0 2px var(${v})`,
        outline: 'none',
      } as CSSProperties,
    }),
  },
];

const HUES = [
  'gray', 'red', 'orange', 'amber', 'yellow', 'green',
  'teal', 'cyan', 'blue', 'violet', 'purple', 'pink',
];

const themed = colors.themedVariables.light as Record<
  string,
  Record<string, string> | undefined
>;

const names = (category: string) => Object.keys(themed[category] ?? {});

const isHueStep = (name: string) =>
  HUES.some((hue) => new RegExp(`^${hue}-\\d+$`).test(name));

export function SemanticColors() {
  const [active, setActive] = useState<Category>('surface');
  const tab = TABS.find((t) => t.value === active)!;

  const swatch = (category: string, name: string, label?: string): Swatch => ({
    copy: `${tab.prefix}${category}-${name}`,
    label,
    ...tab.paint(`--${category}-${name}`),
  });

  // Surface and outline hues have 10 steps, ink hues 9.
  const steps = useMemo(() => {
    const last = Math.max(
      ...names(active).map((n) => Number(n.match(/-(\d+)$/)?.[1] ?? 0)),
    );
    return Array.from({ length: last }, (_, i) => String(i + 1));
  }, [active]);

  const hueRow = (category: string, hue: string, rowName: string): Row | null => {
    const all = new Set(names(category));
    const swatches = steps.map((step) =>
      all.has(`${hue}-${step}`) ? swatch(category, `${hue}-${step}`) : null,
    );
    if (swatches.every((s) => !s)) return null;
    return { name: rowName, swatches, checker: category.endsWith('-alpha') };
  };

  const alpha = `${active}-alpha`;

  const rows = HUES.map((hue) => hueRow(active, hue, hue));
  rows.splice(1, 0, hueRow(alpha, 'gray', 'gray alpha'));
  const hueRows = rows.filter((r): r is Row => r !== null);

  // Tokens outside the hue grid: base, sidebar, elevation-*, blue-link.
  const solid = names(active)
    .filter((n) => !isHueStep(n))
    .map((n) => swatch(active, n, n));
  const translucent = names(alpha)
    .filter((n) => !isHueStep(n))
    .map((n) => swatch(alpha, n, n));
  const others: Row[] = [
    { name: 'other', swatches: solid },
    ...(translucent.length
      ? [{ name: 'other alpha', swatches: translucent, checker: true }]
      : []),
  ];

  return (
    <div className="not-prose my-8 grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabButtons
          value={active}
          onChange={setActive}
          options={TABS.map((t) => ({ label: t.label, value: t.value }))}
        />
        <span className="text-sm text-ink-gray-5">
          Click a swatch to copy its class
        </span>
      </div>
      <ColorGrid columns={steps.length} steps={steps} rows={hueRows} />
      <ColorGrid columns={steps.length} rows={others} />
    </div>
  );
}
