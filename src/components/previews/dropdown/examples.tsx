'use client';

import { ComponentPreview } from '../playground';
import { Simple, KebabMenu } from './stories';

export function DropdownSimple() {
  return (
    <ComponentPreview minHeight="200px" code={`const actions = [
  { label: 'Edit', icon: <Pen />, onClick: edit },
  { label: 'Duplicate', icon: <Copy />, onClick: duplicate },
  { label: 'Delete', icon: <Trash2 />, theme: 'red', onClick: remove },
]

<Dropdown options={actions} button={{ icon: <MoreHorizontal />, label: 'Options' }} />`}>
      <Simple />
    </ComponentPreview>
  );
}

export function DropdownKebabMenu() {
  return (
    <ComponentPreview minHeight="220px" code={`const rowActions = (title) => [
  { group: 'Manage', options: [{ label: 'Rename', icon: <Pen />, onClick }, …] },
  { group: 'Move', options: [{ label: 'Delete', icon: <Trash2 />, theme: 'red', onClick }] },
]

<Dropdown align="end" options={rowActions(title)} trigger={<Button variant="ghost" icon={<MoreHorizontal />} label="Row actions" />} />`}>
      <KebabMenu />
    </ComponentPreview>
  );
}
