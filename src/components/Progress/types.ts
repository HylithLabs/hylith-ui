import type { ReactNode } from 'react';

export interface ProgressProps {
  /** Current progress value, 0–100. */
  value: number;
  /** Size of the progress bar. */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Optional text label above the bar. */
  label?: string;
  /** Show the value as a percentage on the right of the label. */
  hint?: boolean;
  /** Custom hint content (replaces the default percentage). */
  hintContent?: ReactNode;
  /** Number of interval markers; omit for a continuous bar. */
  intervals?: number;
  className?: string;
}
