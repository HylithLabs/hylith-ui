'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { TextInput } from '../TextInput';
import { formatDuration, parseDuration } from './format';
import type { DurationHandle, DurationProps } from './types';

const INVALID = 'Invalid format. Try: 1h 30m 45s, 1 hour 30 minutes, 1:30:45, 90s';

// Ported from frappe-ui's Duration.vue.
export const Duration = forwardRef<DurationHandle, DurationProps>(function Duration(
  {
    value,
    defaultValue = null,
    onValueChange,
    placeholder = '1h 30m 45s',
    format = 'short',
    label,
    description,
    error,
    required,
    id,
    size,
    variant,
    disabled,
    className,
    renderLabel,
    descriptionContent,
    onFocus,
    onBlur,
    onKeyDown,
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolled, setUncontrolled] = useState<number | null>(defaultValue);
  const [focused, setFocused] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [internalError, setInternalError] = useState('');
  const cancelled = useRef(false);
  const selectOnFocus = useRef(false);
  const current = value !== undefined ? value : uncontrolled;

  useImperativeHandle(ref, () => ({
    focus(options?: FocusOptions) {
      inputRef.current?.focus(options);
    },
  }));

  useEffect(() => {
    if (!selectOnFocus.current) return;
    selectOnFocus.current = false;
    inputRef.current?.select();
  }, [focused, editValue]);

  const displayValue = focused || internalError ? editValue : formatDuration(current, format);

  function setSeconds(next: number | null) {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  }

  function commit() {
    const raw = editValue.trim();
    if (raw === '') {
      setInternalError('');
      setFocused(false);
      setSeconds(null);
      return;
    }
    const seconds = parseDuration(raw);
    if (seconds === null) {
      setInternalError(INVALID);
      setFocused(false);
      return;
    }
    setInternalError('');
    setFocused(false);
    setSeconds(seconds);
  }

  return (
    <TextInput
      ref={inputRef}
      id={id}
      value={displayValue}
      label={label}
      description={description}
      error={error || internalError || undefined}
      required={required}
      disabled={disabled}
      size={size}
      variant={variant}
      placeholder={placeholder}
      className={className}
      renderLabel={renderLabel}
      descriptionContent={descriptionContent}
      onFocus={(event) => {
        if (!focused) {
          selectOnFocus.current = true;
          setFocused(true);
          setEditValue(formatDuration(current, 'short'));
          setInternalError('');
        }
        onFocus?.(event);
      }}
      onBlur={(event) => {
        if (cancelled.current) {
          cancelled.current = false;
          setFocused(false);
          setInternalError('');
        } else {
          commit();
        }
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          inputRef.current?.blur();
        } else if (event.key === 'Escape') {
          cancelled.current = true;
          inputRef.current?.blur();
        }
        onKeyDown?.(event);
      }}
      onValueChange={(next) => {
        setEditValue(next);
        setInternalError('');
      }}
    />
  );
});
