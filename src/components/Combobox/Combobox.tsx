'use client';

import { useMemo, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { InputDescription, InputError, InputLabel, useInputLabeling } from '../InputLabeling/labeling';
import { inputFontSizeClasses, matchesByLabelOrValue, triggerSizeClasses, type SelectionVariant } from '../shared/selection';
import type { ComboboxOption, ComboboxProps } from './types';

function variantClasses(variant: SelectionVariant, disabled: boolean) {
  if (disabled) {
    return ['cursor-not-allowed border text-ink-gray-4', variant !== 'ghost' ? 'bg-surface-gray-1' : '', variant === 'outline' ? 'border-outline-gray-2' : 'border-transparent'].join(' ');
  }
  return {
    subtle: 'border border-[--surface-gray-2] bg-surface-gray-2 hover:border-outline-elevation-2 hover:bg-surface-gray-3',
    outline: 'border border-outline-gray-2 bg-surface-base hover:border-outline-gray-3',
    ghost: 'border border-transparent bg-transparent hover:bg-surface-gray-3 focus-within:bg-surface-gray-3',
  }[variant];
}

type Row =
  | { kind: 'option'; label: string; value: string | number; disabled?: boolean }
  | { kind: 'custom'; key: string; label: string; keepOpen?: boolean; condition?: (ctx: { query: string }) => boolean; onClick?: (ctx: { query: string }) => void };

function normalize(option: ComboboxOption): Row | null {
  if (typeof option === 'string') return { kind: 'option', label: option, value: option };
  if ('type' in option) return { kind: 'custom', key: option.key, label: option.label, keepOpen: option.keepOpen, condition: option.condition, onClick: option.onClick };
  if (option.value === undefined || option.value === null) return null;
  return { kind: 'option', label: option.label, value: option.value, disabled: option.disabled };
}

export function Combobox({
  value,
  defaultValue = null,
  onValueChange,
  options = [],
  placeholder = 'Select',
  size = 'sm',
  variant = 'subtle',
  disabled,
  label,
  description,
  error,
  required,
  className,
  openOnFocus,
  emptyText = 'No results',
  renderItemPrefix,
  renderItem,
  suffix,
}: ComboboxProps) {
  const [inner, setInner] = useState<string | number | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const current = value !== undefined ? value : inner;
  const rows = useMemo(() => options.map(normalize).filter((row): row is Row => Boolean(row)), [options]);
  const labeling = useInputLabeling({ label, description, error, required });
  const selected = rows.find((row) => row.kind === 'option' && row.value === current);
  const visible = rows.filter((row) => {
    if (row.kind === 'custom') return row.condition ? row.condition({ query }) : true;
    return matchesByLabelOrValue(row, query);
  });

  function pick(next: string | number | null) {
    setInner(next);
    onValueChange?.(next);
    setOpen(false);
    setQuery('');
  }

  return (
    <div className={cn('flex flex-col', className)} {...labeling.dataAttrs}>
      {label ? <InputLabel id={labeling.labelId} htmlFor={labeling.inputId} required={required}>{label}</InputLabel> : null}
      <Popover.Root open={open} onOpenChange={(next) => { if (disabled) return; setOpen(next); if (!next) setQuery(''); }}>
        <Popover.Trigger asChild>
          <button
            type="button"
            id={labeling.inputId}
            disabled={disabled}
            data-state={open ? 'open' : 'closed'}
            className={cn(
              'relative inline-flex w-full items-center gap-2 text-left text-ink-gray-7 outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-within:focus-ring data-[state=open]:focus-ring',
              triggerSizeClasses(size),
              inputFontSizeClasses(size),
              variantClasses(variant, Boolean(disabled)),
            )}
            onFocus={() => { if (openOnFocus && !disabled) setOpen(true); }}
          >
            <span className={cn('min-w-0 flex-1 truncate', !selected && 'text-ink-gray-4')}>
              {selected && selected.kind === 'option' ? selected.label : placeholder}
            </span>
            {suffix ? suffix({ open }) : <ChevronDown className={cn('size-4 shrink-0 text-ink-gray-5 transition-transform duration-200', open && 'rotate-180')} />}
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            className="z-[100] w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5"
            onOpenAutoFocus={(event) => event.preventDefault()}
          >
            <div className="flex items-center gap-2 border-b border-outline-gray-1 px-3">
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={placeholder}
                className="min-w-0 flex-1 border-0 bg-transparent px-0 py-2 text-base text-ink-gray-8 outline-none placeholder:text-ink-gray-4 focus:ring-0"
              />
            </div>
            <div className="max-h-60 overflow-y-auto p-1.5">
              {visible.length === 0 ? <div className="px-2 py-1.5 text-base text-ink-gray-4">{emptyText}</div> : null}
              {visible.map((row) => {
                const key = row.kind === 'custom' ? row.key : String(row.value);
                const selectedRow = row.kind === 'option' && row.value === current;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={row.kind === 'option' && row.disabled}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-4 px-2 py-1.5 text-left text-base text-ink-gray-9 hover:bg-surface-alpha-gray-2 disabled:text-ink-gray-4',
                      selectedRow && 'bg-surface-gray-3',
                    )}
                    onClick={() => {
                      if (row.kind === 'custom') {
                        row.onClick?.({ query });
                        if (!row.keepOpen) pick(current);
                        return;
                      }
                      pick(row.value);
                    }}
                  >
                    {renderItemPrefix?.({ label: row.label, value: row.kind === 'option' ? row.value : undefined, key: row.kind === 'custom' ? row.key : undefined })}
                    <span className="min-w-0 flex-1 truncate">
                      {renderItem ? renderItem({ label: row.label, value: row.kind === 'option' ? row.value : undefined, key: row.kind === 'custom' ? row.key : undefined }, query) : row.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {labeling.showDescription ? <InputDescription id={labeling.descriptionId}>{description}</InputDescription> : null}
      {labeling.hasError ? <InputError id={labeling.errorMessageId} lines={labeling.errorLines} /> : null}
    </div>
  );
}
