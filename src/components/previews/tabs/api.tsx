// Tabs API reference, ported from frappe-ui's Tabs.api.md (core props).
import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'value', description: 'Controlled selected tab value.', type: 'TabValue' },
  { name: 'onValueChange', description: 'Fired when the selected tab changes.', type: '(value: TabValue) => void' },
  { name: 'vertical', description: 'Renders tabs vertically.', type: 'boolean', default: 'false' },
  { name: 'tabs', description: 'Shorthand mode: items to generate triggers from.', type: 'TabItem[]' },
  { name: 'renderPanel', description: 'Shorthand mode: panel body for the selected tab.', type: '(tab: TabItem) => ReactNode' },
  { name: 'variant', description: 'Visual variant of the list.', type: 'TabsVariant', default: '"underline"' },
  { name: 'size', description: 'Trigger size.', type: 'TabsSize', default: '"sm"' },
  { name: 'edge', description: 'browser-tab + vertical only: attached edge.', type: 'TabsEdge' },
];

export function TabsApiReference() {
  return <PropsTable data={propsData} />;
}
