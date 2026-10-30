// TabButtons API reference, ported from frappe-ui's TabButtons.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'options', description: 'List of options to render.', type: 'TabButton[]' },
  { name: 'value', description: 'Controlled selected value.', type: 'TabValue' },
  { name: 'defaultValue', description: 'Initial value when uncontrolled.', type: 'TabValue' },
  { name: 'onValueChange', description: 'Fired when the selection changes.', type: '(value: TabValue) => void' },
  { name: 'variant', description: 'Visual variant, shared with the Tabs family.', type: 'TabsVariant', default: '"subtle"' },
  { name: 'size', description: 'Controls the tab size.', type: 'TabsSize', default: '"sm"' },
  { name: 'vertical', description: 'Stacks the buttons in a column.', type: 'boolean', default: 'false' },
  { name: 'edge', description: 'browser-tab + vertical only: the edge the tabs attach to.', type: 'TabsEdge', default: '"start"' },
  { name: 'fluid', description: 'Buttons stretch to fill the container width.', type: 'boolean', default: 'false' },
];

const slotsData: SlotRow[] = [
  { name: 'renderPrefix', description: 'Content before each tab label. Receives { button, active, disabled }.', type: '(ctx) => ReactNode' },
  { name: 'renderSuffix', description: 'Content after each tab label. Receives { button, active, disabled }.', type: '(ctx) => ReactNode' },
];

export function TabButtonsApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
