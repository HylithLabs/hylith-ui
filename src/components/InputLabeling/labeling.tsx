'use client';

import { useId, type ReactNode } from 'react';

// Input labeling primitives + hook, ported from frappe-ui's InputLabeling/*
// and composables/useInputLabeling.ts. React knows child presence from props,
// so the Vue slot-tick machinery is dropped.

export type InputSize = 'xs' | 'sm' | 'md' | 'lg';
export type ToggleSize = 'xs' | 'sm' | 'md';
export type InputVariant = 'subtle' | 'outline' | 'ghost';

/** One message, several messages, or an `Error`. Same value `ErrorMessage` takes. */
export type ErrorMessageValue =
  | string
  | string[]
  | (Error & { messages?: string | string[] });

export type ErrorValue = ErrorMessageValue | undefined | null;

// Ported from frappe-ui's utils/errorLines.ts. An empty `messages` array, or
// one whose entries are all blank, falls through to `Error.message`.
export function errorLines(value?: ErrorValue): string[] {
  if (!value) return [];
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  const messages = value.messages;
  if (Array.isArray(messages) && messages.length) {
    const lines = messages.filter(Boolean).map(String);
    if (lines.length) return lines;
  } else if (typeof messages === 'string' && messages) {
    return [messages];
  }
  return value.message ? [value.message] : [];
}

export interface InputLabelingProps {
  /** Label rendered above (or beside, for binary controls) the input. */
  label?: string;
  /** Helper text rendered below the input. Hidden when `error` is set. */
  description?: string;
  /** Error message(s) rendered below the input. */
  error?: ErrorValue;
  /** Marks the field required (asterisk + aria). */
  required?: boolean;
  /** HTML id of the underlying control. Auto-generated if omitted. */
  id?: string;
}

export function useInputLabeling(
  props: InputLabelingProps,
  options: {
    size?: InputSize | ToggleSize;
    variant?: InputVariant;
    disabled?: boolean;
    state?: string;
    hasLabelSlot?: boolean;
    hasDescriptionSlot?: boolean;
  } = {},
) {
  const fallbackId = useId();
  const inputId = props.id ?? fallbackId;
  const labelId = `${inputId}-label`;
  const descriptionId = `${inputId}-description`;
  const errorMessageId = `${inputId}-error`;

  const lines = errorLines(props.error);
  const hasError = lines.length > 0;
  const showDescription = Boolean(props.description) && !hasError;
  const rendersDescription = showDescription || Boolean(options.hasDescriptionSlot);

  const describedByIds: string[] = [];
  if (rendersDescription) describedByIds.push(descriptionId);
  if (hasError) describedByIds.push(errorMessageId);
  const describedBy = describedByIds.length ? describedByIds.join(' ') : undefined;

  const labelledBy = props.label || options.hasLabelSlot ? labelId : undefined;

  const state = hasError ? 'invalid' : (options.state ?? 'valid');
  const dataAttrs: Record<string, string> = { 'data-state': state };
  if (options.size) dataAttrs['data-size'] = options.size;
  if (options.variant) dataAttrs['data-variant'] = options.variant;
  if (options.disabled) dataAttrs['data-disabled'] = 'true';
  if (props.required) dataAttrs['data-required'] = 'true';

  return {
    inputId,
    labelId,
    descriptionId,
    errorMessageId,
    labelledBy,
    describedBy,
    hasError,
    errorLines: lines,
    showDescription,
    rendersDescription,
    dataAttrs,
  };
}

export function RequiredIndicator({ required }: { required?: boolean }) {
  if (!required) return null;
  return (
    <>
      <span className="select-none text-ink-red-5" aria-hidden="true">
        *
      </span>
      <span className="sr-only">(required)</span>
    </>
  );
}

export function InputLabel({
  id,
  htmlFor,
  label,
  required,
  color = 'gray-6',
  disabled,
  className,
  children,
}: {
  id: string;
  htmlFor?: string;
  label?: string;
  required?: boolean;
  color?: 'gray-6' | 'gray-7';
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  if (!label && !children) return null;
  const classes = [
    'block text-sm leading-tighter',
    disabled ? 'text-ink-gray-4' : color === 'gray-7' ? 'text-ink-gray-7' : 'text-ink-gray-6',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <label id={id} htmlFor={htmlFor} data-slot="label" className={classes}>
      {children ?? (
        <>
          {label}
          <RequiredIndicator required={required} />
        </>
      )}
    </label>
  );
}

export function InputDescription({
  id,
  description,
  disabled,
  children,
}: {
  id: string;
  description?: string;
  disabled?: boolean;
  children?: ReactNode;
}) {
  if (!description && !children) return null;
  return (
    <p id={id} data-slot="description" className={`text-p-sm ${disabled ? 'text-ink-gray-4' : 'text-ink-gray-6'}`}>
      {children ?? description}
    </p>
  );
}

export function InputError({ id, lines }: { id: string; lines: string[] }) {
  if (!lines.length) return null;
  return (
    <div id={id} data-slot="error" role="alert" className="text-p-sm whitespace-pre-line text-ink-red-5">
      {lines.join('\n')}
    </div>
  );
}
