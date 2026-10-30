// Rating API reference, ported from frappe-ui's Rating.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'value', description: 'Current rating value, 0..max, in increments of step.', type: 'number', default: '0' },
  { name: 'onValueChange', description: 'Fired when the rating changes.', type: '(value: number) => void' },
  { name: 'max', description: 'Number of stars. Defaults to 5.', type: 'number' },
  { name: 'step', description: 'Granularity: 1 for whole stars, 0.5 for half stars.', type: '1 | 0.5', default: '1' },
  { name: 'disabled', description: 'If true, disables interaction.', type: 'boolean', default: 'false' },
  { name: 'icon', description: 'Custom icon node for every star (defaults to a filled star).', type: 'ReactNode' },
  { name: 'size', description: 'Size of the rating component.', type: 'InputSize', default: '"sm"' },
  { name: 'label', description: 'Label rendered above the stars.', type: 'string' },
  { name: 'description', description: 'Helper text below. Hidden when `error` is set.', type: 'string' },
  { name: 'error', description: 'Error message(s) below the stars; sets aria-invalid.', type: 'string | string[] | Error' },
  { name: 'required', description: 'Marks the field required (asterisk + aria).', type: 'boolean' },
];

const slotsData: SlotRow[] = [
  { name: 'renderIcon', description: 'Per-half icon renderer. Receives { index, side, state, leftState, rightState, value, previewValue, max }.', type: '(ctx) => ReactNode' },
];

export function RatingApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
