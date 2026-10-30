'use client';

// Progress playground, ported from frappe-ui's Progress.playground.vue.
import { Progress } from '@/components/Progress';
import { PlaygroundFrame, type Knob } from '../playground';
import type { ProgressProps } from '@/components/Progress/types';

const knobs: Knob[] = [
  { name: 'value', type: 'number', default: 60, min: 0, max: 100 },
  { name: 'label', type: 'text', default: 'Upload' },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
      { label: 'lg', value: 'lg' },
      { label: 'xl', value: 'xl' },
    ],
  },
  { name: 'hint', type: 'switch', default: true },
  { name: 'intervals', type: 'number', default: 0, min: 0 },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [`value={${Number(v.value) || 0}}`];
  if (v.label) attrs.push(`label="${v.label}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.hint) attrs.push('hint');
  const intervals = Number(v.intervals) || 0;
  if (intervals > 0) attrs.push(`intervals={${intervals}}`);
  return ['<Progress', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function ProgressPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="100px"
      preview={(v) => (
        <div className="w-full max-w-sm">
          <Progress
            value={Number(v.value) || 0}
            label={(v.label as string) || undefined}
            size={v.size as ProgressProps['size']}
            hint={Boolean(v.hint)}
            intervals={Number(v.intervals) || undefined}
          />
        </div>
      )}
    />
  );
}
