import type { ReactNode } from 'react';
import type { InputLabelingProps, InputSize } from '../InputLabeling/labeling';

export type RatingStarState = 'filled' | 'preview' | 'removing' | 'empty';

export interface RatingIconSlotProps {
  index: number;
  side: 'left' | 'right';
  state: RatingStarState;
  leftState: RatingStarState;
  rightState: RatingStarState;
  value: number;
  previewValue: number | null;
  max: number;
}

export interface RatingProps extends InputLabelingProps {
  /** Current rating value, 0..max, in increments of step. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Number of stars. Defaults to 5. */
  max?: number;
  /** Granularity: 1 for whole stars, 0.5 for half stars. */
  step?: 1 | 0.5;
  disabled?: boolean;
  /** Custom icon node for every star (defaults to a filled star). */
  icon?: ReactNode;
  /** Per-half icon renderer (for emoji/position-specific content). */
  renderIcon?: (props: RatingIconSlotProps) => ReactNode;
  size?: InputSize;
  className?: string;
}
