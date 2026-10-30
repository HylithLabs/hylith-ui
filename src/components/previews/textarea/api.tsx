// Textarea API reference, ported from frappe-ui's Textarea.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'size', description: 'Controls spacing, radius and min-height. Text stays 13px at every size.', type: 'InputSize', default: '"sm"' },
  { name: 'variant', description: 'Visual style variant.', type: 'InputVariant', default: '"subtle"' },
  { name: 'placeholder', description: 'Placeholder text shown when empty.', type: 'string' },
  { name: 'disabled', description: 'Disables user interaction.', type: 'boolean' },
  { name: 'value', description: 'Bound value of the textarea.', type: 'string' },
  { name: 'onValueChange', description: 'Called with the new value on input.', type: '(value: string) => void' },
  { name: 'rows', description: 'Number of visible text rows.', type: 'number', default: '3' },
  { name: 'label', description: 'Label rendered above the field.', type: 'string' },
  { name: 'description', description: 'Helper text below the field. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the field; sets aria-invalid.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the field required (asterisk + aria).', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
];

const slotsData: SlotRow[] = [];

export function TextareaApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      {slotsData.length > 0 && <SlotsTable data={slotsData} />}
    </>
  );
}
