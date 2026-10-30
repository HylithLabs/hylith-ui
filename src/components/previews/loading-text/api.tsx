import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  {
    name: 'text',
    description: 'Text shown next to the spinner.',
    type: 'string',
    default: '"Loading..."',
  },
];

export function LoadingTextApiReference() {
  return <PropsTable data={propsData} />;
}
