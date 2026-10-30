'use client';

import { useContext, useId } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '@/lib/cn';
import { RadioGroupContext, type RadioProps } from './types';

// Ported from frappe-ui's Radio.vue. The whole row is the control (reka/Radix
// renders it as role=radio); the circle is drawn with border width + color and
// the checked ring is applied via group-data-[state=checked].
export function Radio({ value, disabled: ownDisabled, label, description, id, children }: RadioProps) {
  const group = useContext(RadioGroupContext);
  if (!group) throw new Error('[hylith-ui] <Radio> must be used inside a <RadioGroup>.');

  const { size, padded, disabled: groupDisabled, register } = group;
  const disabled = groupDisabled || ownDisabled;
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const labelId = `${inputId}-label`;
  const descriptionId = `${inputId}-description`;
  const hasDescription = Boolean(description);
  const radioValue = register(value);

  const rowClasses = cn(
    'group flex items-start gap-2 rounded-4 text-start transition-colors focus:outline-none focus-visible:focus-ring',
    disabled ? 'cursor-not-allowed' : 'cursor-pointer',
    padded &&
      (hasDescription
        ? size === 'md'
          ? 'px-3 py-2'
          : 'px-1.5 py-1.5'
        : size === 'md'
          ? 'h-8 items-center px-3'
          : size === 'sm'
            ? 'h-7 items-center px-1.5'
            : 'h-6 items-center px-1.5'),
    padded && !disabled && 'hover:bg-surface-gray-3 active:bg-surface-gray-4',
  );

  const control =
    size === 'md'
      ? { size: 'size-4 group-data-[state=checked]:border-[4.5px]', offset: 'mt-[2.5px]' }
      : size === 'sm'
        ? { size: 'size-3.5 group-data-[state=checked]:border-4', offset: 'mt-[3.5px]' }
        : { size: 'size-[13px] group-data-[state=checked]:border-[3.7px]', offset: 'mt-1' };

  const circleClasses = cn(
    'box-border shrink-0 rounded-full border bg-surface-base transition-colors',
    hasDescription || !padded ? control.offset : '',
    control.size,
    disabled
      ? 'border-outline-gray-3 bg-surface-base group-data-[state=checked]:border-[color:var(--surface-gray-5)]'
      : cn(
          'border-outline-gray-4 group-hover:border-outline-gray-5 group-active:border-outline-gray-6',
          'group-data-[state=checked]:border-[color:var(--surface-gray-10)]',
        ),
  );

  return (
    <RadioGroupPrimitive.Item
      id={inputId}
      value={radioValue}
      disabled={disabled}
      aria-labelledby={label || children ? labelId : undefined}
      aria-describedby={hasDescription ? descriptionId : undefined}
      className={rowClasses}
      data-slot="control"
      data-size={size}
    >
      <span className={circleClasses} aria-hidden="true" />
      <span className="flex flex-col items-start gap-0.5 text-start">
        {(label || children) && (
          <span id={labelId} data-slot="label" className={cn('block select-none text-base leading-normal', disabled ? 'text-ink-gray-4' : 'text-ink-gray-7')}>
            {children ?? label}
          </span>
        )}
        {hasDescription && (
          <span id={descriptionId} data-slot="description" className={cn('block select-none text-sm leading-normal', disabled ? 'text-ink-gray-3' : 'text-ink-gray-5')}>
            {description}
          </span>
        )}
      </span>
    </RadioGroupPrimitive.Item>
  );
}
