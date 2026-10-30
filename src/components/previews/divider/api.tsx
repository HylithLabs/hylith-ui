// Divider API reference, ported from frappe-ui's Divider.api.md.
import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'orientation', description: 'Which way the rule runs.', type: '"horizontal" | "vertical"', default: '"horizontal"' },
  { name: 'align', description: 'Where the action sits along the rule. Ignored without an `action`.', type: '"start" | "center" | "end"', default: '"center"' },
  { name: 'flexItem', description: "Stretches a vertical divider to its flex parent's cross-axis size.", type: 'boolean' },
  { name: 'action', description: 'Renders a button on the rule instead of a bare `<hr>`.', type: 'DividerAction' },
];

export function DividerApiReference() {
  return <PropsTable data={propsData} />;
}
