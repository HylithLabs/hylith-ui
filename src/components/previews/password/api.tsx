import { ExposedTable, PropsTable, SlotsTable, type ExposedRow, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'size', description: 'Visual size of the input.', type: 'InputSize', default: '"sm"' },
  { name: 'variant', description: 'Style variant of the input.', type: 'InputVariant', default: '"subtle"' },
  { name: 'placeholder', description: 'Placeholder text shown when the input is empty.', type: 'string' },
  { name: 'disabled', description: 'Disables the input when true.', type: 'boolean' },
  { name: 'label', description: 'Label rendered above the input.', type: 'string' },
  {
    name: 'description',
    description: 'Helper text rendered below the input. Hidden when `error` is set. `descriptionContent` is not: it renders above the error.',
    type: 'string',
  },
  {
    name: 'error',
    description:
      'Error message rendered below the input. Takes a string, an array of strings, or an `Error` — the same value `ErrorMessage` takes.',
    type: 'ErrorMessageValue',
  },
  {
    name: 'required',
    description: 'Marks the field as required. Renders an asterisk next to the label and sets `required` / `aria-required` on the input.',
    type: 'boolean',
  },
  { name: 'id', description: 'HTML id of the underlying control. Auto-generated if omitted.', type: 'string' },
  { name: 'value', description: 'The current password value.', type: 'string' },
  { name: 'defaultValue', description: 'Initial value when uncontrolled.', type: 'string' },
  { name: 'onValueChange', description: 'Called with the new value on input.', type: '(value: string) => void' },
];

const slotsData: SlotRow[] = [
  { name: 'prefix', description: 'Content shown before the input field (left icon / custom content).', type: 'ReactNode' },
  {
    name: 'renderLabel',
    description: 'Overrides the rendered label content. Receives `{ required }`.',
    type: '(props: { required: boolean }) => ReactNode',
  },
  {
    name: 'descriptionContent',
    description: 'Overrides the rendered description content. Still shown when `error` is set.',
    type: 'ReactNode',
  },
];

const exposedData: ExposedRow[] = [
  { name: 'inputElement', description: 'The native element the user types into. `null` before mount.', type: 'HTMLInputElement | null' },
  { name: 'focus', description: 'Moves focus to the password input.', type: '(options?: FocusOptions) => void' },
];

export function PasswordApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
      <ExposedTable data={exposedData} />
    </>
  );
}
