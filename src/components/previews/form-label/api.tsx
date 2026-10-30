import { PropsTable, type PropRow } from '../props-table';

const propsData: PropRow[] = [
  { name: 'label', description: 'Text content of the label.', required: true, type: 'string' },
  {
    name: 'id',
    description: 'id of the form control this label is for; wired to the `htmlFor` attribute.',
    type: 'string',
  },
  {
    name: 'required',
    description: 'Marks the field as required; renders an asterisk and an accessible "(required)" note.',
    type: 'boolean',
  },
];

export function FormLabelApiReference() {
  return <PropsTable data={propsData} />;
}
