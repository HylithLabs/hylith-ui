'use client';

// Textarea playground, ported from frappe-ui's Textarea.playground.vue.
import { useState } from 'react';
import { Textarea } from '@/components/Textarea';
import { PlaygroundFrame, type Knob } from '../playground';
import type { InputSize, InputVariant } from '@/components/TextInput/types';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Notes' },
  { name: 'description', type: 'text', default: '' },
  { name: 'rows', type: 'number', default: 3, min: 1 },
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

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  attrs.push('placeholder="Write something…"');
  const rows = Number(v.rows) || 3;
  if (rows !== 3) attrs.push(`rows={${rows}}`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.variant !== 'subtle') attrs.push(`variant="${v.variant}"`);
  if (v.required) attrs.push('required');
  if (v.disabled) attrs.push('disabled');
  attrs.push('value={value} onValueChange={setValue}');
  return ['<Textarea', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function TextareaPlayground() {
  const [value, setValue] = useState('');
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="140px"
      preview={(v) => (
        <div className="w-full max-w-sm">
          <Textarea
            value={value}
            onValueChange={setValue}
            label={(v.label as string) || undefined}
            description={(v.description as string) || undefined}
            placeholder="Write something…"
            rows={Number(v.rows) || 3}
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
