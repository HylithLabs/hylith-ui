'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  InputDescription,
  InputError,
  InputLabel,
  useInputLabeling,
  type InputSize,
} from '@/components/InputLabeling/labeling';
import type { RatingProps, RatingStarState } from './types';
import './Rating.css';

// Ported from frappe-ui's Rating.vue.

const starSizeMap: Record<InputSize, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
};

function colorClass(state: RatingStarState) {
  switch (state) {
    case 'filled':
      return 'text-yellow-500';
    case 'preview':
      return 'text-yellow-200';
    case 'removing':
      return 'text-yellow-300';
    case 'empty':
      return 'text-gray-300 dark:text-gray-600';
  }
}

export function Rating({
  value,
  defaultValue,
  onValueChange,
  max,
  step = 1,
  disabled = false,
  icon,
  renderIcon,
  size = 'sm',
  label,
  description,
  error,
  required,
  id,
  className,
}: RatingProps) {
  const [internal, setInternal] = useState(defaultValue ?? 0);
  const current = value !== undefined ? value : internal;

  const { inputId, labelId, labelledBy, descriptionId, errorMessageId, describedBy, hasError, errorLines, showDescription, dataAttrs } =
    useInputLabeling({ label, description, error, required, id }, { size, disabled });

  const starCount = max ?? 5;
  const isSlider = step === 0.5;
  const sizeClass = starSizeMap[size] ?? starSizeMap.sm;

  const [hovered, setHovered] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const roundToStep = (v: number) => Math.round(v / step) * step;
  const saved = roundToStep(Math.max(0, Math.min(starCount, current ?? 0)));

  const setValue = (v: number) => {
    if (value === undefined) setInternal(v);
    onValueChange?.(v);
  };

  function halfState(half: number): RatingStarState {
    if (hovered === null) return half <= saved ? 'filled' : 'empty';
    if (half <= Math.min(saved, hovered)) return 'filled';
    if (half <= hovered) return 'preview';
    if (half <= saved) return 'removing';
    return 'empty';
  }

  function hitTestValue(e: React.MouseEvent, index: number) {
    if (step !== 0.5) return index;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return e.clientX - rect.left < rect.width / 2 ? index - 0.5 : index;
  }

  function commit(next: number) {
    let v = Math.max(0, Math.min(starCount, roundToStep(next)));
    if (v === saved) v = 0; // click the selected star to clear
    setValue(v);
  }

  function starTabIndex(index: number) {
    if (isSlider || disabled) return -1;
    const selected = Math.ceil(saved);
    const tabbable = selected > 0 ? selected : 1;
    return index === tabbable ? 0 : -1;
  }

  function onKeydown(e: React.KeyboardEvent) {
    if (disabled) return;
    if (isSlider) {
      let next: number | null = null;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowUp': next = Math.min(starCount, saved + step); break;
        case 'ArrowLeft': case 'ArrowDown': next = Math.max(0, saved - step); break;
        case 'Home': next = 0; break;
        case 'End': next = starCount; break;
        case 'PageUp': next = Math.min(starCount, saved + 1); break;
        case 'PageDown': next = Math.max(0, saved - 1); break;
        default: if (/^[0-9]$/.test(e.key)) next = Math.min(starCount, parseInt(e.key, 10));
      }
      if (next !== null) { e.preventDefault(); setValue(next); }
      return;
    }
    const cur = focusedIndex || Math.max(1, Math.min(starCount, Math.ceil(saved) || 1));
    let next: number | null = null;
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': next = Math.min(starCount, cur + 1); break;
      case 'ArrowLeft': case 'ArrowUp': next = Math.max(1, cur - 1); break;
      case 'Home': next = 1; break;
      case 'End': next = starCount; break;
      case ' ': case 'Enter': next = cur; break;
      default:
        if (/^[0-9]$/.test(e.key)) {
          const n = parseInt(e.key, 10);
          if (n === 0) { e.preventDefault(); setValue(0); return; }
          next = Math.min(starCount, n);
        }
    }
    if (next !== null) {
      e.preventDefault();
      setValue(next);
      setFocusedIndex(next);
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus());
    }
  }

  const half = (index: number, side: 'left' | 'right') => {
    const state = side === 'left' ? halfState(index - 0.5) : halfState(index);
    const ctx = {
      index, side, state,
      leftState: halfState(index - 0.5),
      rightState: halfState(index),
      value: saved, previewValue: hovered, max: starCount,
    };
    const content: ReactNode = renderIcon ? renderIcon(ctx) : (icon ?? <Star fill="currentColor" className="rating-icon" />);
    return (
      <span className={cn('rating-half', side === 'left' ? 'rating-half-left' : 'rating-half-right', colorClass(state))} data-state={state} aria-hidden="true">
        {content}
      </span>
    );
  };

  const stars = (
    <div
      id={inputId}
      ref={rootRef}
      className={cn('rating-stars shrink-0 gap-0.5 rounded-1 leading-none', label || description || hasError ? 'flex w-fit' : cn('inline-flex', className))}
      role={isSlider ? 'slider' : 'radiogroup'}
      tabIndex={isSlider ? (disabled ? -1 : 0) : undefined}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-errormessage={hasError ? errorMessageId : undefined}
      aria-required={!isSlider && required ? true : undefined}
      aria-invalid={hasError || undefined}
      aria-disabled={disabled || undefined}
      aria-orientation={isSlider ? 'horizontal' : undefined}
      aria-valuemin={isSlider ? 0 : undefined}
      aria-valuemax={isSlider ? starCount : undefined}
      aria-valuenow={isSlider ? saved : undefined}
      data-slot="control"
      onMouseLeave={() => setHovered(null)}
      onKeyDown={onKeydown}
      {...dataAttrs}
    >
      {Array.from({ length: starCount }, (_, i) => i + 1).map((index) => (
        <button
          key={index}
          type="button"
          className={cn('rating-star relative inline-flex shrink-0 rounded-1', sizeClass, disabled ? 'cursor-default' : 'cursor-pointer')}
          data-index={index}
          data-state={halfState(index)}
          tabIndex={starTabIndex(index)}
          role={isSlider ? undefined : 'radio'}
          aria-checked={isSlider ? undefined : index === saved}
          aria-label={isSlider ? undefined : `${index} of ${starCount}`}
          onPointerMove={(e) => !disabled && setHovered(hitTestValue(e, index))}
          onClick={(e) => !disabled && commit(hitTestValue(e, index))}
          onFocus={() => setFocusedIndex(index)}
        >
          {half(index, 'left')}
          {half(index, 'right')}
        </button>
      ))}
    </div>
  );

  if (!label && !description && !hasError) return stars;

  return (
    <div className={cn('space-y-1', className)}>
      <InputLabel id={labelId} label={label} required={required} />
      {stars}
      {showDescription && <InputDescription id={descriptionId} description={description} />}
      {hasError && <InputError id={errorMessageId} lines={errorLines} />}
    </div>
  );
}
