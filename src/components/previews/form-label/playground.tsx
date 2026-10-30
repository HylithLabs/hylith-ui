'use client';

// FormLabel playground, ported from frappe-ui's FormLabel.playground.vue.
import { FormLabel } from '@/components/FormLabel';
import { PlaygroundFrame, type Knob } from '../playground';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Email' },
  { name: 'required', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [`label="${v.label}"`];
  if (v.required) attrs.push('required');
  return ['<FormLabel', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function FormLabelPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="60px"
      preview={(v) => <FormLabel label={String(v.label)} required={Boolean(v.required)} />}
    />
  );
}
