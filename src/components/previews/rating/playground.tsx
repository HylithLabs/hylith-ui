'use client';

// Rating playground, ported from frappe-ui's Rating.playground.vue.
import { useState } from 'react';
import { Rating } from '@/components/Rating';
import { PlaygroundFrame, type Knob } from '../playground';
import type { InputSize } from '@/components/InputLabeling/labeling';

const knobs: Knob[] = [
  { name: 'max', type: 'number', default: 5, min: 1 },
  {
    name: 'step',
    type: 'tabs',
    default: '1',
    options: [
      { label: '1', value: '1' },
      { label: '0.5', value: '0.5' },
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
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  const max = Number(v.max) || 5;
  if (max !== 5) attrs.push(`max={${max}}`);
  if (v.step !== '1') attrs.push(`step={${v.step}}`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.disabled) attrs.push('disabled');
  attrs.push('value={value} onValueChange={setValue}');
  return ['<Rating', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function RatingPlayground() {
  const [value, setValue] = useState(3);
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="100px"
      preview={(v) => (
        <Rating
          value={value}
          onValueChange={setValue}
          max={Number(v.max) || 5}
          step={(Number(v.step) as 1 | 0.5) || 1}
          size={v.size as InputSize}
          disabled={Boolean(v.disabled)}
        />
      )}
    />
  );
}
