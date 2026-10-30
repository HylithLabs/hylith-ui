'use client';

// Checkbox example stories, ported from frappe-ui's Checkbox/stories/*.vue.
import { useState } from 'react';
import { Checkbox } from '@/components/Checkbox';

export function Indeterminate() {
  const [items, setItems] = useState([
    { label: 'Notifications', checked: true },
    { label: 'Weekly digest', checked: false },
    { label: 'Marketing emails', checked: true },
  ]);
  const checkedCount = items.filter((i) => i.checked).length;
  const allChecked = checkedCount === items.length;
  const indeterminate = checkedCount > 0 && checkedCount < items.length;

  return (
    <div className="flex w-48 flex-col gap-1">
      <Checkbox
        indeterminate={indeterminate}
        checked={allChecked}
        label="Select all"
        padded
        onCheckedChange={(v) => setItems((arr) => arr.map((i) => ({ ...i, checked: v })))}
      />
      <div className="flex flex-col gap-1 pl-4">
        {items.map((item, idx) => (
          <Checkbox
            key={item.label}
            checked={item.checked}
            label={item.label}
            padded
            onCheckedChange={(v) => setItems((arr) => arr.map((i, n) => (n === idx ? { ...i, checked: v } : i)))}
          />
        ))}
      </div>
    </div>
  );
}

export function SettingsList() {
  const [settings, setSettings] = useState({ email: true, mentions: true, threads: true, events: false });
  const set = (k: keyof typeof settings) => (v: boolean) => setSettings((s) => ({ ...s, [k]: v }));
  return (
    <div className="flex w-96 flex-col gap-4">
      <Checkbox checked={settings.email} onCheckedChange={set('email')} label="Enable email notifications" />
      <Checkbox checked={settings.mentions} onCheckedChange={set('mentions')} label="Mentions" />
      <Checkbox
        checked={settings.threads}
        onCheckedChange={set('threads')}
        label="Email threads on assigned document"
        description="Get notified when an email is received on any of the documents assigned to you."
      />
      <Checkbox checked={settings.events} onCheckedChange={set('events')} label="Event reminders" />
    </div>
  );
}

export function HorizontalGroup() {
  const [s, setS] = useState({ inclusiveText: false, paymentSchedule: false, taxesAsTable: true });
  const set = (k: keyof typeof s) => (v: boolean) => setS((p) => ({ ...p, [k]: v }));
  return (
    <div className="flex w-[32rem] flex-col items-start gap-4">
      <p className="text-lg-medium text-ink-gray-9">Print settings</p>
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <Checkbox checked={s.inclusiveText} onCheckedChange={set('inclusiveText')} label="Show inclusive text in print" />
        <Checkbox checked={s.paymentSchedule} onCheckedChange={set('paymentSchedule')} label="Show payment schedule in print" />
        <Checkbox checked={s.taxesAsTable} onCheckedChange={set('taxesAsTable')} label="Show taxes as table in print" />
      </div>
    </div>
  );
}

export function SettingRow() {
  const [t, setT] = useState({ primary: true, promotions: true, social: true, updates: true });
  const set = (k: keyof typeof t) => (v: boolean) => setT((p) => ({ ...p, [k]: v }));
  return (
    <div className="flex w-[28rem] items-start gap-3 border-b border-outline-gray-1 py-3">
      <p className="w-40 shrink-0 pt-1.5 text-base text-ink-gray-7">Default ticket type</p>
      <div className="flex flex-col items-start gap-1">
        <Checkbox checked={t.primary} onCheckedChange={set('primary')} label="Primary" disabled />
        <Checkbox checked={t.promotions} onCheckedChange={set('promotions')} label="Promotions" />
        <Checkbox checked={t.social} onCheckedChange={set('social')} label="Social" />
        <Checkbox checked={t.updates} onCheckedChange={set('updates')} label="Updates" />
      </div>
    </div>
  );
}
