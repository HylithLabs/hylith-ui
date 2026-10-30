import { cn } from '@/lib/cn';
import type { ProgressProps } from './types';

// Ported from frappe-ui's Progress.vue. reka ProgressRoot/Indicator become a
// plain progressbar element; the continuous fill slides via translateX (a
// composited transform) rather than animating width.
const MIN = 0;
const MAX = 100;

export function Progress({ value, size = 'sm', label = '', hint = false, hintContent, intervals, className }: ProgressProps) {
  const clamped = Math.min(Math.max(Number(value), MIN), MAX);
  const fillOffset = clamped - MAX; // 0 when full, -100 when empty
  const valueLabel = label || `${Math.round(clamped)}%`;
  const filledIntervals = Math.round((clamped / MAX) * (intervals ?? 0));

  const heightClass = { sm: 'h-[2px]', md: 'h-1', lg: 'h-2', xl: 'h-3' }[size];

  return (
    <div className={cn('w-full space-y-[10px]', className)}>
      {(label || hint || hintContent) && (
        <div className="flex items-baseline justify-between">
          {label ? <span className="text-base-medium text-ink-gray-8">{label}</span> : <span />}
          {(hint || hintContent) && (
            <span className="self-end">
              {hintContent ?? <span className="text-base-medium text-ink-gray-4">{Math.round(clamped)}%</span>}
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuetext={valueLabel}
        className={cn(
          'transform-gpu overflow-hidden rounded-7',
          heightClass,
          intervals ? 'flex space-x-1' : 'bg-surface-gray-2',
        )}
      >
        {!intervals ? (
          <div
            className="h-full w-full bg-surface-gray-10 transition-transform duration-[660ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(${fillOffset}%)` }}
          />
        ) : (
          Array.from({ length: intervals }, (_, i) => (
            <div key={i} className={cn('h-full w-full', i < filledIntervals ? 'bg-surface-gray-10' : 'bg-surface-gray-2')} />
          ))
        )}
      </div>
    </div>
  );
}
