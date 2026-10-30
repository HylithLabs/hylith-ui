// TextInput API reference, ported from frappe-ui's TextInput.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'type', description: 'HTML input type (text, email, number, password, etc.).', type: 'string', default: '"text"' },
  { name: 'size', description: 'Visual size of the input.', type: 'InputSize', default: '"sm"' },
  { name: 'variant', description: 'Style variant of the input.', type: 'InputVariant', default: '"subtle"' },
  { name: 'placeholder', description: 'Placeholder text shown when the input is empty.', type: 'string' },
  { name: 'disabled', description: 'Disables the input when true.', type: 'boolean' },
  { name: 'value', description: 'Bound value of the input.', type: 'string | number' },
  { name: 'onValueChange', description: 'Called with the new value on input.', type: '(value: string) => void' },
  { name: 'label', description: 'Label rendered above the input.', type: 'string' },
  { name: 'description', description: 'Helper text below the input. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the input; sets aria-invalid.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the field required (asterisk + aria).', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
];

const slotsData: SlotRow[] = [
  { name: 'prefix', description: 'Content rendered before the input (left side)', type: 'ReactNode' },
  { name: 'suffix', description: 'Content rendered after the input (right side)', type: 'ReactNode' },
  { name: 'renderLabel', description: 'Replaces the label text and required marker. Receives `{ required }`.', type: '(props: { required: boolean }) => ReactNode' },
  { name: 'descriptionContent', description: 'Replaces the description. Still shown when `error` is set, above the error.', type: 'ReactNode' },
];

export function TextInputApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
