'use client';

// TabButtons example stories, ported 1:1 from frappe-ui's TabButtons/stories/*.vue.
// lucide-* icon classes -> lucide-react components; scoped #prefix/#suffix slots
// -> renderPrefix/renderSuffix props. TextInput (not yet ported) is a native
// input here.
import { useState } from 'react';
import {
  Mail, AtSign, Inbox, List, Calendar, MoveHorizontal, MoveVertical, Eye, EyeOff,
  ArrowDownToLine, AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  LetterText, ListOrdered, Square, Scan, ChevronDown, ChevronLeft, ChevronRight, Users,
} from 'lucide-react';
import { TabButtons } from '@/components/TabButtons';
import { Button } from '@/components/Button';
import type { TabButton } from '@/components/TabButtons/types';

export function SettingsRows() {
  const [timeFormat, setTimeFormat] = useState('12hrs');
  const [startDay, setStartDay] = useState('sunday');
  const timeFormats = [{ label: '12hrs', value: '12hrs' }, { label: '24hrs', value: '24hrs' }];
  const startDays = [{ label: 'Sunday', value: 'sunday' }, { label: 'Monday', value: 'monday' }];
  return (
    <div className="w-full max-w-lg">
      <h3 className="text-lg font-semibold text-ink-gray-9">General</h3>
      <div className="mt-2 divide-y divide-outline-gray-1">
        <div className="flex items-center justify-between gap-4 py-3">
          <div>
            <div className="text-base font-medium text-ink-gray-8">Time format</div>
            <div className="mt-1 text-base text-ink-gray-6">Choose the way times are displayed</div>
          </div>
          <TabButtons value={timeFormat} onValueChange={(v) => setTimeFormat(String(v))} options={timeFormats} />
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <div>
            <div className="text-base font-medium text-ink-gray-8">Start day</div>
            <div className="mt-1 text-base text-ink-gray-6">Choose what day the calendar week should start</div>
          </div>
          <TabButtons value={startDay} onValueChange={(v) => setStartDay(String(v))} options={startDays} />
        </div>
      </div>
    </div>
  );
}

export function Toolbar() {
  const [filter, setFilter] = useState('events');
  const filters = [{ label: 'All', value: 'all' }, { label: 'Events', value: 'events' }, { label: 'Tasks', value: 'tasks' }];
  return (
    <div className="flex w-full flex-wrap items-center gap-2">
      <Button variant="ghost" label="Jun 2026" iconRight={<ChevronDown />} />
      <div className="flex items-center">
        <Button variant="ghost" icon={<ChevronLeft />} label="Previous" />
        <Button variant="ghost" label="Today" />
        <Button variant="ghost" icon={<ChevronRight />} label="Next" />
      </div>
      <Button label="Week" iconRight={<ChevronDown />} />
      <TabButtons value={filter} onValueChange={(v) => setFilter(String(v))} options={filters} />
      <Button label="Lead" iconLeft={<Users />} iconRight={<ChevronDown />} />
    </div>
  );
}

export function ViewToggle() {
  const [view, setView] = useState('list');
  const views: TabButton[] = [
    { label: 'List view', value: 'list', icon: <List /> },
    { label: 'Calendar view', value: 'calendar', icon: <Calendar /> },
  ];
  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div>
        <h3 className="text-lg font-semibold text-ink-gray-9">Holidays</h3>
        <p className="mt-1 text-base text-ink-gray-6">
          Add holidays here to make sure they&rsquo;re excluded from SLA calculations
        </p>
      </div>
      <TabButtons value={view} onValueChange={(v) => setView(String(v))} options={views} />
    </div>
  );
}

