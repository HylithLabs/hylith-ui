import { createContext } from 'react';
import type { ReactNode } from 'react';
import type { InputLabelingProps, ToggleSize } from '../InputLabeling/labeling';

export type RadioValue = string | number | boolean;

export interface RadioGroupProps extends InputLabelingProps {
  value?: RadioValue;
  defaultValue?: RadioValue;
  onValueChange?: (value: RadioValue) => void;
  /** Size of every radio in the group. */
  size?: ToggleSize;
  /** Wraps each option in a clickable surface. */
  padded?: boolean;
  /** Disables every radio in the group. */
  disabled?: boolean;
  /** Layout + arrow-key axis. */
  orientation?: 'vertical' | 'horizontal';
  /** Arrow-key navigation wraps. */
  loop?: boolean;
  /** Native name for the hidden form input. */
  name?: string;
  className?: string;
  children?: ReactNode;
}

export interface RadioProps extends Omit<InputLabelingProps, 'required' | 'error'> {
  /** The value this option represents. */
  value: RadioValue;
  /** Disables this option only. */
  disabled?: boolean;
  children?: ReactNode;
}

export interface RadioGroupContextValue {
  size: ToggleSize;
  padded: boolean;
  disabled: boolean;
  /** Maps a stringified value back to its original typed value on change. */
  register: (value: RadioValue) => string;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);
