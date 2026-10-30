import type { CSSProperties, ReactNode } from 'react';

export type FormControlType =
  | 'text' | 'email' | 'number' | 'password' | 'tel' | 'url'
  | 'textarea' | 'checkbox' | 'select' | 'combobox'
  | 'multiselect' | 'autocomplete' | 'date' | 'daterange' | 'datetime' | 'time';

export interface FormControlProps {
  type?: FormControlType;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'subtle' | 'outline' | 'ghost';
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  prefix?: ReactNode;
  suffix?: ReactNode;
  options?: unknown[];
  value?: unknown;
  defaultValue?: unknown;
  onValueChange?: (value: unknown) => void;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
