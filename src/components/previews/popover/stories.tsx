'use client';

// Popover example stories, ported from frappe-ui's Popover/stories/*.vue.
import { useState } from 'react';
import { CircleHelp, ListFilter } from 'lucide-react';
import { Popover } from '@/components/Popover';
import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';

export function FieldHelp() {
  return (
    <div className="flex items-center gap-1.5 text-base text-ink-gray-8">
      Billing email
      <Popover
        side="right"
        arrow
        trigger={
          <button type="button" className="grid size-5 place-items-center rounded-full text-ink-gray-5 hover:bg-surface-gray-2" aria-label="About billing email">
            <CircleHelp className="size-4" aria-hidden="true" />
          </button>
        }
      >
        <p className="w-60 p-3 text-p-sm text-ink-gray-7">
          Invoices and payment receipts go to this address. It can differ from the account owner&rsquo;s email.
        </p>
      </Popover>
    </div>
  );
}

export function FilterPanel() {
  const statuses = ['Open', 'Replied', 'Resolved', 'Closed'];
  const [selected, setSelected] = useState<string[]>(['Open']);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Record<string, boolean>>({});

  const load = () => setDraft(Object.fromEntries(statuses.map((s) => [s, selected.includes(s)])));
  const apply = () => { setSelected(statuses.filter((s) => draft[s])); setOpen(false); };

  return (
    <Popover
      open={open}
      onOpenChange={(o) => { setOpen(o); if (o) load(); }}
      side="bottom"
      align="start"
      trigger={<Button iconLeft={<ListFilter />} label={selected.length ? `Status: ${selected.length}` : 'Filter'} />}
    >
      <div className="w-56 p-3">
        <p className="text-sm-medium text-ink-gray-5">Status</p>
        <div className="mt-2 flex flex-col gap-2">
          {statuses.map((s) => (
            <Checkbox key={s} checked={Boolean(draft[s])} onCheckedChange={(v) => setDraft((d) => ({ ...d, [s]: v }))} label={s} />
          ))}
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <Button label="Cancel" onClick={() => setOpen(false)} />
          <Button variant="solid" label="Apply" onClick={apply} />
        </div>
      </div>
    </Popover>
  );
}

export function ColorPicker() {
  const colors = [
    { name: 'Gray', class: 'bg-surface-gray-7' },
    { name: 'Blue', class: 'bg-surface-blue-7' },
    { name: 'Green', class: 'bg-surface-green-7' },
    { name: 'Amber', class: 'bg-surface-amber-7' },
    { name: 'Red', class: 'bg-surface-red-7' },
    { name: 'Violet', class: 'bg-surface-violet-7' },
  ];
  const [color, setColor] = useState(colors[1]);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-2 text-base text-ink-gray-8">
      Label color
      <Popover
        bare
        open={open}
        onOpenChange={setOpen}
        trigger={<button type="button" className={`size-6 rounded-full ${color.class}`} aria-label={`Label color: ${color.name}`} />}
      >
        <div className="grid grid-cols-6 gap-2 rounded-5 bg-surface-gray-10 p-2 shadow-xl">
          {colors.map((o) => (
            <button key={o.name} type="button" className={`size-6 rounded-full ${o.class}`} aria-label={o.name} onClick={() => { setColor(o); setOpen(false); }} />
          ))}
        </div>
      </Popover>
    </div>
  );
}
