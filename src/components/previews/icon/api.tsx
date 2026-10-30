import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  {
    name: 'icon',
    description:
      'Icon source. A `lucide-*` string, an emoji or symbol, or a React component. Any other string renders nothing and warns once in dev.',
    type: 'string | Component | null',
  },
  {
    name: 'name',
    description: 'Same values as `icon`. `icon` wins when both are set.',
    type: 'string | Component | null',
  },
];

export function IconApiReference() {
  return <PropsTable data={propsData} />;
}
