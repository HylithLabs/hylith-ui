'use client';

import { useState } from 'react';
import { Duration, type DurationFormat } from '@/components/Duration';
import { PlaygroundFrame, type Knob } from '../playground';
import type { InputSize, InputVariant } from '@/components/TextInput';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Time spent' },
  { name: 'description', type: 'text', default: '' },
  {
    name: 'format',
    type: 'tabs',
    default: 'short',
    options: [
      { label: 'short', value: 'short' },
      { label: 'long', value: 'long' },
      { label: 'colon', value: 'colon' },
      { label: 'token', value: 'token' },
    ],
  },
  { name: 'template', type: 'text', default: 'hh:mm:ss', visibleWhen: (v) => v.format === 'token' },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'xs', value: 'xs' },
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
      { label: 'lg', value: 'lg' },
    ],
  },
  {
    name: 'variant',
    type: 'tabs',
    default: 'subtle',
    options: [
      { label: 'subtle', value: 'subtle' },
      { label: 'outline', value: 'outline' },
      { label: 'ghost', value: 'ghost' },
    ],
  },
  { name: 'required', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function resolveFormat(v: Record<string, unknown>) {
  return v.format === 'token' ? String(v.template ?? '').trim() : String(v.format);
}

function buildCode(v: Record<string, unknown>) {
  const format = resolveFormat(v);
  const attrs = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  if (format && format !== 'short') attrs.push(`format="${format}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.variant !== 'subtle') attrs.push(`variant="${v.variant}"`);
  if (v.required) attrs.push('required');
  if (v.disabled) attrs.push('disabled');
  attrs.push('value={value} onValueChange={setValue}');
  return ['<Duration', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function DurationPlayground() {
  const [value, setValue] = useState<number | null>(5445);
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <div className="w-full max-w-sm">
          <Duration
            value={value}
            onValueChange={setValue}
            label={(v.label as string) || undefined}
            description={(v.description as string) || undefined}
            format={(resolveFormat(v) || 'short') as DurationFormat}
            size={v.size as InputSize}
            variant={v.variant as InputVariant}
            required={Boolean(v.required)}
            disabled={Boolean(v.disabled)}
          />
        </div>
      )}
    />
  );
}
