'use client';

// Dropdown playground, ported from frappe-ui's Dropdown.playground.vue.
import { Pen, Copy, Archive, Trash2 } from 'lucide-react';
import { Dropdown, type DropdownOption } from '@/components/Dropdown';
import { PlaygroundFrame, type Knob } from '../playground';
import type { DropdownAlign, DropdownSide } from '@/components/Dropdown/types';

const options: DropdownOption[] = [
  { label: 'Edit', icon: <Pen />, onClick: () => {} },
  { label: 'Duplicate', icon: <Copy />, onClick: () => {} },
  { label: 'Archive', icon: <Archive />, onClick: () => {} },
  { label: 'Delete', icon: <Trash2 />, theme: 'red', onClick: () => {} },
];

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Actions' },
  { name: 'align', type: 'tabs', default: 'start', options: [{ label: 'start', value: 'start' }, { label: 'center', value: 'center' }, { label: 'end', value: 'end' }] },
  { name: 'side', type: 'tabs', default: 'bottom', options: ['top', 'right', 'bottom', 'left'].map((v) => ({ label: v, value: v })) },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [`button={{ label: '${v.label}' }}`];
  if (v.align !== 'start') attrs.push(`align="${v.align}"`);
  if (v.side !== 'bottom') attrs.push(`side="${v.side}"`);
  attrs.push('options={options}');
  return ['<Dropdown', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function DropdownPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="220px"
      preview={(v) => (
        <Dropdown button={{ label: v.label as string }} align={v.align as DropdownAlign} side={v.side as DropdownSide} options={options} />
      )}
    />
  );
}
