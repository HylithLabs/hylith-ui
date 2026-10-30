import { type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import './Spinner.css';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';

export type SpinnerProps = {
  size?: SpinnerSize;
  /** Fixed color; omit to inherit the current text color. */
  theme?: 'gray' | 'red';
  /** Draw a faint full-circle track behind the arc. */
  track?: boolean;
  className?: string;
};

// px diameter, ring thickness and inner padding per size, matching the Figma
// sizes (the ring is inset from the box edge by `inset`, 7.5% of the diameter).
const sizeMap: Record<SpinnerSize, { px: number; thickness: number; inset: number }> = {
  xs: { px: 12, thickness: 1.5, inset: 0.9 },
  sm: { px: 14, thickness: 2, inset: 1.05 },
  md: { px: 16, thickness: 2, inset: 1.2 },
  lg: { px: 20, thickness: 2, inset: 1.5 },
};

export function Spinner({ size, theme, track = false, className }: SpinnerProps) {
  // No `theme` → inherit the current text color (customizable with a text-*
  // class on the spinner or a parent).
  const colorClass =
    theme == null ? null : { gray: 'text-ink-gray-8', red: 'text-ink-red-7' }[theme];

  // Fixed sizing applies only when `size` is a valid SpinnerSize. Otherwise the
  // spinner is sized by CSS — a width/height class or inline style — falling
  // back to the 16px width/height attributes, which any CSS wins over.
  const spec = size != null ? sizeMap[size] : undefined;
  const style = spec
    ? ({
        width: `${spec.px}px`,
        height: `${spec.px}px`,
        '--hui-spinner-thickness': `${spec.thickness}px`,
        '--hui-spinner-mask-thickness': `${spec.thickness}px`,
        '--hui-spinner-inset': `${spec.inset}px`,
      } as CSSProperties)
    : undefined;

  return (
    <svg
      className={cn('hui-spinner inline-block shrink-0', colorClass, track && 'hui-spinner--track', className)}
      width="16"
      height="16"
      role="status"
      aria-label="Loading"
      style={style}
    />
  );
}
