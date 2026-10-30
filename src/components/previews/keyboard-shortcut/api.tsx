import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'bg', description: 'Background chip style.', type: 'boolean' },
  {
    name: 'combo',
    description: 'Shortcut combo string, e.g. `"Mod+Shift+K"`. `Mod` resolves to Cmd on macOS, Ctrl elsewhere.',
    type: 'string',
  },
  {
    name: 'showPlus',
    description:
      "Draw `+` between keys. `'auto'` draws it only between two text keys: \"Ctrl+K\", but \"⌘K\" and \"⇧F2\". Plain mode only.",
    type: 'boolean | "auto"',
    default: '"auto"',
  },
  {
    name: 'altCombos',
    description: 'Alternative equivalent combos, rendered after a `/` separator (display only).',
    type: 'string[]',
    default: '[]',
  },
  {
    name: 'useIcons',
    description: 'Render icons for the arrow, Enter, Backspace and Delete keys.',
    type: 'boolean',
    default: 'true',
  },
];

const slotsData: SlotRow[] = [
  { name: 'children', description: 'Fallback content shown when no `combo` is given.', type: 'ReactNode' },
];

export function KeyboardShortcutApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
