// Popover API reference, ported from frappe-ui's Popover.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'trigger', description: 'Trigger element (rendered as-child).', required: true, type: 'ReactNode' },
  { name: 'open', description: 'Controlled open state.', type: 'boolean' },
  { name: 'onOpenChange', description: 'Fired when the open state changes.', type: '(open: boolean) => void' },
  { name: 'side', description: 'Side of the trigger to render on.', type: 'PopoverSide', default: '"bottom"' },
  { name: 'align', description: 'Alignment along the chosen side.', type: 'PopoverAlign', default: '"start"' },
  { name: 'offset', description: 'Distance in px from the trigger.', type: 'number', default: '4' },
  { name: 'collisionPadding', description: 'Padding kept from the viewport edge.', type: 'number', default: '10' },
  { name: 'dismissible', description: 'Closes on outside click / Escape.', type: 'boolean', default: 'true' },
  { name: 'matchTriggerWidth', description: 'Content min-width matches the trigger.', type: 'boolean', default: 'false' },
  { name: 'bare', description: 'Render content without the panel shell.', type: 'boolean', default: 'false' },
  { name: 'arrow', description: 'Render an arrow pointing at the trigger.', type: 'boolean', default: 'false' },
];

const slotsData: SlotRow[] = [
  { name: 'children', description: 'Popover content, inside the panel shell unless `bare`.', type: 'ReactNode' },
];

export function PopoverApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
