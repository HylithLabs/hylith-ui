import effects from '@/tokens/tokens/effects.js';

// The six shadow steps on one elevated surface, so the scale reads as
// shadow-only. Ported from frappe-ui's docs ShadowsPreview (MIT).

const STEPS = ['sm', 'base', 'md', 'lg', 'xl', '2xl'] as const;

const light = effects.elevation.light as Record<string, string>;
const rows = STEPS.map((step) => ({ name: step, value: light[step] }));

// Literal class names so Tailwind emits them (no dynamic `shadow-${step}`).
const shadowClass: Record<(typeof STEPS)[number], string> = {
  sm: 'shadow-sm',
  base: 'shadow',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
};

export function ShadowsPreview() {
  return (
    <div className="not-prose my-8">
      <div className="grid divide-y divide-outline-gray-1">
        {rows.map((row) => (
          <div key={row.name} className="flex w-full items-center gap-4 py-4 text-left">
            <div
              className={`size-16 shrink-0 rounded-6 bg-surface-elevation-2 ${shadowClass[row.name]}`}
            />
            <div className="grid min-w-0 flex-1 gap-0.5">
              <span className="truncate font-mono text-sm text-ink-gray-8">
                shadow-{row.name}
              </span>
              <span className="truncate font-mono text-xs text-ink-gray-5">
                --elevation-{row.name}
              </span>
            </div>
            <span className="max-w-[56%] shrink-0 break-words text-right font-mono text-xs leading-relaxed text-ink-gray-5">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
