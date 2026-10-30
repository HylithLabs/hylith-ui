'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
} from '@/components/InputLabeling/labeling';
import type { InputSize, InputVariant } from '@/components/TextInput/types';
import type { TextareaProps } from './types';

// Ported from frappe-ui's Textarea.vue. Text is a flat 13px (text-p-sm) at every
// size; size moves spacing, radius and min-height only.

const sizeClassMap: Record<InputSize, string> = {
  xs: 'text-p-sm rounded-3 min-h-8 py-1 px-1.5',
  sm: 'text-p-sm rounded-4 min-h-9 py-1.5 px-2',
  md: 'text-p-sm rounded-4 min-h-10 py-1.5 px-2.5',
  lg: 'text-p-sm rounded-5 min-h-11 py-1.5 px-3',
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    size = 'sm',
    variant = 'subtle',
    placeholder,
    disabled = false,
    value,
    onValueChange,
    rows = 3,
    className,
    label,
    description,
    error,
    required,
    id,
    ...rest
  },
  ref,
) {
  const {
    inputId, labelId, descriptionId, errorMessageId,
    describedBy, hasError, errorLines, showDescription, dataAttrs,
  } = useInputLabeling({ label, description, error, required, id }, { size, variant, disabled });

  const hasLabeling = Boolean(label || description || hasError);

  const effectiveVariant = disabled ? 'disabled' : variant;
  const variantClasses: Record<InputVariant | 'disabled', string> = {
    subtle:
      'border border-[--surface-gray-2] bg-surface-gray-2 placeholder-ink-gray-4 hover:border-outline-elevation-2 hover:bg-surface-gray-3 focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0',
    outline:
      'border border-outline-gray-2 bg-surface-base placeholder-ink-gray-4 hover:border-outline-gray-3 hover:shadow-sm focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0',
    disabled: cn(
      'border bg-surface-gray-1 placeholder-ink-gray-3',
      variant === 'outline' ? 'border-outline-gray-2' : 'border-transparent',
    ),
    ghost: 'border-0 bg-transparent focus:ring-0 focus-visible:outline-none',
  };

  const inputClasses = cn(
    sizeClassMap[size] ?? sizeClassMap.sm,
    variantClasses[effectiveVariant],
    disabled ? 'text-ink-gray-5' : 'text-ink-gray-8',
    // Match frappe: border + shadow focus, not the global 2px ring (see TextInput).
    'block w-full transition-colors focus-visible:outline-none',
  );

  const field = (
    <textarea
      ref={ref}
      id={inputId}
      placeholder={placeholder}
      disabled={disabled}
      value={value}
      rows={rows}
      required={required}
      aria-required={required || undefined}
      aria-invalid={hasError || undefined}
      aria-errormessage={hasError ? errorMessageId : undefined}
      aria-describedby={describedBy}
      onChange={(e) => onValueChange?.(e.target.value)}
      className={cn(inputClasses, hasLabeling ? undefined : className)}
      data-slot="control"
      {...dataAttrs}
      {...rest}
    />
  );

  if (!hasLabeling) return field;

  return (
    <div className={cn('space-y-1.5', className)}>
      <InputLabel id={labelId} htmlFor={inputId} label={label} required={required} />
      {field}
      {showDescription && <InputDescription id={descriptionId} description={description} />}
      {hasError && <InputError id={errorMessageId} lines={errorLines} />}
    </div>
  );
});
