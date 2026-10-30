'use client';

// Dropdown example stories, ported from frappe-ui's Dropdown/stories/*.vue
// (core: items + grouped options). Submenu / switch rows are not yet ported.
import { useState } from 'react';
import { Pen, Copy, Trash2, Archive, Share2, MoreHorizontal } from 'lucide-react';
import { Dropdown, type DropdownOption } from '@/components/Dropdown';
import { Button } from '@/components/Button';

export function Simple() {
  const [last, setLast] = useState('');
  const actions: DropdownOption[] = [
    { label: 'Edit', icon: <Pen />, onClick: () => setLast('Edited') },
    { label: 'Duplicate', icon: <Copy />, onClick: () => setLast('Duplicated') },
    { label: 'Delete', icon: <Trash2 />, theme: 'red', onClick: () => setLast('Deleted') },
  ];
  return (
    <div className="grid justify-items-center gap-3">
      <Dropdown options={actions} button={{ icon: <MoreHorizontal />, label: 'Options' }} />
      <div className="text-sm text-ink-gray-5">{last || 'Pick an action'}</div>
    </div>
  );
}

export function KebabMenu() {
  const tasks = [
    { title: 'Ship Combobox v1', meta: 'Due Friday · Engineering' },
    { title: 'Write migration guide', meta: 'In review · Design' },
    { title: 'Audit selection components', meta: 'Backlog · Platform' },
  ];
  const rowActions = (title: string): DropdownOption[] => [
    {
      group: 'Manage',
      options: [
        { label: 'Rename', icon: <Pen />, onClick: () => console.log('rename', title) },
        { label: 'Duplicate', icon: <Copy />, onClick: () => console.log('duplicate', title) },
        { label: 'Share', icon: <Share2 />, onClick: () => console.log('share', title) },
      ],
    },
    {
      group: 'Move',
      options: [
        { label: 'Archive', icon: <Archive />, onClick: () => console.log('archive', title) },
        { label: 'Delete', icon: <Trash2 />, theme: 'red', onClick: () => console.log('delete', title) },
      ],
    },
  ];
  return (
    <div className="w-80 divide-y divide-outline-gray-1 rounded-6 border border-outline-gray-1 bg-surface-base">
      {tasks.map((task) => (
        <div key={task.title} className="flex items-center gap-3 px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <div className="truncate text-base text-ink-gray-8">{task.title}</div>
            <div className="truncate text-p-sm text-ink-gray-5">{task.meta}</div>
          </div>
          <Dropdown align="end" options={rowActions(task.title)} trigger={<Button variant="ghost" icon={<MoreHorizontal />} label="Row actions" />} />
        </div>
      ))}
    </div>
  );
}
