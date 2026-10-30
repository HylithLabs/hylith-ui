'use client';

import { useEffect } from 'react';
import { cn } from '@/lib/cn';
import { TextInput } from '../TextInput';
import { Textarea } from '../Textarea';
import { Checkbox } from '../Checkbox';
import { Select } from '../Select';
import { Combobox } from '../Combobox';
import type { ComboboxOption } from '../Combobox/types';
import type { SelectOption } from '../Select/types';
import type { FormControlProps } from './types';

const wide = new Set(['select', 'combobox', 'multiselect', 'autocomplete']);

export function FormControl({
  type = 'text',
  size = 'sm',
  variant = 'subtle',
  label,
  description,
  error,
  required,
  className,
  style,
  prefix,
  suffix,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled,
  checked,
  onCheckedChange,
}: FormControlProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    if (type === 'autocomplete') console.error('[hylith-ui] FormControl type="autocomplete" was removed. Use type="combobox".');
    if (type === 'multiselect' || type === 'datetime' || type === 'daterange' || type === 'time') {
      console.error(`[hylith-ui] FormControl type="${type}" is not ported yet.`);
    }
  }, [type]);

  const fill = wide.has(type);
  const shared = { label, description, error, required, disabled, placeholder, className: cn(fill && 'w-full', className) };

  if (type === 'select') {
    return <Select {...shared} size={size} variant={variant} options={options as SelectOption[]} value={value as string | number | null} defaultValue={defaultValue as string | number | null} onValueChange={onValueChange} />;
  }
  if (type === 'combobox') {
    return <Combobox {...shared} size={size} variant={variant} options={options as ComboboxOption[]} value={value as string | number | null} defaultValue={defaultValue as string | number | null} onValueChange={onValueChange} />;
  }
  if (type === 'textarea') {
    return <Textarea {...shared} size={size} variant={variant} value={value as string} defaultValue={defaultValue as string} onValueChange={onValueChange as (value: string) => void} />;
  }
  if (type === 'checkbox') {
    return <Checkbox label={label} description={description} error={error} required={required} disabled={disabled} className={className} size={size === 'lg' ? 'md' : size} checked={checked} onCheckedChange={onCheckedChange} />;
  }
  if (type === 'multiselect' || type === 'datetime' || type === 'daterange' || type === 'time' || type === 'autocomplete') {
    return null;
  }
  if (type === 'date') {
    return <TextInput {...shared} style={style} type="date" size={size} variant={variant} value={value as string} defaultValue={defaultValue as string} onValueChange={onValueChange as (value: string) => void} />;
  }
  return (
    <TextInput
      {...shared}
      type={type === 'email' || type === 'number' || type === 'password' || type === 'tel' || type === 'url' ? type : 'text'}
      size={size}
      variant={variant}
      style={style}
      prefix={prefix}
      suffix={suffix}
      value={value as string}
      defaultValue={defaultValue as string}
      onValueChange={onValueChange as (value: string) => void}
    />
  );
}
