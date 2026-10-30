// Dropdown API reference, ported from frappe-ui's Dropdown.api.md (core props).
import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'button', description: 'Button config for the default trigger.', type: 'Partial<ButtonProps>' },
  { name: 'trigger', description: 'Custom trigger element (as-child). Overrides `button`.', type: 'ReactNode' },
  { name: 'options', description: 'Flat or grouped options.', type: 'DropdownOption[]', default: '[]' },
  { name: 'open', description: 'Controlled open state.', type: 'boolean' },
  { name: 'onOpenChange', description: 'Fired when the open state changes.', type: '(open: boolean) => void' },
  { name: 'align', description: 'Alignment along the trigger edge.', type: 'DropdownAlign', default: '"start"' },
  { name: 'side', description: 'Side the menu appears on.', type: 'DropdownSide', default: '"bottom"' },
  { name: 'offset', description: 'Offset in px between trigger and menu.', type: 'number', default: '4' },
  { name: 'matchTriggerWidth', description: 'Menu width matches the trigger.', type: 'boolean' },
];

export function DropdownApiReference() {
  return <PropsTable data={propsData} />;
}
