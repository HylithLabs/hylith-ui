'use client';

import { useState } from 'react';
import { FormControl } from '@/components/FormControl';
import { PropsTable, type PropRow } from '../props-table';

export function FormControlFields() {
  const [values, setValues] = useState<Record<string, unknown>>({
    company: 'Acme Inc.',
    currency: 'USD',
    fiscalYearStart: '2026-04-01',
    address: '',
    sendReports: false,
  });
  const set = (name: string) => (value: unknown) => setValues((current) => ({ ...current, [name]: value }));
  return (
    <div className="grid w-full max-w-md gap-4">
      <FormControl type="text" label="Company name" value={values.company} onValueChange={set('company')} />
      <FormControl type="select" label="Default currency" options={['USD', 'EUR', 'INR']} value={values.currency as string} onValueChange={set('currency')} />
      <FormControl type="date" label="Fiscal year starts" value={values.fiscalYearStart} onValueChange={set('fiscalYearStart')} />
      <FormControl type="textarea" label="Address" value={values.address} onValueChange={set('address')} />
      <FormControl type="checkbox" label="Email monthly reports" checked={Boolean(values.sendReports)} onCheckedChange={(checked) => set('sendReports')(checked)} />
    </div>
  );
}

const props: PropRow[] = [
  { name: 'type', type: 'FormControlType', default: 'text', description: 'Which control to render.' },
  { name: 'label', type: 'string', description: 'Field label.' },
  { name: 'description', type: 'string', description: 'Help text under the control.' },
  { name: 'error', type: 'string', description: 'Error message.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: 'sm', description: 'Checkbox clamps lg to md.' },
  { name: 'variant', type: "'subtle' | 'outline' | 'ghost'", default: 'subtle', description: 'Passed to text, select, and combobox.' },
  { name: 'options', type: 'Option[]', description: 'Options for select and combobox.' },
];

export function FormControlApiReference() {
  return <PropsTable data={props} />;
}
