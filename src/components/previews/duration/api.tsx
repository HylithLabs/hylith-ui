import { ExposedTable, PropsTable, SlotsTable, type ExposedRow, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'value', description: 'The duration value in seconds.', type: 'number | null', default: 'null' },
  { name: 'onValueChange', description: 'Called when the saved value changes.', type: '(value: number | null) => void' },
  { name: 'placeholder', description: 'Placeholder shown when the input is empty.', type: 'string', default: '"1h 30m 45s"' },
  { name: 'format', description: 'How the saved value is rendered when not focused: `short`, `long`, `colon`, or a token template.', type: 'DurationFormat', default: '"short"' },
  { name: 'size', description: 'Visual size of the input. Forwarded to `TextInput`.', type: 'InputSize' },
  { name: 'variant', description: 'Style variant of the input. Forwarded to `TextInput`.', type: 'InputVariant' },
  { name: 'disabled', description: 'Disables the input when true.', type: 'boolean' },
  { name: 'label', description: 'Label rendered above the input.', type: 'string' },
  { name: 'description', description: 'Helper text below the input. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message below the input. Same values as `ErrorMessage`.', type: 'ErrorMessageValue' },
  { name: 'required', description: 'Marks the field required.', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
];

const slotsData: SlotRow[] = [
  { name: 'renderLabel', description: 'Overrides the label. Receives `{ required }`.', type: '(props: { required: boolean }) => ReactNode' },
  { name: 'descriptionContent', description: 'Overrides the description. Still shown when `error` is set.', type: 'ReactNode' },
];

const exposedData: ExposedRow[] = [
  { name: 'focus', description: 'Moves focus to the input.', type: '(options?: FocusOptions) => void' },
];

export function DurationApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
      <ExposedTable data={exposedData} />
    </>
  );
}
