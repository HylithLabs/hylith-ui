import type { ReactNode } from 'react';
import type { SelectionSize, SelectionVariant } from '../shared/selection';

export type SelectOptionValue = string | number;
export type SelectOption =
  | string
  | {
      label: string;
      value: SelectOptionValue;
      disabled?: boolean;
      icon?: ReactNode;
      description?: string;
    };

export interface SelectProps {
  value?: SelectOptionValue | null;
  defaultValue?: SelectOptionValue | null;
  onValueChange?: (value: SelectOptionValue | null) => void;
  options?: SelectOption[];
  placeholder?: string;
  size?: SelectionSize;
  variant?: SelectionVariant;
  disabled?: boolean;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  emptyText?: string;
  className?: string;
  footer?: ReactNode;
  trigger?: ReactNode;
}
