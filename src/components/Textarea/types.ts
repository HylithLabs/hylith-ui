import type { TextareaHTMLAttributes } from 'react';
import type { InputLabelingProps } from '../InputLabeling/labeling';
import type { InputSize, InputVariant } from '../TextInput/types';

export interface TextareaProps
  extends InputLabelingProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size' | 'value' | 'onChange' | 'id' | 'rows'> {
  /** Controls spacing, radius and min-height. Text stays 13px at every size. */
  size?: InputSize;
  /** Visual style variant. */
  variant?: InputVariant;
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Number of visible text rows. */
  rows?: number;
  className?: string;
}
