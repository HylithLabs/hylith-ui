'use client';

import { ComponentPreview } from '../playground';
import { SettingsRows, Toolbar, ViewToggle, Fluid, InspectorRows, InboxCounts } from './stories';

export function TabButtonsSettingsRows() {
  return (
    <ComponentPreview
      minHeight="200px"
      code={`const [timeFormat, setTimeFormat] = useState('12hrs')
const options = [{ label: '12hrs', value: '12hrs' }, { label: '24hrs', value: '24hrs' }]

<TabButtons value={timeFormat} onValueChange={setTimeFormat} options={options} />`}
    >
      <SettingsRows />
    </ComponentPreview>
  );
}

export function TabButtonsToolbar() {
  return (
    <ComponentPreview
      code={`const [filter, setFilter] = useState('events')
const filters = [
  { label: 'All', value: 'all' },
  { label: 'Events', value: 'events' },
  { label: 'Tasks', value: 'tasks' },
]

<TabButtons value={filter} onValueChange={setFilter} options={filters} />`}
    >
      <Toolbar />
    </ComponentPreview>
  );
}

export function TabButtonsViewToggle() {
  return (
    <ComponentPreview
      code={`const views = [
  { label: 'List view', value: 'list', icon: <List /> },
  { label: 'Calendar view', value: 'calendar', icon: <Calendar /> },
]

<TabButtons value={view} onValueChange={setView} options={views} />`}
    >
      <ViewToggle />
    </ComponentPreview>
  );
}

export function TabButtonsFluid() {
  return (
    <ComponentPreview
      code={`const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

<TabButtons value={period} onValueChange={setPeriod} options={periods} fluid />`}
    >
      <Fluid />
    </ComponentPreview>
  );
}

export function TabButtonsInspectorRows() {
  return (
    <ComponentPreview
      minHeight="320px"
      code={`// Fixed-width fluid controls, mixing icon-only and text options.
<TabButtons value={direction} onValueChange={setDirection} options={directions} fluid className="w-36" />`}
    >
      <InspectorRows />
    </ComponentPreview>
  );
}

export function TabButtonsInboxCounts() {
  return (
    <ComponentPreview
      code={`<TabButtons
  value={tab}
  onValueChange={setTab}
  options={tabs}
  renderPrefix={({ button }) => icons[button.value]}
  renderSuffix={({ button, active }) => (
    <span className={active ? 'bg-surface-gray-3 …' : 'bg-surface-gray-2 …'}>
      {counts[button.value]}
    </span>
  )}
/>`}
    >
      <InboxCounts />
    </ComponentPreview>
  );
}
