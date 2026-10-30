'use client';

import { forwardRef, useImperativeHandle, useRef, useState, type KeyboardEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { KeyboardShortcut } from '../KeyboardShortcut';
import { TextInput } from '../TextInput';
import { Tooltip } from '../Tooltip';
import type { PasswordHandle, PasswordProps } from './types';

// Ported from frappe-ui's Password.vue.
export const Password = forwardRef<PasswordHandle, PasswordProps>(function Password(
  {
    value,
    defaultValue,
    onValueChange,
    onKeyDown,
    disabled,
    prefix,
    renderLabel,
    descriptionContent,
    ...rest
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? '');
  const [show, setShow] = useState(false);

  const current = value !== undefined ? value : uncontrolled;
  const showEye = !current.includes('*');
  const toggleLabel = show ? 'Hide password' : 'Show password';

  useImperativeHandle(ref, () => ({
    focus(options?: FocusOptions) {
      inputRef.current?.focus(options);
    },
    get inputElement() {
      return inputRef.current;
    },
  }));

  function toggle() {
    setShow((open) => !open);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'i') {
      event.preventDefault();
      toggle();
    }
    onKeyDown?.(event);
  }

  return (
    <TextInput
      ref={inputRef}
      {...rest}
      value={current}
      onValueChange={(next) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
      }}
      type={show ? 'text' : 'password'}
      disabled={disabled}
      prefix={prefix}
      renderLabel={renderLabel}
      descriptionContent={descriptionContent}
      onKeyDown={handleKeyDown}
      suffix={
        <Tooltip
          content={
            <span className="flex items-center gap-1.5">
              {toggleLabel}
              <KeyboardShortcut combo="Mod+I" />
            </span>
          }
        >
          <button
            type="button"
            aria-label={toggleLabel}
            disabled={disabled}
            className="grid size-5 place-items-center rounded-3 text-ink-gray-5 hover:bg-surface-gray-3 hover:text-ink-gray-7 disabled:pointer-events-none"
            style={showEye ? undefined : { display: 'none' }}
            onPointerDown={(event) => event.preventDefault()}
            onClick={toggle}
            onKeyDown={(event) => {
              if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'i') {
                event.preventDefault();
                toggle();
              }
            }}
          >
            {show ? <EyeOff className="size-3.5" aria-hidden /> : <Eye className="size-3.5" aria-hidden />}
          </button>
        </Tooltip>
      }
    />
  );
});
