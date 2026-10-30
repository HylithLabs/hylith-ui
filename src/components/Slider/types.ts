import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { InputLabelingProps } from '../InputLabeling/labeling';

/** One number per handle. `[25]` is a single value, `[20, 80]` is a range. */
export type SliderValue = number[];
export type SliderSize = 'sm' | 'md';

export interface SliderProps
  extends InputLabelingProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'defaultValue' | 'onChange' | 'children' | 'id'> {
  step?: number;
  max?: number;
  min?: number;
  size?: SliderSize;
  disabled?: boolean;
  /** Current value. An empty or missing value shows one handle at `min`. */
  value?: SliderValue;
  defaultValue?: SliderValue;
  onValueChange?: (value: SliderValue) => void;
  /** Fired once when the user finishes dragging, and on each key press. */
  onValueCommit?: (value: SliderValue) => void;
  renderLabel?: (props: { required: boolean }) => ReactNode;
  descriptionContent?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface SliderHandle {
  /** Moves focus to the thumb. A range slider focuses its first thumb. */
  focus: (options?: FocusOptions) => void;
}
