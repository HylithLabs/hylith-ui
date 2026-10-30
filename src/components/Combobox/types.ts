import type { ReactNode } from 'react';
import type { SelectionSize, SelectionVariant } from '../shared/selection';

export type ComboboxOption =
  | string
  | {
      label: string;
      value: string | number;
      disabled?: boolean;
    }
  | {
      type: 'custom';
      key: string;
      label: string;
      keepOpen?: boolean;
      condition?: (ctx: { query: string }) => boolean;
      onClick?: (ctx: { query: string }) => void;
    };

export interface ComboboxProps {
  value?: string | number | null;
  defaultValue?: string | number | null;
  onValueChange?: (value: string | number | null) => void;
  options?: ComboboxOption[];
  placeholder?: string;
  size?: SelectionSize;
  variant?: SelectionVariant;
  disabled?: boolean;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
  openOnFocus?: boolean;
  emptyText?: string;
  renderItemPrefix?: (item: { label: string; value?: string | number; key?: string }) => ReactNode;
  renderItem?: (item: { label: string; value?: string | number; key?: string }, query: string) => ReactNode;
  suffix?: (slot: { open: boolean }) => ReactNode;
}
