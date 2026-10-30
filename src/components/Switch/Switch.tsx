'use client';

import { cloneElement, isValidElement } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
} from '@/components/InputLabeling/labeling';
import type { SwitchProps, SwitchSize } from './types';

// Ported from frappe-ui's Switch.vue. reka-ui SwitchRoot/SwitchThumb ->
// @radix-ui/react-switch. The `padded` clickable-row surface is not yet ported.

export type { SwitchProps, SwitchSize };

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
  size = 'sm',
  controlPosition = 'end',
  icon,
  label,
  description,
  error,
  required,
  id,
  className,
  ...rest
}: SwitchProps) {
  const { inputId, labelId, descriptionId, errorMessageId, describedBy, hasError, errorLines, showDescription, dataAttrs } =
    useInputLabeling({ label, description, error, required, id }, { size, disabled, state: checked ? 'checked' : 'unchecked' });

  const on = checked ?? defaultChecked ?? false;

  const trackClasses = cn(
    'relative inline-flex flex-shrink-0 cursor-pointer items-center rounded-full border-transparent transition-colors duration-100 ease-in-out',
    'disabled:cursor-not-allowed disabled:bg-surface-gray-3',
    on
      ? 'bg-surface-gray-10 enabled:hover:bg-surface-gray-9 active:bg-surface-gray-8'
      : 'bg-surface-gray-4 enabled:hover:bg-surface-gray-5 active:bg-surface-gray-6',
    size === 'md' ? 'h-5 w-8 border-[3px]' : size === 'sm' ? 'h-4 w-[26px] border-2' : 'h-3.5 w-[24px] border-2',
  );

  const thumbClasses = cn(
    'pointer-events-none inline-block transform rounded-full bg-surface-base shadow ring-0 transition duration-100 ease-in-out',
    size === 'md' ? 'h-3.5 w-3.5' : size === 'sm' ? 'h-3 w-3' : 'h-2.5 w-2.5',
    on ? (size === 'md' ? 'translate-x-3 rtl:-translate-x-3' : 'translate-x-2.5 rtl:-translate-x-2.5') : 'translate-x-0',
  );

  const control = (
    <SwitchPrimitive.Root
      id={inputId}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={trackClasses}
      data-slot="control"
      aria-required={required || undefined}
      aria-invalid={hasError || undefined}
      aria-errormessage={hasError ? errorMessageId : undefined}
      aria-describedby={describedBy}
      {...dataAttrs}
      {...rest}
    >
      <SwitchPrimitive.Thumb className={thumbClasses} />
    </SwitchPrimitive.Root>
  );

  const hasLabel = Boolean(label);
  const hasDescription = Boolean(description) || hasError;

  // Bare switch (no label / description).
  if (!hasLabel && !hasDescription) {
    return <div className={cn('flex', className)}>{control}</div>;
  }

  const switchStart = controlPosition === 'start';

  const groupClasses = hasDescription
    ? cn('flex items-center', switchStart ? 'flex-row-reverse justify-end' : 'justify-between', size === 'md' ? 'gap-x-3.5' : 'gap-x-2.5')
    : cn('flex items-center', switchStart ? 'flex-row-reverse justify-end gap-x-2.5' : 'justify-between gap-x-3', 'py-1.5 rounded-4', disabled ? 'cursor-not-allowed' : 'cursor-pointer');

  const iconEl =
    icon != null
      ? isValidElement(icon)
        ? cloneElement(icon as React.ReactElement<{ className?: string }>, {
            className: cn('me-2 size-4 shrink-0 text-ink-gray-6', (icon as React.ReactElement<{ className?: string }>).props.className),
          })
        : icon
      : null;

  return (
    <div className={cn('flex flex-col', className)}>
      <div className={groupClasses}>
        <div className="flex items-center">
          {iconEl}
          <InputLabel
            id={labelId}
            htmlFor={inputId}
            label={label}
            required={required}
            color="gray-7"
            disabled={disabled}
            className={cn('leading-tight select-none', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
          />
        </div>
        {control}
      </div>
      {(showDescription || hasError) && (
        <div className="mt-0.5">
          {showDescription && <InputDescription id={descriptionId} description={description} disabled={disabled} />}
          {hasError && <InputError id={errorMessageId} lines={errorLines} />}
        </div>
      )}
    </div>
  );
}
