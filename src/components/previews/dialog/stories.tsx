'use client';

import { useState } from 'react';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { PlaygroundFrame, type Knob } from '../playground';
import { PropsTable, type PropRow } from '../props-table';

const knobs: Knob[] = [
  { name: 'title', type: 'text', default: 'Delete project' },
  { name: 'message', type: 'text', default: 'This will permanently remove the project. This action cannot be undone.' },
  { name: 'size', type: 'tabs', default: 'lg', options: ['sm', 'md', 'lg', 'xl', '2xl'].map((value) => ({ label: value, value })) },
  { name: 'position', type: 'tabs', default: 'center', options: ['center', 'top'].map((value) => ({ label: value, value })) },
];

export function DialogPlayground() {
  const [open, setOpen] = useState(false);
  return (
    <PlaygroundFrame
      knobs={knobs}
      previewMinHeight="120px"
      code={() => '<Dialog title="Delete project" />'}
      preview={(values) => (
        <>
          <Button label="Open dialog" theme="red" onClick={() => setOpen(true)} />
          <Dialog
            open={open}
            onOpenChange={setOpen}
            title={String(values.title)}
            message={String(values.message)}
            size={values.size as 'lg'}
            position={values.position as 'center'}
            icon="lucide-trash-2"
            theme="red"
            actions={[
              { label: 'Cancel', variant: 'subtle', onClick: ({ close }) => close() },
              { label: 'Delete', theme: 'red', onClick: ({ close }) => close() },
            ]}
          />
        </>
      )}
    />
  );
}

export function DialogShare() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label="Share" onClick={() => setOpen(true)} />
      <Dialog open={open} onOpenChange={setOpen} title="Share project" size="md">
        <p className="text-p-base text-ink-gray-7">Invite teammates by email. Date, time, and multiselect fields live in FormControl once those pickers exist.</p>
      </Dialog>
    </>
  );
}

const props: PropRow[] = [
  { name: 'open', type: 'boolean', description: 'Controlled open state.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when open changes.' },
  { name: 'title', type: 'string', description: 'Heading in the chrome header.' },
  { name: 'message', type: 'string', description: 'Body copy when children are empty.' },
  { name: 'icon', type: 'IconSource', description: 'Leading icon in a themed badge.' },
  { name: 'theme', type: "'amber' | 'blue' | 'red' | 'green'", description: 'Icon badge color.' },
  { name: 'size', type: 'DialogSize', default: 'lg', description: 'Max width of the panel.' },
  { name: 'position', type: "'center' | 'top'", default: 'center', description: 'Vertical placement. top uses 20vh padding.' },
  { name: 'actions', type: 'DialogAction[]', description: 'Footer buttons. An action without onClick closes the dialog.' },
  { name: 'dismissible', type: 'boolean', default: 'true', description: 'Allows Escape and outside click to close.' },
  { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Shows the ghost Close button.' },
  { name: 'bare', type: 'boolean', default: 'false', description: 'Drops header, message, and actions chrome.' },
];

export function DialogApiReference() {
  return <PropsTable data={props} />;
}
