import { ExposedTable, PropsTable, SlotsTable, type ExposedRow, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'side', description: 'Side of the trigger the card is placed on.', type: 'HoverCardSide', default: '"bottom"' },
  { name: 'align', description: 'Alignment of the card relative to the trigger.', type: 'HoverCardAlign', default: '"start"' },
  { name: 'offset', description: 'Distance in pixels between the card and the trigger.', type: 'number', default: '4' },
  { name: 'portalTo', description: 'Where the card is portaled. A CSS selector or an element. Unset uses `document.body`.', type: 'string | HTMLElement' },
  { name: 'collisionPadding', description: 'Padding (in pixels) kept between the card and the viewport edges.', type: 'number', default: '10' },
  { name: 'hoverDelay', description: 'Delay in milliseconds before the card opens.', type: 'number', default: '300' },
  { name: 'leaveDelay', description: 'Delay in milliseconds before the card closes.', type: 'number', default: '300' },
  { name: 'arrow', description: 'Render a small arrow pointing at the trigger.', type: 'boolean', default: 'false' },
  { name: 'open', description: 'Controls the visibility of the hover card.', type: 'boolean' },
  { name: 'onOpenChange', description: 'Called when the open state changes.', type: '(open: boolean) => void' },
];

const slotsData: SlotRow[] = [
  { name: 'trigger', description: 'Trigger element. A function receives `{ open, setOpen, close }`.', type: 'ReactNode | (slot) => ReactNode' },
  { name: 'children', description: 'Card contents, rendered inside the popover panel.', type: 'ReactNode | (slot) => ReactNode' },
];

const exposedData: ExposedRow[] = [
  { name: 'open', description: 'Opens the card.', type: '() => void' },
  { name: 'close', description: 'Closes the card.', type: '() => void' },
];

export function HoverCardApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
      <ExposedTable data={exposedData} />
    </>
  );
}
