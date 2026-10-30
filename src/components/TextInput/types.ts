import type { InputHTMLAttributes, ReactNode } from 'react';
import type { InputLabelingProps } from '../InputLabeling/labeling';

export type InputSize = 'xs' | 'sm' | 'md' | 'lg';
export type InputVariant = 'subtle' | 'outline' | 'ghost';

export interface TextInputProps
  extends InputLabelingProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'value' | 'onChange' | 'id'> {
  /** HTML input type. */
  type?: string;
  /** Visual size of the input. */
  size?: InputSize;
  /** Style variant of the input. */
  variant?: InputVariant;
  placeholder?: string;
  disabled?: boolean;
  /** Bound value. */
  value?: string | number;
  /** Called with the new value on input. */
  onValueChange?: (value: string) => void;
  /** Content rendered before the input (left side). */
  prefix?: ReactNode;
  /** Content rendered after the input (right side). */
  suffix?: ReactNode;
  /** Replaces the label text and required marker. Receives `{ required }`. */
  renderLabel?: (props: { required: boolean }) => ReactNode;
  /** Replaces the description. Still shown when `error` is set, above the error. */
  descriptionContent?: ReactNode;
  className?: string;
}
