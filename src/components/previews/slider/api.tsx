import { ExposedTable, PropsTable, SlotsTable, type ExposedRow, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'step', description: 'Step interval between slider values.', type: 'number', default: '1' },
  { name: 'max', description: 'Maximum allowed slider value.', type: 'number', default: '100' },
  { name: 'min', description: 'Minimum allowed slider value. Negative values enable bidirectional fill from zero.', type: 'number', default: '0' },
  { name: 'size', description: 'Visual size of the slider.', type: '"sm" | "md"', default: '"sm"' },
  { name: 'disabled', description: 'Disables the slider.', type: 'boolean', default: 'false' },
  { name: 'label', description: 'Label rendered above the track.', type: 'string' },
  { name: 'description', description: 'Helper text below the track. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message below the track. Same values as `ErrorMessage`.', type: 'ErrorMessageValue' },
  { name: 'required', description: 'Marks the field required. The asterisk is announced from the label.', type: 'boolean' },
  { name: 'id', description: 'HTML id of the control. Auto-generated if omitted.', type: 'string' },
  { name: 'value', description: 'The current slider value. Always an array of numbers.', type: 'number[]' },
  { name: 'onValueChange', description: 'Called on every step of a drag or key press.', type: '(value: number[]) => void' },
  { name: 'onValueCommit', description: 'Called once when a drag ends, and on each key press.', type: '(value: number[]) => void' },
];

const slotsData: SlotRow[] = [
  { name: 'renderLabel', description: 'Overrides the label. Receives `{ required }`.', type: '(props: { required: boolean }) => ReactNode' },
  { name: 'descriptionContent', description: 'Overrides the description. Still shown when `error` is set.', type: 'ReactNode' },
];

const exposedData: ExposedRow[] = [
  { name: 'focus', description: 'Moves focus to the thumb. A range slider focuses its first thumb.', type: '(options?: FocusOptions) => void' },
];

export function SliderApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
      <ExposedTable data={exposedData} />
    </>
  );
}
