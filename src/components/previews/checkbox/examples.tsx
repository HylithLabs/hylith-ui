'use client';

import { ComponentPreview } from '../playground';
import { Indeterminate, SettingsList, HorizontalGroup, SettingRow } from './stories';

export function CheckboxIndeterminate() {
  return (
    <ComponentPreview
      code={`<Checkbox
  indeterminate={indeterminate}
  checked={allChecked}
  label="Select all"
  padded
  onCheckedChange={selectAll}
/>
{items.map((item) => (
  <Checkbox key={item.label} checked={item.checked} label={item.label} padded onCheckedChange={...} />
))}`}
    >
      <Indeterminate />
    </ComponentPreview>
  );
}

export function CheckboxSettingsList() {
  return (
    <ComponentPreview
      code={`<Checkbox checked={settings.email} onCheckedChange={...} label="Enable email notifications" />
<Checkbox
  checked={settings.threads}
  onCheckedChange={...}
  label="Email threads on assigned document"
  description="Get notified when an email is received on any assigned document."
/>`}
    >
      <SettingsList />
    </ComponentPreview>
  );
}

export function CheckboxHorizontalGroup() {
  return (
    <ComponentPreview
      code={`<div className="flex flex-wrap gap-x-8 gap-y-2">
  <Checkbox checked={s.inclusiveText} onCheckedChange={...} label="Show inclusive text in print" />
  <Checkbox checked={s.paymentSchedule} onCheckedChange={...} label="Show payment schedule in print" />
  <Checkbox checked={s.taxesAsTable} onCheckedChange={...} label="Show taxes as table in print" />
</div>`}
    >
      <HorizontalGroup />
    </ComponentPreview>
  );
}

export function CheckboxSettingRow() {
  return (
    <ComponentPreview
      code={`<Checkbox checked={t.primary} onCheckedChange={...} label="Primary" disabled />
<Checkbox checked={t.promotions} onCheckedChange={...} label="Promotions" />
<Checkbox checked={t.social} onCheckedChange={...} label="Social" />`}
    >
      <SettingRow />
    </ComponentPreview>
  );
}
