// Live controls to tab through, plus swatches of each ring color. The global
// :focus-visible ring fires on keyboard focus. Ported from frappe-ui (MIT).
// Uses native elements here so the page stands alone before the form
// components land under Components.

const RINGS = [
  { label: 'focus-ring', variable: '--focus-outline-default', ringClass: 'focus-ring' },
  { label: 'focus-ring-red', variable: '--focus-outline-red', ringClass: 'focus-ring-red' },
  { label: 'focus-ring-green', variable: '--focus-outline-green', ringClass: 'focus-ring-green' },
  { label: 'focus-ring-amber', variable: '--focus-outline-amber', ringClass: 'focus-ring-amber' },
  { label: 'focus-ring-blue', variable: '--focus-outline-blue', ringClass: 'focus-ring-blue' },
  { label: 'focus-ring-violet', variable: '--focus-outline-violet', ringClass: 'focus-ring-violet' },
] as const;

const control =
  'h-7 rounded-4 border border-outline-gray-2 bg-surface-gray-2 px-2 text-base text-ink-gray-8';

export function FocusRingPreview() {
  return (
    <div className="not-prose my-8 grid gap-10">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className={`${control} font-medium`}>
          Button
        </button>
        <input className={control} placeholder="Text input" />
        <select className={control} defaultValue="One">
          <option>One</option>
          <option>Two</option>
          <option>Three</option>
        </select>
        <label className="flex items-center gap-2 text-base text-ink-gray-8">
          <input type="checkbox" defaultChecked className="rounded-5" />
          Checkbox
        </label>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
        {RINGS.map((ring) => (
          <div key={ring.label} className="grid gap-3">
            <div className={`h-16 rounded-5 bg-surface-base ${ring.ringClass}`} />
            <div className="grid gap-0.5">
              <span className="font-mono text-2xs text-ink-gray-7">{ring.label}</span>
              <span className="font-mono text-2xs text-ink-gray-5">{ring.variable}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
