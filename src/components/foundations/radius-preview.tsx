import radius from '@/tokens/tokens/radius.js';

// One row per radius step. Ported from frappe-ui's docs RadiusPage (MIT).

const NUMERIC_KEYS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const SCALE_KEYS = [...NUMERIC_KEYS, 'full'];

const table = radius as Record<string, string>;

// Map each alias to the numeric step that shares its value.
const aliasesByNumeric: Record<string, string[]> = {};
for (const key of Object.keys(table)) {
  if (NUMERIC_KEYS.includes(key) || key === 'full') continue;
  const numeric = NUMERIC_KEYS.find((n) => table[n] === table[key]);
  if (!numeric) continue;
  const cls = key === 'DEFAULT' ? 'rounded-4' : `rounded-${key}`;
  (aliasesByNumeric[numeric] ||= []).push(cls);
}

const rows = SCALE_KEYS.filter((k) => k in table).map((k) => ({
  name: k,
  value: table[k],
  aliases: aliasesByNumeric[k] || [],
}));

export function RadiusPreview() {
  return (
    <div className="not-prose my-8 grid gap-8">
      <div className="grid divide-y divide-outline-gray-1">
        {rows.map((r) => (
          <div key={r.name} className="flex w-full items-center gap-4 py-3 text-left">
            <div
              className="size-16 shrink-0 border border-outline-gray-3 bg-surface-gray-3"
              style={{ borderRadius: r.value }}
            />
            <div className="grid min-w-0 flex-1 gap-1">
              <span className="truncate font-mono text-sm text-ink-gray-8">
                rounded-{r.name}
              </span>
              <span className="truncate font-mono text-xs text-ink-gray-5">
                --radius-{r.name}
              </span>
            </div>
            {r.aliases.length > 0 && (
              <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                {r.aliases.map((alias) => (
                  <span
                    key={alias}
                    className="rounded-4 bg-surface-gray-2 px-1.5 py-0.5 font-mono text-2xs text-ink-gray-6"
                  >
                    {alias}
                  </span>
                ))}
              </div>
            )}
            <span className="w-12 shrink-0 text-right font-mono text-xs tabular-nums text-ink-gray-5">
              {r.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
