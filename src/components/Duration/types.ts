import type { FocusEventHandler, KeyboardEventHandler, ReactNode } from 'react';
import type { InputLabelingProps } from '../InputLabeling/labeling';
import type { InputSize, InputVariant } from '../TextInput';

export type DurationFormatPreset = 'short' | 'long' | 'colon';
/** A named preset, or a token template such as `hh:mm:ss`. */
export type DurationFormat = DurationFormatPreset | (string & {});

export interface DurationProps extends InputLabelingProps {
  /** The duration value in seconds. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  placeholder?: string;
  format?: DurationFormat;
  size?: InputSize;
  variant?: InputVariant;
  disabled?: boolean;
  className?: string;
  renderLabel?: (props: { required: boolean }) => ReactNode;
  descriptionContent?: ReactNode;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
}

export interface DurationHandle {
  focus: (options?: FocusOptions) => void;
}
