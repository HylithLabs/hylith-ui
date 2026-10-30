'use client';

// Tabs playground, ported from frappe-ui's Tabs.playground.vue.
import { useState } from 'react';
import { LayoutDashboard, Activity, Settings } from 'lucide-react';
import { Tabs } from '@/components/Tabs';
import { PlaygroundFrame, type Knob } from '../playground';
import type { TabsEdge, TabsSize, TabsVariant } from '@/components/Tabs/types';

const iconFor: Record<string, React.ReactNode> = {
  overview: <LayoutDashboard />,
  activity: <Activity />,
  settings: <Settings />,
};
const base = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings' },
];

const knobs: Knob[] = [
  { name: 'variant', type: 'tabs', default: 'underline', options: ['underline', 'subtle', 'ghost', 'browser-tab'].map((v) => ({ label: v, value: v })) },
  { name: 'size', type: 'tabs', default: 'sm', options: [{ label: 'sm', value: 'sm' }, { label: 'md', value: 'md' }] },
  { name: 'edge', type: 'tabs', default: 'start', options: [{ label: 'start', value: 'start' }, { label: 'end', value: 'end' }], visibleWhen: (v) => v.variant === 'browser-tab' && Boolean(v.vertical) },
  { name: 'vertical', type: 'switch', default: false },
  { name: 'icons', type: 'switch', default: true },
];

function buildCode(v: Record<string, unknown>) {
  const attrs: string[] = ['value={tab} onValueChange={setTab}'];
  if (v.variant !== 'underline') attrs.push(`variant="${v.variant}"`);
  if (v.size !== 'sm') attrs.push(`size="${v.size}"`);
  if (v.vertical) attrs.push('vertical');
  if (v.variant === 'browser-tab' && v.vertical && v.edge !== 'start') attrs.push(`edge="${v.edge}"`);
  attrs.push('tabs={tabs}');
  attrs.push('renderPanel={(t) => <div>{t.label} content</div>}');
  return ['<Tabs', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function TabsPlayground() {
  const [tab, setTab] = useState<string | number>('activity');
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="220px"
      preview={(v) => {
        const tabs = base.map((t) => ({ ...t, iconLeft: v.icons ? iconFor[String(t.value)] : undefined }));
        return (
          <div className="w-full max-w-md">
            <Tabs
              value={tab}
              onValueChange={setTab}
              tabs={tabs}
              variant={v.variant as TabsVariant}
              size={v.size as TabsSize}
              vertical={Boolean(v.vertical)}
              edge={v.variant === 'browser-tab' && v.vertical ? (v.edge as TabsEdge) : undefined}
              renderPanel={(t) => (
                <div className={cn(v.vertical ? 'ps-3' : 'pt-3', 'min-h-[80px] text-base text-ink-gray-7')}>{t.label} content</div>
              )}
            />
          </div>
        );
      }}
    />
  );
}

function cn(...v: (string | false | undefined)[]) {
  return v.filter(Boolean).join(' ');
}
