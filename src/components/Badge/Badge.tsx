import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { BadgeProps } from './types';

// The semantic scale is consistent across all themes — gray is the only
// exception (`-10`/`-6` steps, since gray needs more headroom). Class names are
// literal so Tailwind's scanner inlines them.
const themeClasses = {
  gray: {
    solid: 'text-ink-base bg-surface-gray-10',
    subtle: 'text-ink-gray-6 bg-surface-gray-2',
    outline: 'text-ink-gray-6 border border-outline-gray-2',
    ghost: 'text-ink-gray-6',
  },
  blue: {
    solid: 'text-white bg-surface-blue-7',
    subtle: 'text-ink-blue-7 bg-surface-blue-2',
    outline: 'text-ink-blue-7 border border-outline-blue-3',
    ghost: 'text-ink-blue-7',
  },
  green: {
    solid: 'text-white bg-surface-green-7',
    subtle: 'text-ink-green-7 bg-surface-green-2',
    outline: 'text-ink-green-7 border border-outline-green-3',
    ghost: 'text-ink-green-7',
  },
  amber: {
    solid: 'text-white bg-surface-amber-7',
    subtle: 'text-ink-amber-7 bg-surface-amber-2',
    outline: 'text-ink-amber-7 border border-outline-amber-3',
    ghost: 'text-ink-amber-7',
  },
  red: {
    solid: 'text-white bg-surface-red-7',
    subtle: 'text-ink-red-7 bg-surface-red-2',
    outline: 'text-ink-red-7 border border-outline-red-3',
    ghost: 'text-ink-red-7',
  },
  violet: {
    solid: 'text-white bg-surface-violet-7',
    subtle: 'text-ink-violet-7 bg-surface-violet-2',
    outline: 'text-ink-violet-7 border border-outline-violet-3',
    ghost: 'text-ink-violet-7',
  },
} as const;

const sizeClasses = {
  sm: 'h-4 px-1.5 text-xs',
  md: 'h-5 px-1.5 text-xs',
  lg: 'h-6 px-2 text-[13px] tracking-[0.02em]',
} as const;

type DivProps = Omit<HTMLAttributes<HTMLDivElement>, keyof BadgeProps | 'children' | 'prefix'>;

export function Badge({
  theme = 'gray',
  size = 'md',
  variant = 'subtle',
  label,
  prefix,
  suffix,
  className,
  children,
  ...rest
}: BadgeProps & DivProps & { className?: string; children?: ReactNode }) {
  // A value outside the union degrades to the prop's default.
  const themeVariants = themeClasses[theme] ?? themeClasses.gray;
  const variantClasses = themeVariants[variant] ?? themeVariants.subtle;
  const iconSize = size === 'lg' ? 'size-3' : 'size-2.5';

  return (
    <div
      className={cn(
        'inline-flex select-none items-center gap-1 overflow-clip rounded-full leading-tighter whitespace-nowrap',
        variantClasses,
        sizeClasses[size] ?? sizeClasses.md,
        className,
      )}
      {...rest}
    >
      {prefix != null && (
        <div className={cn('inline-flex shrink-0 items-center justify-center', iconSize)}>
          {prefix}
        </div>
      )}
      {children ?? label?.toString()}
      {suffix != null && (
        <div className={cn('inline-flex shrink-0 items-center justify-center', iconSize)}>
          {suffix}
        </div>
      )}
    </div>
  );
}
