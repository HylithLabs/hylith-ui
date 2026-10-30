'use client';

// TabButtons playground, ported from frappe-ui's TabButtons.playground.vue.
import { useState } from 'react';
import { Home, Activity, Settings } from 'lucide-react';
import { TabButtons } from '@/components/TabButtons';
import { PlaygroundFrame, type Knob } from '../playground';
import type { TabsSize, TabsVariant } from '@/components/shared/tabs/types';

const knobs: Knob[] = [
  {
    name: 'variant',
    type: 'tabs',
    default: 'subtle',
    options: [
      { label: 'subtle', value: 'subtle' },
      { label: 'ghost', value: 'ghost' },
      { label: 'underline', value: 'underline' },
      { label: 'browser-tab', value: 'browser-tab' },
    ],
  },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
    ],
  },
  { name: 'vertical', type: 'switch', default: false },
  { name: 'prefix', type: 'switch', default: false },
  { name: 'suffix', type: 'switch', default: false },
];

const options = [
  { label: 'Overview', value: 'overview' },
  { label: 'Activity', value: 'activity' },
  { label: 'Settings', value: 'settings' },
];

const iconByValue: Record<string, React.ReactNode> = {
  overview: <Home className="size-4 shrink-0" aria-hidden="true" />,
  activity: <Activity className="size-4 shrink-0" aria-hidden="true" />,
  settings: <Settings className="size-4 shrink-0" aria-hidden="true" />,
};
const countByValue: Record<string, number> = { overview: 8, activity: 14, settings: 2 };

function buildCode(v: Record<string, unknown>) {
  const attrs = ['value={tab}', 'onValueChange={setTab}', 'options={options}'];
  if (v.variant !== 'subtle') attrs.push(`variant="${v.variant}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.vertical) attrs.push('vertical');
  if (v.prefix) attrs.push('renderPrefix={({ button }) => iconByValue[button.value]}');
  if (v.suffix) attrs.push('renderSuffix={({ button }) => countByValue[button.value]}');
  return ['<TabButtons', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function TabButtonsPlayground() {
  const [tab, setTab] = useState('activity');
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="220px"
      preview={(v) => (
        <TabButtons
          value={tab}
          onValueChange={(val) => setTab(String(val))}
          options={options}
          variant={v.variant as TabsVariant}
          size={v.size as TabsSize}
          vertical={Boolean(v.vertical)}
          renderPrefix={v.prefix ? ({ button }) => iconByValue[String(button.value)] : undefined}
          renderSuffix={
            v.suffix
              ? ({ button }) => <span className="text-xs">{countByValue[String(button.value)]}</span>
              : undefined
          }
        />
      )}
    />
  );
}
