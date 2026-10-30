'use client';

// Alert playground, ported from frappe-ui's Alert.playground.vue.
import { Alert } from '@/components/Alert';
import { PlaygroundFrame, type Knob } from '../playground';
import type { StatusTheme } from '@/components/Alert/types';

const knobs: Knob[] = [
  { name: 'title', type: 'text', default: 'Your trial ends soon!' },
  { name: 'description', type: 'text', default: 'Upgrade to keep enjoying features.' },
  {
    name: 'theme',
    type: 'tabs',
    default: 'gray',
    options: [
      { label: 'gray', value: 'gray' },
      { label: 'blue', value: 'blue' },
      { label: 'green', value: 'green' },
      { label: 'amber', value: 'amber' },
      { label: 'red', value: 'red' },
    ],
  },
  {
    name: 'icon',
    type: 'tabs',
    default: 'auto',
    options: [
      { label: 'auto', value: 'auto' },
      { label: 'show', value: 'show' },
      { label: 'hide', value: 'hide' },
    ],
  },
  { name: 'primaryAction', type: 'switch', default: true },
  { name: 'secondaryAction', type: 'switch', default: false },
  { name: 'dismissible', type: 'switch', default: false },
];

function iconProp(value: unknown): boolean | undefined {
  if (value === 'show') return true;
  if (value === 'hide') return false;
  return undefined;
}

function buildCode(v: Record<string, unknown>) {
  const attrs = [`title="${v.title}"`];
  if (v.description) attrs.push(`description="${v.description}"`);
  if (v.theme !== 'gray') attrs.push(`theme="${v.theme}"`);
  if (v.icon === 'show') attrs.push('icon');
  if (v.icon === 'hide') attrs.push('icon={false}');
  if (v.primaryAction) attrs.push(`primaryAction={{ label: 'Update now', onClick: ({ dismiss }) => dismiss() }}`);
  if (v.secondaryAction) attrs.push(`secondaryAction={{ label: 'View plans' }}`);
  if (v.dismissible) attrs.push('dismissible');
  return ['<Alert', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function AlertPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <div className="w-full max-w-md">
          <Alert
            title={v.title as string}
            description={(v.description as string) || undefined}
            theme={v.theme as StatusTheme}
            icon={iconProp(v.icon)}
            primaryAction={v.primaryAction ? { label: 'Update now', onClick: ({ dismiss }) => dismiss() } : undefined}
            secondaryAction={v.secondaryAction ? { label: 'View plans' } : undefined}
            dismissible={Boolean(v.dismissible)}
          />
        </div>
      )}
    />
  );
}
