'use client';

import { useState } from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { InputDescription, InputError, InputLabel, useInputLabeling } from '../InputLabeling/labeling';
import { itemClasses, itemRootSizeClasses, triggerSizeClasses, inputFontSizeClasses, type SelectionSize, type SelectionVariant } from '../shared/selection';
import type { SelectOption, SelectOptionValue, SelectProps } from './types';

const EMPTY = '__hylith_ui_select_empty__';

const triggerBase =
  'relative inline-flex items-center gap-2 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:outline-none text-ink-gray-7 data-[placeholder]:text-ink-gray-4 data-[disabled]:text-ink-gray-4';

function variantClasses(variant: SelectionVariant, disabled: boolean) {
  if (disabled) {
    return ['cursor-not-allowed border', variant !== 'ghost' ? 'bg-surface-gray-1' : '', variant === 'outline' ? 'border-outline-gray-2' : 'border-transparent'].join(' ');
  }
  return {
    subtle: 'border border-[--surface-gray-2] bg-surface-gray-2 hover:border-outline-elevation-2 hover:bg-surface-gray-3',
    outline: 'border border-outline-gray-2 bg-surface-base hover:border-outline-gray-3',
    ghost: 'border border-transparent bg-transparent hover:bg-surface-gray-3 focus:bg-surface-gray-3',
  }[variant];
}

function normalize(option: SelectOption) {
  if (!option) return null;
  const normalized = typeof option === 'string' ? { label: option, value: option } : option;
  if (normalized.value === undefined || normalized.value === null) return null;
  return normalized;
}

function toInternal(value: SelectOptionValue | null | undefined) {
  if (value === '' ) return EMPTY;
  if (value == null) return undefined;
  return String(value);
}

export function Select({
  value,
  defaultValue = null,
  onValueChange,
  options = [],
  placeholder = 'Select an option',
  size = 'sm',
  variant = 'subtle',
  disabled,
  label,
  description,
  error,
  required,
  emptyText = 'No options',
  className,
  footer,
  trigger,
}: SelectProps) {
  const [inner, setInner] = useState<SelectOptionValue | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const items = options.map(normalize).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const labeling = useInputLabeling({ label, description, error, required });

  function commit(next: string) {
    const external = next === EMPTY ? '' : items.find((item) => String(item.value) === next)?.value ?? next;
    setInner(external);
    onValueChange?.(external);
  }

  return (
    <div className={cn('flex flex-col', className)} {...labeling.dataAttrs}>
      {label ? <InputLabel id={labeling.labelId} htmlFor={labeling.inputId} required={required}>{label}</InputLabel> : null}
      <SelectPrimitive.Root value={toInternal(current)} onValueChange={commit} disabled={disabled}>
        <SelectPrimitive.Trigger
          id={labeling.inputId}
          aria-labelledby={labeling.labelledBy}
          aria-describedby={labeling.describedBy}
          aria-invalid={labeling.hasError || undefined}
          className={cn('w-full focus-visible:outline-none', triggerBase, triggerSizeClasses(size as SelectionSize), inputFontSizeClasses(size as SelectionSize), variantClasses(variant, Boolean(disabled)))}
        >
          {trigger ?? <SelectPrimitive.Value placeholder={placeholder} />}
          <SelectPrimitive.Icon className="ml-auto text-ink-gray-5">
            <ChevronDown className="size-4" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className="z-[100] max-h-60 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5"
          >
            <SelectPrimitive.Viewport className="p-1.5">
              {items.length === 0 ? <div className="px-2 py-1.5 text-base text-ink-gray-4">{emptyText}</div> : null}
              {items.map((item) => (
                <SelectPrimitive.Item
                  key={toInternal(item.value)}
                  value={toInternal(item.value)!}
                  disabled={item.disabled}
                  className={cn(itemClasses, itemRootSizeClasses(size as SelectionSize), 'flex cursor-pointer items-center gap-2 px-2 outline-none')}
                >
                  <span className="flex size-4 items-center justify-center">
                    <SelectPrimitive.ItemIndicator>
                      <Check className="size-4 text-ink-gray-6" />
                    </SelectPrimitive.ItemIndicator>
                  </span>
                  <SelectPrimitive.ItemText>{item.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
            {footer ? <div className="border-t border-outline-gray-2 p-1.5">{footer}</div> : null}
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {labeling.showDescription ? <InputDescription id={labeling.descriptionId}>{description}</InputDescription> : null}
      {labeling.hasError ? <InputError id={labeling.errorMessageId} lines={labeling.errorLines} /> : null}
    </div>
  );
}
