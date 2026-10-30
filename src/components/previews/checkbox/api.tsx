// Checkbox API reference, ported from frappe-ui's Checkbox.api.md.
import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'checked', description: 'Controlled checked state.', type: 'boolean' },
  { name: 'defaultChecked', description: 'Initial state when uncontrolled.', type: 'boolean' },
  { name: 'onCheckedChange', description: 'Fired when the state changes.', type: '(checked: boolean) => void' },
  { name: 'size', description: 'Controls the size of the checkbox.', type: 'ToggleSize', default: '"sm"' },
  { name: 'padded', description: 'Wraps control + label in a clickable surface.', type: 'boolean', default: 'false' },
  { name: 'indeterminate', description: 'Renders the mixed "—" state (visual only).', type: 'boolean', default: 'false' },
  { name: 'disabled', description: 'Disables the checkbox interaction.', type: 'boolean' },
  { name: 'label', description: 'Label rendered beside the box.', type: 'string' },
  { name: 'description', description: 'Helper text below the label. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the label; sets aria-invalid.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the field required (asterisk + aria).', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
];

export function CheckboxApiReference() {
  return <PropsTable data={propsData} />;
}
