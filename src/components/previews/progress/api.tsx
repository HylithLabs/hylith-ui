// Progress API reference, ported from frappe-ui's Progress.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'value', description: 'Current progress value, 0–100.', required: true, type: 'number' },
  { name: 'size', description: 'Size of the progress bar.', type: '"sm" | "md" | "lg" | "xl"', default: '"sm"' },
  { name: 'label', description: 'Optional text label above the bar.', type: 'string' },
  { name: 'hint', description: 'Show the value as a percentage on the right of the label.', type: 'boolean', default: 'false' },
  { name: 'intervals', description: 'Number of interval markers; omit for a continuous bar.', type: 'number' },
];

const slotsData: SlotRow[] = [
  { name: 'hintContent', description: 'Custom hint content (replaces the default percentage).', type: 'ReactNode' },
];

export function ProgressApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
