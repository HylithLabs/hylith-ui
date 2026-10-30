'use client';

import { useState } from 'react';
import { Slider } from '@/components/Slider';
import { PlaygroundFrame, type Knob } from '../playground';
import type { SliderSize } from '@/components/Slider';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Volume' },
  { name: 'min', type: 'number', default: 0 },
  { name: 'max', type: 'number', default: 100 },
  { name: 'step', type: 'number', default: 1, min: 0 },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
    ],
  },
  { name: 'range', type: 'switch', default: false },
  { name: 'disabled', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.label) attrs.push(`label="${v.label}"`);
  const min = v.min ?? 0;
  const max = v.max ?? 100;
  const step = v.step || 1;
  if (min !== 0) attrs.push(`min={${min}}`);
  if (max !== 100) attrs.push(`max={${max}}`);
  if (step !== 1) attrs.push(`step={${step}}`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.disabled) attrs.push('disabled');
  attrs.push('value={value} onValueChange={setValue}');
  return ['<Slider', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function SliderPlayground() {
  const [value, setValue] = useState<number[]>([40]);
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => {
        const range = Boolean(v.range);
        const shown = range ? (value.length === 2 ? value : [20, 80]) : value.length === 1 ? value : [40];
        return (
          <div className="w-full max-w-sm">
            <Slider
              value={shown}
              onValueChange={setValue}
              label={(v.label as string) || undefined}
              min={Number(v.min ?? 0)}
              max={Number(v.max ?? 100)}
              step={Number(v.step || 1)}
              size={v.size as SliderSize}
              disabled={Boolean(v.disabled)}
            />
          </div>
        );
      }}
    />
  );
}
