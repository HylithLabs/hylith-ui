'use client';

// Radio playground, ported from frappe-ui's Radio.playground.vue.
import { useState } from 'react';
import { Radio, RadioGroup } from '@/components/Radio';
import { PlaygroundFrame, type Knob } from '../playground';
import type { ToggleSize } from '@/components/InputLabeling/labeling';

const ERROR_MESSAGE = 'Please choose an option.';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Notify me by' },
  { name: 'description', type: 'text', default: '' },
  { name: 'size', type: 'tabs', default: 'sm', options: [{ label: 'xs', value: 'xs' }, { label: 'sm', value: 'sm' }, { label: 'md', value: 'md' }] },
  { name: 'padded', type: 'switch', default: false },
  { name: 'orientation', type: 'tabs', default: 'vertical', options: [{ label: 'vertical', value: 'vertical' }, { label: 'horizontal', value: 'horizontal' }] },
  { name: 'required', type: 'switch', default: false },
  { name: 'error', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = ['value={value} onValueChange={setValue}'];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.padded) attrs.push('padded');
  if (v.orientation !== 'vertical') attrs.push(`orientation="${v.orientation}"`);
  if (v.required) attrs.push('required');
  if (v.error) attrs.push(`error="${ERROR_MESSAGE}"`);
  if (v.disabled) attrs.push('disabled');
  return ['<RadioGroup', ...attrs.map((a) => '  ' + a), '>', '  <Radio value="email" label="Email" />', '  <Radio value="sms" label="SMS" />', '</RadioGroup>'].join('\n');
}

export function RadioPlayground() {
  const [value, setValue] = useState<string | number | boolean>('email');
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="140px"
      preview={(v) => (
        <RadioGroup
          value={value}
          onValueChange={setValue}
          label={(v.label as string) || undefined}
          description={(v.description as string) || undefined}
          size={v.size as ToggleSize}
          padded={Boolean(v.padded)}
          orientation={v.orientation as 'vertical' | 'horizontal'}
          required={Boolean(v.required)}
          error={v.error ? ERROR_MESSAGE : undefined}
          disabled={Boolean(v.disabled)}
        >
          <Radio value="email" label="Email" />
          <Radio value="sms" label="SMS" />
        </RadioGroup>
      )}
    />
  );
}
