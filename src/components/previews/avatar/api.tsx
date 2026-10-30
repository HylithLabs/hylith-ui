// Avatar API reference, ported from frappe-ui's Avatar.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'image', description: 'Image URL used for the avatar.', type: 'string' },
  { name: 'label', description: 'Fallback text shown when the image is missing.', type: 'string' },
  { name: 'size', description: 'Controls the overall size.', type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"', default: '"md"' },
  { name: 'shape', description: 'Avatar shape.', type: '"circle" | "square"', default: '"circle"' },
  { name: 'theme', description: 'Color theme for the fallback avatar.', type: 'AvatarTheme', default: '"gray"' },
];

const slotsData: SlotRow[] = [
  { name: 'children', description: 'Custom content inside the avatar (icon / initials replacement).', type: 'ReactNode' },
  { name: 'indicator', description: 'Small indicator at the bottom-right.', type: 'ReactNode' },
];

export function AvatarApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
