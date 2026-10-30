'use client';

// Switch playground, ported from frappe-ui's Switch.playground.vue. The
// `padded` knob is omitted until the padded surface is ported.
import { useState } from 'react';
import { Switch } from '@/components/Switch';
import { PlaygroundFrame, type Knob } from '../playground';
import type { SwitchSize } from '@/components/Switch/types';

const ERROR_MESSAGE = 'This field is required.';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Notifications' },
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
  {
    name: 'controlPosition',
    type: 'tabs',
    default: 'end',
    options: [
      { label: 'start', value: 'start' },
      { label: 'end', value: 'end' },
    ],
  },
  { name: 'required', type: 'switch', default: false },
  { name: 'error', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.controlPosition !== 'end') attrs.push(`controlPosition="${v.controlPosition}"`);
  if (v.required) attrs.push('required');
  if (v.error) attrs.push(`error="${ERROR_MESSAGE}"`);
  if (v.disabled) attrs.push('disabled');
  attrs.push('checked={on} onCheckedChange={setOn}');
  return ['<Switch', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function SwitchPlayground() {
  const [on, setOn] = useState(true);
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <div className="flex w-full justify-center">
          <Switch
            checked={on}
            onCheckedChange={setOn}
            label={(v.label as string) || undefined}
            description={(v.description as string) || undefined}
            size={v.size as SwitchSize}
            controlPosition={v.controlPosition as 'start' | 'end'}
            required={Boolean(v.required)}
            error={v.error ? ERROR_MESSAGE : undefined}
            disabled={Boolean(v.disabled)}
          />
        </div>
      )}
    />
  );
}
