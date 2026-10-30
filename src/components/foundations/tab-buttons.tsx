'use client';

// Minimal segmented control for the foundation previews (tab switch only).
// The full Tabs/TabButtons component lands under Components later.
export function TabButtons<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { label: string; value: T }[];
}) {
  return (
    <div className="inline-flex gap-1 rounded-5 bg-surface-gray-2 p-0.5">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded-4 px-2.5 py-1 text-sm font-medium transition-colors ${
              active
                ? 'bg-surface-base text-ink-gray-8 shadow-sm'
                : 'text-ink-gray-6 hover:text-ink-gray-8'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
