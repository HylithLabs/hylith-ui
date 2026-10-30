'use client';

// KeyboardShortcut example stories, ported from frappe-ui's KeyboardShortcut/stories/*.vue.
import { Copy, Pencil, Search, Trash2 } from 'lucide-react';
import { KeyboardShortcut } from '@/components/KeyboardShortcut';

const hints = [
  { combo: 'ArrowUp', altCombos: ['ArrowDown'], label: 'to navigate' },
  { combo: 'Enter', label: 'to open' },
  { combo: 'Escape', label: 'to close' },
];

const rows = [
  { label: 'Edit', icon: Pencil, combo: 'E' },
  { label: 'Duplicate', icon: Copy, combo: 'Mod+D' },
];

export function SearchTrigger() {
  return (
    <button
      type="button"
      className="flex h-7 w-60 items-center gap-2 rounded-4 bg-surface-gray-2 px-2 text-base text-ink-gray-5 hover:bg-surface-gray-3"
    >
      <Search className="size-4" aria-hidden />
      <span className="flex-1 text-left">Search</span>
      <KeyboardShortcut combo="Mod+K" />
    </button>
  );
}

export function PaletteFooter() {
  return (
    <div className="flex w-full max-w-md items-center gap-4 rounded-6 border border-outline-gray-2 px-3 py-2 text-sm text-ink-gray-5">
      {hints.map((hint) => (
        <div key={hint.combo} className="flex items-center gap-1.5">
          <KeyboardShortcut combo={hint.combo} altCombos={hint.altCombos} bg />
          <span>{hint.label}</span>
        </div>
      ))}
    </div>
  );
}

export function DeleteRow() {
  return (
    <div className="w-64 rounded-6 bg-surface-elevation-2 p-1.5 text-base shadow-2xl ring-1 ring-outline-gray-1">
      {rows.map((row) => {
        const Icon = row.icon;
        return (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-4 px-2 py-1.5 text-ink-gray-7 hover:bg-surface-gray-3"
          >
            <span className="flex items-center gap-2">
              <Icon className="size-4" aria-hidden />
              {row.label}
            </span>
            <KeyboardShortcut combo={row.combo} />
          </div>
        );
      })}
      <div className="flex items-center justify-between rounded-4 px-2 py-1.5 text-ink-red-7 hover:bg-surface-red-1">
        <span className="flex items-center gap-2">
          <Trash2 className="size-4" aria-hidden />
          Delete task
        </span>
        <KeyboardShortcut combo="Mod+Backspace" altCombos={['Delete']} />
      </div>
    </div>
  );
}
