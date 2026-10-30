'use client';

// Checkbox playground, ported from frappe-ui's Checkbox.playground.vue.
import { useState } from 'react';
import { Checkbox } from '@/components/Checkbox';
import { PlaygroundFrame, type Knob } from '../playground';
import type { ToggleSize } from '@/components/InputLabeling/labeling';

const ERROR_MESSAGE = 'This field is required.';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'I agree' },
  { name: 'description', type: 'text', default: '' },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'xs', value: 'xs' },
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
    ],
  },
  { name: 'padded', type: 'switch', default: false },
  { name: 'indeterminate', type: 'switch', default: false },
  { name: 'required', type: 'switch', default: false },
  { name: 'error', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.padded) attrs.push('padded');
  if (v.indeterminate) attrs.push('indeterminate');
  if (v.required) attrs.push('required');
  if (v.error) attrs.push(`error="${ERROR_MESSAGE}"`);
  if (v.disabled) attrs.push('disabled');
  attrs.push('checked={on} onCheckedChange={setOn}');
  return ['<Checkbox', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function CheckboxPlayground() {
  const [on, setOn] = useState(true);
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <Checkbox
          checked={on}
          onCheckedChange={setOn}
          label={(v.label as string) || undefined}
          description={(v.description as string) || undefined}
          size={v.size as ToggleSize}
          padded={Boolean(v.padded)}
          indeterminate={Boolean(v.indeterminate)}
          required={Boolean(v.required)}
          error={v.error ? ERROR_MESSAGE : undefined}
          disabled={Boolean(v.disabled)}
        />
      )}
    />
  );
}
