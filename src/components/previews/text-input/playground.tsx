'use client';

// TextInput playground, ported from frappe-ui's TextInput.playground.vue.
import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { TextInput } from '@/components/TextInput';
import { PlaygroundFrame, type Knob } from '../playground';
import type { InputSize, InputVariant } from '@/components/TextInput/types';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Email' },
  { name: 'description', type: 'text', default: '' },
  {
    name: 'type',
    type: 'tabs',
    default: 'text',
    options: [
      { label: 'text', value: 'text' },
      { label: 'email', value: 'email' },
      { label: 'number', value: 'number' },
      { label: 'password', value: 'password' },
      { label: 'date', value: 'date' },
    ],
  },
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
  { name: 'prefix', type: 'switch', default: false },
  { name: 'suffix', type: 'switch', default: false },
  { name: 'required', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.description) attrs.push(`description="${v.description}"`);
  attrs.push('placeholder="jane@example.com"');
  if (v.type !== 'text') attrs.push(`type="${v.type}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.variant !== 'subtle') attrs.push(`variant="${v.variant}"`);
  if (v.prefix) attrs.push('prefix={<Mail className="size-4" />}');
  if (v.suffix) attrs.push('suffix={<Check className="size-4" />}');
  if (v.required) attrs.push('required');
  if (v.disabled) attrs.push('disabled');
  attrs.push('value={value} onValueChange={setValue}');
  return ['<TextInput', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function TextInputPlayground() {
  const [value, setValue] = useState('');
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <div className="w-full max-w-sm">
          <TextInput
            value={value}
            onValueChange={setValue}
            label={(v.label as string) || undefined}
            description={(v.description as string) || undefined}
            placeholder="jane@example.com"
            type={v.type as string}
            size={v.size as InputSize}
            variant={v.variant as InputVariant}
            required={Boolean(v.required)}
            disabled={Boolean(v.disabled)}
            prefix={v.prefix ? <Mail className="size-4 text-ink-gray-5" /> : undefined}
            suffix={v.suffix ? <Check className="size-4 text-ink-gray-5" /> : undefined}
          />
        </div>
      )}
    />
  );
}
