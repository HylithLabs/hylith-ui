// Switch API reference, ported from frappe-ui's Switch.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'checked', description: 'Controlled on/off state.', type: 'boolean' },
  { name: 'defaultChecked', description: 'Initial state when uncontrolled.', type: 'boolean' },
  { name: 'onCheckedChange', description: 'Fired when the state changes.', type: '(checked: boolean) => void' },
  { name: 'size', description: 'Size of the switch control', type: 'ToggleSize', default: '"sm"' },
  { name: 'controlPosition', description: 'Position of the control relative to the label. Defaults to `end`.', type: '"start" | "end"' },
  { name: 'disabled', description: 'Disables the switch and prevents interaction', type: 'boolean', default: 'false' },
  { name: 'icon', description: 'Optional icon rendered alongside the label.', type: 'ReactNode' },
  { name: 'label', description: 'Label rendered beside the switch.', type: 'string' },
  { name: 'description', description: 'Helper text rendered below. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the row; sets aria-invalid.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the field required (asterisk + aria).', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
];

const slotsData: SlotRow[] = [
  { name: 'icon', description: 'Icon rendered before the label.', type: 'ReactNode' },
];

export function SwitchApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
