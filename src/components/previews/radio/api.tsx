// Radio API reference, ported from frappe-ui's Radio.api.md.
import { PropsTable, type PropRow } from '../props-table';

const groupProps: PropRow[] = [
  { name: 'value', description: 'The selected value of the group.', type: 'RadioValue' },
  { name: 'onValueChange', description: 'Fired when the selected value changes.', type: '(value: RadioValue) => void' },
  { name: 'size', description: 'Size of every radio in the group.', type: 'ToggleSize', default: '"sm"' },
  { name: 'padded', description: 'Wraps each option in a clickable surface.', type: 'boolean', default: 'false' },
  { name: 'orientation', description: 'Layout + arrow-key axis.', type: '"vertical" | "horizontal"', default: '"vertical"' },
  { name: 'disabled', description: 'Disables every radio in the group.', type: 'boolean' },
  { name: 'label', description: 'Label above the group.', type: 'string' },
  { name: 'description', description: 'Helper text below the group.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the group.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the group required.', type: 'boolean' },
];

const radioProps: PropRow[] = [
  { name: 'value', description: 'The value this option represents.', required: true, type: 'RadioValue' },
  { name: 'disabled', description: "Disables this option only. The group's disabled still wins.", type: 'boolean' },
  { name: 'label', description: 'Label beside the control.', type: 'string' },
  { name: 'description', description: 'Helper text below the label.', type: 'string' },
];

export function RadioApiReference() {
  return (
    <>
      <h3>RadioGroup</h3>
      <PropsTable data={groupProps} />
      <h3>Radio</h3>
      <PropsTable data={radioProps} />
    </>
  );
}
