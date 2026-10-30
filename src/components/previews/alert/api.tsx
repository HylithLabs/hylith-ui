// Alert API reference, ported from frappe-ui's Alert.api.md.
import { PropsTable, SlotsTable, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'title', description: 'Main heading text. Optional when `titleContent` is used.', type: 'string' },
  { name: 'description', description: 'Supporting text; its presence switches to the banner layout.', type: 'string' },
  { name: 'theme', description: 'Color theme of the status icon and row action label.', type: 'StatusTheme', default: '"gray"' },
  { name: 'icon', description: 'undefined/true = auto icon, false = hidden, ReactNode = custom.', type: 'boolean | ReactNode' },
  { name: 'primaryAction', description: 'Primary action button (Button props + onClick({ dismiss })).', type: 'AlertAction' },
  { name: 'secondaryAction', description: 'Second action; its presence forces the banner layout.', type: 'AlertAction' },
  { name: 'dismissible', description: 'Shows the dismiss (×) button.', type: 'boolean', default: 'false' },
  { name: 'onDismiss', description: 'Fired when dismissed. The parent hides the alert.', type: '() => void' },
];

const slotsData: SlotRow[] = [
  { name: 'prefix', description: 'Overrides the status icon area.', type: 'ReactNode' },
  { name: 'titleContent', description: 'Rich title content (overrides `title`).', type: 'ReactNode' },
  { name: 'descriptionContent', description: 'Rich description; forces the banner layout.', type: 'ReactNode' },
];

export function AlertApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
    </>
  );
}
