import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  {
    name: 'message',
    description: 'The error message to display.',
    type: 'ErrorMessageValue',
  },
];

export function ErrorMessageApiReference() {
  return <PropsTable data={propsData} />;
}
