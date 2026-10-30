import type { ReactNode } from 'react';

export interface BadgeProps {
  /** Visual color theme of the badge. */
  theme?: 'gray' | 'blue' | 'green' | 'amber' | 'red' | 'violet';
  /** Controls the size of the badge. */
  size?: 'sm' | 'md' | 'lg';
  /** Visual style of the badge. */
  variant?: 'solid' | 'subtle' | 'outline' | 'ghost';
  /** Content displayed inside the badge. Overridden by children. */
  label?: string | number;
  /** Content shown before the badge label. */
  prefix?: ReactNode;
  /** Content shown after the badge label. */
  suffix?: ReactNode;
}
