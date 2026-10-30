'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
} from '@/components/InputLabeling/labeling';
import type { InputSize, InputVariant, TextInputProps } from './types';

// Ported from frappe-ui's TextInput.vue.

// Heights are fixed, not derived from line-height: 24/28/32/40px.
const sizeClassesBySize: Record<InputSize, string> = {
  xs: 'text-xs rounded-3 h-6',
  sm: 'text-base rounded-4 h-7',
  md: 'text-base rounded-4 h-8',
  lg: 'text-lg rounded-5 h-10',
};

const prefixPaddingBySize: Record<InputSize, string> = {
  xs: 'ps-1.5', sm: 'ps-2', md: 'ps-2.5', lg: 'ps-3',
};
const suffixPaddingBySize: Record<InputSize, string> = {
  xs: 'pe-1.5', sm: 'pe-2', md: 'pe-2.5', lg: 'pe-3',
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    type = 'text',
    size = 'sm',
    variant = 'subtle',
    placeholder,
    disabled = false,
    value,
    onValueChange,
    prefix,
    suffix,
    renderLabel,
    descriptionContent,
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
  } = useInputLabeling(
    { label, description, error, required, id },
    {
      size,
      variant,
      disabled,
      hasLabelSlot: Boolean(renderLabel),
      hasDescriptionSlot: Boolean(descriptionContent),
    },
  );

  const hasLabeling = Boolean(label || renderLabel || description || descriptionContent || hasError);
  const textColor = disabled ? 'text-ink-gray-5' : 'text-ink-gray-8';

  const paddingBySize: Record<InputSize, string[]> = {
    xs: ['py-1', prefix ? 'ps-7' : 'ps-1.5', suffix ? 'pe-7' : 'pe-1.5'],
    sm: ['py-1.5', prefix ? 'ps-8' : 'ps-2', suffix ? 'pe-8' : 'pe-2'],
    md: ['py-1.5', prefix ? 'ps-9' : 'ps-2.5', suffix ? 'pe-9' : 'pe-2.5'],
    lg: ['py-1.5', prefix ? 'ps-10' : 'ps-3', suffix ? 'pe-10' : 'pe-3'],
  };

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
    sizeClassesBySize[size] ?? sizeClassesBySize.sm,
    ...(paddingBySize[size] ?? paddingBySize.sm),
    variantClasses[effectiveVariant],
    textColor,
    // frappe focuses inputs with a border + subtle shadow, not the global 2px
    // focus ring — @tailwindcss/forms suppresses that ring on form controls
    // there. Without the forms plugin, suppress it here so the input doesn't
    // show both the ring and the border/shadow (the "flashy" double focus).
    'leading-tighter transition-colors w-full dark:[color-scheme:dark] focus-visible:outline-none',
  );

  const inputRow = (
    <div className={cn('relative flex items-center', hasLabeling ? undefined : className)}>
      {prefix != null && (
        <div className={cn('absolute inset-y-0 start-0 flex items-center', textColor, prefixPaddingBySize[size])}>
          {prefix}
        </div>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        required={required}
        aria-required={required || undefined}
        aria-invalid={hasError || undefined}
        aria-errormessage={hasError ? errorMessageId : undefined}
        aria-describedby={describedBy}
        onChange={(e) => onValueChange?.(e.target.value)}
        className={inputClasses}
        autoComplete="off"
        data-slot="control"
        {...dataAttrs}
        {...rest}
      />
      {suffix != null && (
        <div className={cn('absolute inset-y-0 end-0 flex items-center', textColor, suffixPaddingBySize[size])}>
          {suffix}
        </div>
      )}
    </div>
  );

  if (!hasLabeling) return inputRow;

  return (
    <div className={cn('space-y-1.5', className)}>
      {(label || renderLabel) && (
        <InputLabel id={labelId} htmlFor={inputId} label={label} required={required}>
          {renderLabel?.({ required: Boolean(required) })}
        </InputLabel>
      )}
      {inputRow}
      {(showDescription || descriptionContent) && (
        <InputDescription id={descriptionId} description={description}>
          {descriptionContent}
        </InputDescription>
      )}
      {hasError && <InputError id={errorMessageId} lines={errorLines} />}
    </div>
  );
});
