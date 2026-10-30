'use client';

// Divider playground, ported from frappe-ui's Divider.playground.vue.
import { Divider } from '@/components/Divider';
import { PlaygroundFrame, type Knob } from '../playground';

const knobs: Knob[] = [
  {
    name: 'orientation',
    type: 'tabs',
    default: 'horizontal',
    options: [
      { label: 'horizontal', value: 'horizontal' },
      { label: 'vertical', value: 'vertical' },
    ],
  },
  {
    name: 'align',
    type: 'tabs',
    default: 'center',
    options: [
      { label: 'start', value: 'start' },
      { label: 'center', value: 'center' },
      { label: 'end', value: 'end' },
    ],
  },
  { name: 'withAction', type: 'switch', default: true },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = [];
  if (v.orientation !== 'horizontal') attrs.push(`orientation="${v.orientation}"`);
  if (v.align !== 'center') attrs.push(`align="${v.align}"`);
  if (v.withAction) attrs.push(`action={{ label: 'Add row' }}`);
  if (!attrs.length) return '<Divider />';
  return ['<Divider', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function DividerPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="140px"
      preview={(v) => {
        const action = v.withAction ? { label: 'Add row' } : undefined;
        const align = v.align as 'start' | 'center' | 'end';
        if (v.orientation === 'vertical') {
          return (
            <div className="flex h-24 items-stretch gap-4">
              <span className="self-center text-sm text-ink-gray-6">Before</span>
              <Divider orientation="vertical" align={align} flexItem action={action} />
              <span className="self-center text-sm text-ink-gray-6">After</span>
            </div>
          );
        }
        return (
          <div className="w-full max-w-sm">
            <Divider align={align} action={action} />
          </div>
        );
      }}
    />
  );
}
