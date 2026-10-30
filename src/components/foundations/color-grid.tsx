'use client';

import { type CSSProperties, useState } from 'react';

// One row per hue, one column per step, like a palette grid. Clicking a swatch
// copies its class. Ported from frappe-ui's docs ColorGrid (MIT).

export type Swatch = {
  /** The class to copy, such as `bg-surface-red-3`. */
  copy: string;
  style: CSSProperties;
  /** Shown under the swatch, for rows whose cells don't follow `steps`. */
  label?: string;
  /** Text drawn inside the swatch, for ink colors. */
  text?: string;
};

export type Row = {
  name: string;
  swatches: (Swatch | null)[];
  /** Draw a checkerboard behind the row, for transparent colors. */
  checker?: boolean;
};

const checkerStyle: CSSProperties = {
  background:
    'repeating-conic-gradient(var(--surface-gray-2) 0% 25%, var(--surface-base) 0% 50%) 50% / 12px 12px',
};

export function ColorGrid({
  columns,
  steps,
  rows,
}: {
  columns: number;
  steps?: string[];
  rows: Row[];
}) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied((c) => (c === value ? null : c)), 1200);
    } catch {
      /* clipboard unavailable */
    }
  }

  const gridCols = { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` };

  return (
    <div className="not-prose grid gap-y-3 sm:grid-cols-[5.5rem_1fr] sm:gap-x-3 sm:gap-y-2">
      {steps && (
        <>
          <div className="max-sm:hidden" />
          <div className="grid gap-1.5 max-sm:hidden" style={gridCols}>
            {steps.map((step) => (
              <span
                key={step}
                className="text-center text-xs font-medium text-ink-gray-5"
              >
                {step}
              </span>
            ))}
          </div>
        </>
      )}

      {rows.map((row) => {
        const hasLabels = row.swatches.some((s) => s?.label);
        return (
          <FragmentRow key={row.name}>
            <span
              className={`self-center text-sm font-medium text-ink-gray-8 sm:truncate${
                hasLabels ? ' sm:mb-5' : ''
              }`}
            >
              {row.name}
            </span>
            <div
              className={`grid gap-1.5${hasLabels ? ' mb-5' : ''}`}
              style={gridCols}
            >
              {row.swatches.map((swatch, i) =>
                !swatch ? (
                  <div key={i} />
                ) : (
                  <div key={i} className="relative min-w-0">
                    <button
                      type="button"
                      className="block aspect-square w-full rounded-3"
                      style={row.checker ? checkerStyle : undefined}
                      title={copied === swatch.copy ? 'Copied' : swatch.copy}
                      aria-label={`Copy ${swatch.copy}`}
                      onClick={() => copy(swatch.copy)}
                    >
                      <span
                        className="flex size-full items-center justify-center rounded-3 text-lg font-medium outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                        style={swatch.style}
                      >
                        {swatch.text}
                      </span>
                    </button>
                    {swatch.label && (
                      <span
                        className="absolute inset-x-0 top-full mt-1 truncate text-center text-2xs text-ink-gray-5"
                        title={swatch.label}
                      >
                        {swatch.label}
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
          </FragmentRow>
        );
      })}
    </div>
  );
}

// A row spans both grid columns (name + swatches) as two siblings.
function FragmentRow({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
