// Button API reference, ported from frappe-ui's Button.api.md (MIT). Types
// adapted to the React component (icons are ReactNode; route is a string).
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'theme', description: 'Visual color theme of the button', type: 'Theme', default: "'gray'" },
  { name: 'size', description: 'Controls the button size', type: 'Size', default: "'sm'" },
  { name: 'variant', description: 'Visual style of the button', type: 'Variant', default: "'subtle'" },
  { name: 'label', description: 'Text label displayed inside the button', type: 'string' },
  { name: 'icon', description: 'Icon shown when no left or right icon is specified', type: 'ReactNode' },
  { name: 'iconLeft', description: 'Icon shown before the label', type: 'ReactNode' },
  { name: 'iconRight', description: 'Icon shown after the label', type: 'ReactNode' },
  { name: 'tooltip', description: 'Tooltip text shown on hover', type: 'string' },
  { name: 'loading', description: 'Shows a loading state and disables interaction', type: 'boolean', default: 'false' },
  { name: 'loadingText', description: 'Text shown while the button is loading', type: 'string' },
  { name: 'disabled', description: 'Disables the button', type: 'boolean', default: 'false' },
  { name: 'route', description: 'Router destination when used as a link', type: 'string' },
  { name: 'href', description: 'External URL, opened in a new tab.', type: 'string' },
  { name: 'type', description: 'Native button type', type: '"button" | "submit" | "reset"', default: "'button'" },
];

const slotsData: SlotRow[] = [
  { name: 'prefix', description: 'Content shown before the button label (left icon / custom content)', type: 'ReactNode' },
  { name: 'icon', description: 'Icon-only content for icon buttons', type: 'ReactNode' },
  { name: 'children', description: 'Main button content (overrides `label`)', type: 'ReactNode' },
  { name: 'suffix', description: 'Content shown after the button label (right icon / custom content)', type: 'ReactNode' },
];

export function ButtonApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
