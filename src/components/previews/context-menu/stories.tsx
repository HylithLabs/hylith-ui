'use client';

import { useState } from 'react';
import { ContextMenu } from '@/components/ContextMenu';
import { PropsTable, type PropRow } from '../props-table';

export function ContextMenuSimple() {
  const [last, setLast] = useState('Right-click the card');
  return (
    <div className="grid gap-3">
      <ContextMenu
        options={[
          { label: 'Rename', onClick: () => setLast('Rename') },
          { label: 'Duplicate', onClick: () => setLast('Duplicate') },
          { group: 'Danger', options: [{ label: 'Delete', theme: 'red', onClick: () => setLast('Delete') }] },
        ]}
      >
        <div className="grid h-28 w-64 place-items-center rounded-6 border border-dashed border-outline-gray-3 text-base text-ink-gray-6">
          Right-click
        </div>
      </ContextMenu>
      <p className="text-sm text-ink-gray-5">{last}</p>
    </div>
  );
}

export function ContextMenuGroups() {
  return (
    <ContextMenu
      options={[
        { label: 'Open', onClick: () => {} },
        {
          label: 'Share',
          submenu: [
            { label: 'Copy link', onClick: () => {} },
            { label: 'Email', onClick: () => {} },
          ],
        },
      ]}
    >
      <div className="grid h-28 w-64 place-items-center rounded-6 border border-dashed border-outline-gray-3 text-base text-ink-gray-6">
        Right-click for a submenu
      </div>
    </ContextMenu>
  );
}

const props: PropRow[] = [
  { name: 'options', type: 'MenuOptions', required: true, description: 'Items and groups. A group is { group, options }. submenu nests another menu.' },
  { name: 'open', type: 'boolean', description: 'Controlled open state.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the menu opens or closes.' },
  { name: 'children', type: 'ReactNode', description: 'The element that opens the menu on right-click.' },
];

export function ContextMenuApiReference() {
  return <PropsTable data={props} />;
}
