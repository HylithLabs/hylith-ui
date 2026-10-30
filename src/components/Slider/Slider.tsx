'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
} from '@/components/InputLabeling/labeling';
import type { SliderHandle, SliderProps, SliderValue } from './types';

// Ported from frappe-ui's Slider.vue.
// reka Slider* -> @radix-ui/react-slider.

const rootOnlyAria = new Set(['aria-hidden']);

function hasCallerWidth(className?: string) {
  return (className ?? '')
    .split(/\s+/)
    .some((token) => token && !token.includes(':') && /^!?-?w-/.test(token));
}

export const Slider = forwardRef<SliderHandle, SliderProps>(function Slider(
  {
    step = 1,
    max = 100,
    min = 0,
    size = 'sm',
    disabled = false,
    value,
    defaultValue,
    onValueChange,
    onValueCommit,
    label,
    description,
    error,
    required,
    id,
    renderLabel,
    descriptionContent,
    className,
    style,
    ...rest
  },
  ref,
) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const [uncontrolled, setUncontrolled] = useState<SliderValue>(defaultValue ?? []);
  const model = value !== undefined ? value : uncontrolled;
  const sliderValue: SliderValue = model.length ? model : [min];

  const labeling = useInputLabeling(
    { label, description, error, required, id },
    {
      size,
      disabled,
      hasLabelSlot: Boolean(renderLabel),
      hasDescriptionSlot: Boolean(descriptionContent),
    },
  );

  useImperativeHandle(ref, () => ({
    focus(options?: FocusOptions) {
      rootRef.current?.querySelector<HTMLElement>('[role="slider"]')?.focus(options);
    },
  }));

  const callerAria: Record<string, unknown> = {};
  const rootRest: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(rest)) {
    if (key.startsWith('aria-') && !rootOnlyAria.has(key)) callerAria[key] = entry;
    else rootRest[key] = entry;
  }

  const hidden = rest['aria-hidden'] === true || rest['aria-hidden'] === 'true';
  const callerLabelledBy = rest['aria-labelledby'] as string | undefined;
  const callerLabel = rest['aria-label'] as string | undefined;
  const thumbLabelledBy = callerLabelledBy
    ? callerLabelledBy
    : callerLabel
      ? undefined
      : labeling.labelledBy;

  const thumbDisabled = disabled || rest['aria-disabled'] === true || rest['aria-disabled'] === 'true' ? true : undefined;
  const thumbErrorMessage = labeling.hasError ? labeling.errorMessageId : (rest['aria-errormessage'] as string | undefined);
  const thumbInvalid = labeling.hasError || rest['aria-invalid'] === true || rest['aria-invalid'] === 'true' ? true : undefined;
  const thumbDescribedBy =
    [labeling.describedBy, rest['aria-describedby'] as string | undefined].filter(Boolean).join(' ') || undefined;

  const isRange = sliderValue.length > 1;
  function thumbPart(index: number) {
    const count = sliderValue.length;
    return count === 2 ? ['minimum', 'maximum'][index] : `value ${index + 1} of ${count}`;
  }
  function thumbPartId(index: number) {
    return `${labeling.inputId}-thumb-${index}`;
  }
  function thumbLabelledByFor(index: number) {
    if (!thumbLabelledBy) return undefined;
    return isRange ? `${thumbLabelledBy} ${thumbPartId(index)}` : thumbLabelledBy;
  }
  function thumbNameFor(index: number) {
    if (!isRange) return callerLabel;
    if (thumbLabelledBy) return undefined;
    if (!callerLabel) return undefined;
    return `${callerLabel} ${thumbPart(index)}`;
  }

  const hasLabeling = Boolean(label || renderLabel || labeling.rendersDescription || labeling.hasError);
  const widthOnCaller = hasCallerWidth(className);
  const isBidirectional = min < 0 && max > 0;

  const range = max - min || 1;
  const zeroPos = -min / range;
  const thumbPositions = sliderValue.map((v) => (v - min) / range);
  const allPositions = thumbPositions.length === 1 ? [zeroPos, thumbPositions[0]] : thumbPositions;
  const bidirectionalStyle = {
    left: `${Math.min(...allPositions) * 100}%`,
    right: `${(1 - Math.max(...allPositions)) * 100}%`,
  };

  function commit(next: SliderValue) {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  }

  const control = (
    <SliderPrimitive.Root
      ref={rootRef}
      id={labeling.inputId}
      value={sliderValue}
      onValueChange={commit}
      onValueCommit={onValueCommit}
      max={max}
      min={min}
      step={step}
      disabled={disabled}
      data-slot="control"
      inert={hidden || undefined}
      className={cn(
        'relative flex select-none touch-none items-center',
        size === 'md' ? 'h-5' : 'h-4',
        (hasLabeling || !widthOnCaller) && 'w-full',
        !hasLabeling && className,
      )}
      style={hasLabeling ? undefined : style}
      {...labeling.dataAttrs}
      {...rootRest}
    >
      <SliderPrimitive.Track
        className={cn(
          'relative grow rounded-4',
          size === 'md' ? 'h-1.5' : 'h-1',
          disabled ? 'bg-surface-gray-2' : 'bg-surface-gray-3',
        )}
      >
        {!isBidirectional ? (
          <SliderPrimitive.Range className={cn('absolute h-full rounded-4', disabled ? 'bg-surface-gray-4' : 'bg-surface-gray-10')} />
        ) : (
          <div
            className={cn('absolute h-full rounded-4', disabled ? 'bg-surface-gray-4' : 'bg-surface-gray-10')}
            style={bidirectionalStyle}
            data-orientation="horizontal"
            data-disabled={disabled ? '' : undefined}
          />
        )}
      </SliderPrimitive.Track>
      {isRange && thumbLabelledBy
        ? sliderValue.map((_, index) => (
            <span key={`part-${index}`} id={thumbPartId(index)} className="sr-only">
              {thumbPart(index)}
            </span>
          ))
        : null}
      {sliderValue.map((_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          className={cn(
              'rounded-full bg-surface-base shadow-md ring-gray-600/20 transition-shadow duration-200 ease-out hover:ring-[6px] focus:outline-none dark:bg-surface-gray-10 dark:ring-gray-100/20',
              size === 'md' ? 'size-5' : 'size-4',
              disabled ? 'cursor-not-allowed opacity-60 hover:ring-0' : 'cursor-pointer',
            )}
            {...(callerAria as object)}
            aria-label={thumbNameFor(index)}
            aria-labelledby={thumbLabelledByFor(index)}
            aria-describedby={thumbDescribedBy}
            aria-errormessage={thumbErrorMessage}
            aria-invalid={thumbInvalid || undefined}
            aria-disabled={thumbDisabled || undefined}
          />
      ))}
    </SliderPrimitive.Root>
  );

  if (!hasLabeling) return control;

  return (
    <div className={cn('space-y-1.5', !widthOnCaller && 'w-full', className)} style={style}>
      {(label || renderLabel) && (
        <InputLabel id={labeling.labelId} htmlFor={labeling.inputId} label={label} required={required}>
          {renderLabel?.({ required: Boolean(required) })}
        </InputLabel>
      )}
      {control}
      {(labeling.showDescription || descriptionContent) && (
        <InputDescription id={labeling.descriptionId} description={description}>
          {descriptionContent}
        </InputDescription>
      )}
      {labeling.hasError && <InputError id={labeling.errorMessageId} lines={labeling.errorLines} />}
    </div>
  );
});
