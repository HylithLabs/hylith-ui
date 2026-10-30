import { ExposedTable, PropsTable, SlotsTable, type ExposedRow, type PropRow, type SlotRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'orientation', description: 'Which scrollbars to render.', type: '"vertical" | "horizontal" | "both"', default: '"vertical"' },
  { name: 'scrollHideDelay', description: 'Idle delay (ms) before the thumb fades out.', type: 'number', default: '600' },
  { name: 'viewportClass', description: 'Extra classes for the scrolling viewport (e.g. padding).', type: 'string' },
  { name: 'className', description: 'Classes on the root. They do not reach the scrolling element.', type: 'string' },
];

const slotsData: SlotRow[] = [
  { name: 'children', description: 'The scrolling content.', type: 'ReactNode' },
];

const exposedData: ExposedRow[] = [
  { name: 'viewportElement', description: 'The element that actually scrolls. Null until mounted.', type: 'HTMLElement | null' },
];

export function ScrollAreaApiReference() {
  return (
    <>
      <PropsTable data={propsData} />
      <SlotsTable data={slotsData} />
      <ExposedTable data={exposedData} />
    </>
  );
}
