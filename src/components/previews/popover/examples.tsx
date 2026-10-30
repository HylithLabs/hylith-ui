'use client';

import { ComponentPreview } from '../playground';
import { FieldHelp, FilterPanel, ColorPicker } from './stories';

export function PopoverFieldHelp() {
  return (
    <ComponentPreview minHeight="180px" code={`<Popover side="right" arrow trigger={<button>?</button>}>
  <p className="w-60 p-3 text-p-sm text-ink-gray-7">Help text…</p>
</Popover>`}>
      <FieldHelp />
    </ComponentPreview>
  );
}

export function PopoverFilterPanel() {
  return (
    <ComponentPreview minHeight="260px" code={`<Popover
  open={open}
  onOpenChange={(o) => { setOpen(o); if (o) load(); }}
  trigger={<Button iconLeft={<ListFilter />} label="Filter" />}
>
  {/* checkboxes + Apply/Cancel */}
</Popover>`}>
      <FilterPanel />
    </ComponentPreview>
  );
}

export function PopoverColorPicker() {
  return (
    <ComponentPreview code={`<Popover bare open={open} onOpenChange={setOpen} trigger={<button className="size-6 rounded-full bg-surface-blue-7" />}>
  <div className="grid grid-cols-6 gap-2 rounded-5 bg-surface-gray-10 p-2 shadow-xl">…</div>
</Popover>`}>
      <ColorPicker />
    </ComponentPreview>
  );
}
