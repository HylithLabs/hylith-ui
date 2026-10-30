'use client';

import { useRef } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '@/lib/cn';
import { InputDescription, InputError, InputLabel, useInputLabeling } from '@/components/InputLabeling/labeling';
import { RadioGroupContext, type RadioGroupProps, type RadioValue } from './types';

// Ported from frappe-ui's RadioGroup.vue. reka RadioGroupRoot ->
// @radix-ui/react-radio-group. Group-level size/padded/disabled reach each
// Radio through context.
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  size = 'sm',
  padded = false,
  disabled = false,
  orientation = 'vertical',
  loop,
  name,
  label,
  description,
  error,
  required,
  id,
  className,
  children,
}: RadioGroupProps) {
  const { labelId, descriptionId, errorMessageId, hasError, errorLines, showDescription } = useInputLabeling(
    { label, description, error, required, id },
    { size, disabled },
  );

  // Maps stringified values back to their original typed value on change.
  const valueMap = useRef(new Map<string, RadioValue>());
  const register = (v: RadioValue) => {
    const key = String(v);
    valueMap.current.set(key, v);
    return key;
  };

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <InputLabel id={labelId} label={label} required={required} color="gray-7" disabled={disabled} />}
      <RadioGroupContext.Provider value={{ size, padded, disabled, register }}>
        <RadioGroupPrimitive.Root
          value={value !== undefined ? String(value) : undefined}
          defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
          onValueChange={(str) => onValueChange?.(valueMap.current.get(str) ?? str)}
          orientation={orientation}
          loop={loop}
          disabled={disabled}
          name={name}
          className={cn('flex gap-1', orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap items-center')}
          aria-describedby={hasError ? errorMessageId : undefined}
          aria-invalid={hasError || undefined}
        >
          {children}
        </RadioGroupPrimitive.Root>
      </RadioGroupContext.Provider>
      {showDescription && <InputDescription id={descriptionId} description={description} disabled={disabled} />}
      {hasError && <InputError id={errorMessageId} lines={errorLines} />}
    </div>
  );
}
