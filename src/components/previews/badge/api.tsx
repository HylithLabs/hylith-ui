// Badge API reference, ported from frappe-ui's Badge.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'theme', description: 'Visual color theme of the badge', type: '"gray" | "blue" | "green" | "amber" | "red" | "violet"', default: '"gray"' },
  { name: 'size', description: 'Controls the size of the badge', type: '"sm" | "md" | "lg"', default: '"md"' },
  { name: 'variant', description: 'Visual style of the badge', type: '"solid" | "subtle" | "outline" | "ghost"', default: '"subtle"' },
  { name: 'label', description: 'Content displayed inside the badge', type: 'string | number' },
];

const slotsData: SlotRow[] = [
  { name: 'prefix', description: 'Content shown before the badge label', type: 'ReactNode' },
  { name: 'children', description: 'Main badge content (overrides `label` prop)', type: 'ReactNode' },
  { name: 'suffix', description: 'Content shown after the badge label', type: 'ReactNode' },
];

export function BadgeApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
