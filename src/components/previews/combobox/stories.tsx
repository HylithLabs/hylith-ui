'use client';

import { useState } from 'react';
import { Combobox } from '@/components/Combobox';
import { PropsTable, type PropRow } from '../props-table';

export function ComboboxClearable() {
  const [value, setValue] = useState<string | null>('gray');
  return (
    <Combobox
      className="w-56"
      variant="outline"
      placeholder="Pick a colour"
      options={['gray', 'blue', 'green', 'red']}
      value={value}
      onValueChange={(next) => setValue(next == null ? null : String(next))}
      openOnFocus
      suffix={() =>
        value ? (
          <span
            role="button"
            aria-label="Clear"
            className="grid size-4 place-items-center text-ink-gray-5"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => { event.stopPropagation(); setValue(null); }}
          >
            ×
          </span>
        ) : null
      }
    />
  );
}

export function ComboboxCreate() {
  const [tags, setTags] = useState(['bug', 'enhancement', 'docs']);
  const [value, setValue] = useState<string | null>('');
  return (
    <div className="grid gap-3">
      <Combobox
        className="w-64"
        placeholder="Search or create a tag"
        openOnFocus
        value={value}
        onValueChange={(next) => setValue(next == null ? null : String(next))}
        options={[
          ...tags.map((tag) => ({ label: tag, value: tag })),
          {
            type: 'custom' as const,
            key: 'create',
            label: 'Create tag',
            condition: ({ query }: { query: string }) => {
              const q = query.trim().toLowerCase();
              if (!q) return false;
              return !tags.some((tag) => tag.toLowerCase() === q);
            },
            onClick: ({ query }: { query: string }) => {
              const next = query.trim();
              if (!next) return;
              setTags((current) => [...current, next]);
              setValue(next);
            },
          },
        ]}
        renderItem={(item, query) => item.key === 'create' ? <>Create <span className="font-medium">{query}</span></> : item.label}
      />
      <p className="text-sm text-ink-gray-5">Tags: {tags.join(', ')}</p>
    </div>
  );
}

const props: PropRow[] = [
  { name: 'value', type: 'string | number | null', description: 'Selected value.' },
  { name: 'onValueChange', type: '(value) => void', description: 'Called when an option is chosen.' },
  { name: 'options', type: 'ComboboxOption[]', description: 'Strings, { label, value }, or { type: "custom" } rows.' },
  { name: 'placeholder', type: 'string', description: 'Trigger and search placeholder.' },
  { name: 'openOnFocus', type: 'boolean', description: 'Opens the panel when the trigger is focused.' },
  { name: 'renderItemPrefix', type: '(item) => ReactNode', description: 'Leading content for each row.' },
  { name: 'suffix', type: '({ open }) => ReactNode', description: 'Replaces the chevron.' },
];

export function ComboboxApiReference() {
  return <PropsTable data={props} />;
}
