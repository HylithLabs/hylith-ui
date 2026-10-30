'use client';

import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
} from '@/components/InputLabeling/labeling';
import type { CheckboxProps } from './types';

// Ported from frappe-ui's Checkbox.vue. frappe styles a native <input> via
// @tailwindcss/forms; here the box + check are Radix Checkbox with the same
// colors and sizes, so no global forms plugin is needed.

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  size = 'sm',
  padded = false,
  disabled = false,
  indeterminate = false,
  label,
  description,
  error,
  required,
  id,
  className,
  ...rest
}: CheckboxProps) {
  const { inputId, labelId, descriptionId, errorMessageId, describedBy, hasError, errorLines, showDescription, dataAttrs } =
    useInputLabeling(
      { label, description, error, required, id },
      { size, disabled, state: indeterminate ? 'indeterminate' : checked ? 'checked' : 'unchecked' },
    );

  const on = indeterminate || (checked ?? defaultChecked ?? false);

  const boxSize = size === 'md' ? 'size-4' : size === 'sm' ? 'size-3.5' : 'size-[13px]';
  const iconSize = size === 'md' ? 'size-3' : 'size-2.5';

  const boxClasses = cn(
    'inline-flex shrink-0 items-center justify-center rounded-1 border transition focus:outline-none',
    boxSize,
    disabled
      ? 'cursor-not-allowed border-outline-gray-3 bg-surface-base text-ink-gray-4'
      : cn(
          // text-ink-base flips white->dark with the theme, so the check stays
          // contrasting: white on the near-black fill in light, dark on the
          // near-white fill in dark (mirrors frappe's dark-checkbox glyph).
          'cursor-pointer text-ink-base focus-visible:focus-ring',
          on
            ? 'border-transparent bg-surface-gray-10 hover:bg-surface-gray-9 active:bg-surface-gray-8'
            : 'border-outline-gray-4 bg-surface-base hover:border-outline-gray-5 hover:shadow-sm active:border-outline-gray-6',
        ),
  );

  const control = (
    <CheckboxPrimitive.Root
      id={inputId}
      checked={indeterminate ? 'indeterminate' : (checked ?? undefined)}
      defaultChecked={defaultChecked}
      onCheckedChange={(v) => onCheckedChange?.(v === true)}
      disabled={disabled}
      required={required}
      className={boxClasses}
      data-slot="control"
      aria-invalid={hasError || undefined}
      aria-errormessage={hasError ? errorMessageId : undefined}
      aria-describedby={describedBy}
      {...dataAttrs}
      {...rest}
    >
      <CheckboxPrimitive.Indicator forceMount className={cn(!on && 'invisible')}>
        {indeterminate ? <Minus className={iconSize} strokeWidth={3} /> : <Check className={iconSize} strokeWidth={3} />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  const hasDetail = showDescription || hasError;

  const containerClasses = padded
    ? cn(
        'group rounded-4 transition-colors',
        hasDetail
          ? size === 'md'
            ? 'px-3 py-2'
            : 'px-1.5 py-1.5'
          : size === 'md'
            ? 'h-8 px-3'
            : size === 'sm'
              ? 'h-7 px-1.5'
              : 'h-6 px-1.5',
        disabled
          ? 'cursor-not-allowed'
          : 'cursor-pointer hover:bg-surface-gray-3 active:bg-surface-gray-4 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-outline-gray-3',
      )
    : undefined;

  return (
    <div className={cn('flex-col', padded ? 'flex' : 'inline-flex', containerClasses, className)}>
      <div className="inline-flex items-center gap-2 rounded-4 transition">
        {control}
        <InputLabel
          id={labelId}
          htmlFor={inputId}
          label={label}
          required={required}
          color="gray-7"
          disabled={disabled}
          className={cn('select-none', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
        />
      </div>
      {hasDetail && (
        <div className="mt-1 ps-[1.35rem]">
          {showDescription && <InputDescription id={descriptionId} description={description} disabled={disabled} />}
          {hasError && <InputError id={errorMessageId} lines={errorLines} />}
        </div>
      )}
    </div>
  );
}
