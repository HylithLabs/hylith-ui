'use client';

import { useState } from 'react';
import { Select } from '@/components/Select';
import { PlaygroundFrame, type Knob } from '../playground';
import { PropsTable, type PropRow } from '../props-table';

const options = ['Open', 'In progress', 'Done'];

export function SelectPlayground() {
  const [value, setValue] = useState<string | null>('Open');
  const knobs: Knob[] = [
    { name: 'size', type: 'tabs', default: 'sm', options: ['xs', 'sm', 'md', 'lg'].map((v) => ({ label: v, value: v })) },
    { name: 'variant', type: 'tabs', default: 'subtle', options: ['subtle', 'outline', 'ghost'].map((v) => ({ label: v, value: v })) },
    { name: 'disabled', type: 'switch', default: false },
  ];
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={(v) => `<Select size="${v.size}" variant="${v.variant}" />`}
      preview={(v) => (
        <Select className="w-56" size={v.size as 'sm'} variant={v.variant as 'subtle'} disabled={Boolean(v.disabled)} options={options} value={value} onValueChange={(next) => setValue(next == null ? null : String(next))} />
      )}
    />
  );
}

export function SelectFooter() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Select
      className="w-56"
      placeholder="Timezone"
      options={['UTC+00:00', 'UTC+05:30', 'UTC+06:00', 'UTC-08:00']}
      value={value}
      onValueChange={(next) => setValue(next == null ? null : String(next))}
      footer={<p className="px-2 text-sm text-ink-gray-5">Pinned footer</p>}
    />
  );
}

const props: PropRow[] = [
  { name: 'value', type: 'string | number | null', description: 'Selected value. Empty string is a real value.' },
  { name: 'onValueChange', type: '(value) => void', description: 'Called with the selected value.' },
  { name: 'options', type: 'SelectOption[]', description: 'Strings or { label, value, disabled }.' },
  { name: 'placeholder', type: 'string', default: 'Select an option', description: 'Shown when nothing is selected.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: 'sm', description: 'Trigger height.' },
  { name: 'variant', type: "'subtle' | 'outline' | 'ghost'", default: 'subtle', description: 'Trigger surface.' },
  { name: 'emptyText', type: 'string', default: 'No options', description: 'Copy when options is empty.' },
  { name: 'footer', type: 'ReactNode', description: 'Pinned under the option list.' },
];

export function SelectApiReference() {
  return <PropsTable data={props} />;
}