export function Fluid() {
  const [period, setPeriod] = useState('week');
  const periods = [
    { label: 'Day', value: 'day' }, { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' }, { label: 'Year', value: 'year' },
  ];
  return (
    <div className="w-full max-w-md">
      <TabButtons value={period} onValueChange={(v) => setPeriod(String(v))} options={periods} fluid />
    </div>
  );
}

export function InspectorRows() {
  const [direction, setDirection] = useState('vertical');
  const [overflowX, setOverflowX] = useState('hide');
  const [align, setAlign] = useState('start');
  const [style, setStyle] = useState('alphabet');
  const [radius, setRadius] = useState('0');
  const [radiusMode, setRadiusMode] = useState('all');
  const [wrap, setWrap] = useState('no');

  const directions: TabButton[] = [
    { label: 'Horizontal', value: 'horizontal', icon: <MoveHorizontal /> },
    { label: 'Vertical', value: 'vertical', icon: <MoveVertical /> },
  ];
  const overflows: TabButton[] = [
    { label: 'Visible', value: 'visible', icon: <Eye /> },
    { label: 'Hidden', value: 'hide', icon: <EyeOff /> },
    { label: 'Scroll', value: 'scroll', icon: <ArrowDownToLine /> },
    { label: 'Auto', value: 'auto' },
  ];
  const aligns: TabButton[] = [
    { label: 'Align start', value: 'start', icon: <AlignStartVertical /> },
    { label: 'Align center', value: 'center', icon: <AlignCenterVertical /> },
    { label: 'Align end', value: 'end', icon: <AlignEndVertical /> },
  ];
  const styles: TabButton[] = [
    { label: 'Alphabet list', value: 'alphabet', icon: <LetterText /> },
    { label: 'Bullet list', value: 'bullet', icon: <List /> },
    { label: 'Numbered list', value: 'numbered', icon: <ListOrdered /> },
  ];
  const radiusModes: TabButton[] = [
    { label: 'All corners', value: 'all', icon: <Square /> },
    { label: 'Individual corners', value: 'individual', icon: <Scan /> },
  ];
  const wraps = [{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }];

  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex items-center justify-between gap-4">
      <div className="text-base text-ink-gray-7">{label}</div>
      {children}
    </div>
  );

  return (
    <div className="flex w-72 flex-col gap-3">
      <Row label="Direction">
        <TabButtons value={direction} onValueChange={(v) => setDirection(String(v))} options={directions} fluid className="w-36" />
      </Row>
      <Row label="Overflow X">
        <TabButtons value={overflowX} onValueChange={(v) => setOverflowX(String(v))} options={overflows} fluid className="w-36" />
      </Row>
      <Row label="Align">
        <TabButtons value={align} onValueChange={(v) => setAlign(String(v))} options={aligns} fluid className="w-36" />
      </Row>
      <Row label="Style">
        <TabButtons value={style} onValueChange={(v) => setStyle(String(v))} options={styles} fluid className="w-36" />
      </Row>
      <Row label="Border radius">
        <div className="flex w-36 items-center gap-2">
          <input
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="h-7 min-w-0 flex-1 rounded-4 border border-outline-gray-2 bg-surface-gray-2 px-2 text-base text-ink-gray-8"
          />
          <TabButtons value={radiusMode} onValueChange={(v) => setRadiusMode(String(v))} options={radiusModes} />
        </div>
      </Row>
      <Row label="Wrap">
        <TabButtons value={wrap} onValueChange={(v) => setWrap(String(v))} options={wraps} fluid className="w-36" />
      </Row>
    </div>
  );
}

export function InboxCounts() {
  const [tab, setTab] = useState('unread');
  const tabs = [
    { label: 'Unread', value: 'unread' }, { label: 'Mentions', value: 'mentions' }, { label: 'All', value: 'all' },
  ];
  const icons: Record<string, React.ReactNode> = {
    unread: <Mail className="size-4 shrink-0" aria-hidden="true" />,
    mentions: <AtSign className="size-4 shrink-0" aria-hidden="true" />,
    all: <Inbox className="size-4 shrink-0" aria-hidden="true" />,
  };
  const counts: Record<string, number> = { unread: 8, mentions: 3, all: 124 };
  return (
    <div className="flex w-full max-w-lg items-center justify-between gap-4">
      <h3 className="text-lg font-semibold text-ink-gray-9">Notifications</h3>
      <TabButtons
        value={tab}
        onValueChange={(v) => setTab(String(v))}
        options={tabs}
        renderPrefix={({ button }) => icons[String(button.value)]}
        renderSuffix={({ button, active }) => (
          <span
            className={`rounded-full px-1.5 text-xs ${
              active ? 'bg-surface-gray-3 text-ink-gray-8' : 'bg-surface-gray-2 text-ink-gray-6'
            }`}
          >
            {counts[String(button.value)]}
          </span>
        )}
      />
    </div>
  );
}
