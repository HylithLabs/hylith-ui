'use client';

// Alert example stories, ported from frappe-ui's Alert/stories/*.vue.
import { useState } from 'react';
import { Alert } from '@/components/Alert';
import { Spinner } from '@/components/Spinner';

export function DismissibleRows() {
  const [messages, setMessages] = useState([
    { id: 1, title: 'Contacts added successfully' },
    { id: 2, title: 'Deal moved to Negotiation' },
  ]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {messages.map((m) => (
        <Alert key={m.id} title={m.title} icon={false} dismissible onDismiss={() => setMessages((arr) => arr.filter((x) => x.id !== m.id))} />
      ))}
      {messages.length === 0 && (
        <button className="self-start text-sm text-ink-gray-5 underline" onClick={() => setMessages([{ id: 1, title: 'Contacts added successfully' }, { id: 2, title: 'Deal moved to Negotiation' }])}>
          Bring the messages back
        </button>
      )}
    </div>
  );
}

export function ThemedRows() {
  const [status, setStatus] = useState('');
  const open = (t: string) => () => setStatus(`${t} opened`);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Alert title="SLA timer has started" theme="blue" primaryAction={{ label: 'View SLA', onClick: open('SLA details') }} />
      <Alert title="Failed to create lead" theme="red" primaryAction={{ label: 'Try again', onClick: open('Lead form') }} />
      <Alert title="Meeting scheduled" theme="green" primaryAction={{ label: 'Open calendar', onClick: open('Calendar') }} />
      <Alert title="Storage is almost full" theme="amber" primaryAction={{ label: 'Manage', onClick: open('Storage settings') }} />
      {status && <p className="text-sm text-ink-gray-5">{status}</p>}
    </div>
  );
}

export function Banners() {
  const [shown, setShown] = useState({ sla: true, sync: true, dup: true });
  const [status, setStatus] = useState('');
  const anyHidden = !shown.sla || !shown.sync || !shown.dup;
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {shown.sla && (
        <Alert title="SLA due soon for #58281" description="The SLA for #58281 will breach in 1 hour" theme="amber"
          primaryAction={{ label: 'Respond now', onClick: () => setStatus('Ticket #58281 opened') }}
          secondaryAction={{ label: 'Dismiss', onClick: ({ dismiss }) => dismiss() }}
          onDismiss={() => setShown((s) => ({ ...s, sla: false }))} />
      )}
      {shown.sync && (
        <Alert title="Sync completed with issues" description="96 of 100 contacts were synced." theme="amber"
          primaryAction={{ label: 'Review', onClick: () => setStatus('Sync report opened') }}
          secondaryAction={{ label: 'Dismiss', onClick: ({ dismiss }) => dismiss() }}
          onDismiss={() => setShown((s) => ({ ...s, sync: false }))} />
      )}
      {shown.dup && (
        <Alert title="Duplicate lead detected" description="A similar lead already exists." theme="amber"
          primaryAction={{ label: 'Review duplicate', onClick: () => setStatus('Duplicate lead opened') }}
          secondaryAction={{ label: 'Continue anyway', onClick: ({ dismiss }) => { setStatus('Lead created'); dismiss(); } }}
          onDismiss={() => setShown((s) => ({ ...s, dup: false }))} />
      )}
      {status && <p className="text-sm text-ink-gray-5">{status}</p>}
      {anyHidden && (
        <button className="self-start text-sm text-ink-gray-5 underline" onClick={() => { setShown({ sla: true, sync: true, dup: true }); setStatus(''); }}>
          Bring the banners back
        </button>
      )}
    </div>
  );
}

export function ImportProgress() {
  const [shown, setShown] = useState(true);
  const [status, setStatus] = useState('');
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {shown ? (
        <Alert
          title="Contact import is in progress"
          theme="blue"
          prefix={<Spinner size="md" className="text-ink-blue-5" />}
          descriptionContent={<>Importing <span className="font-medium text-ink-gray-7">contacts.csv</span> — large imports may take a few minutes.</>}
          primaryAction={{ label: 'View progress', onClick: () => setStatus('Import log opened') }}
          secondaryAction={{ label: 'Dismiss', onClick: ({ dismiss }) => dismiss() }}
          onDismiss={() => setShown(false)}
        />
      ) : (
        <button className="self-start text-sm text-ink-gray-5 underline" onClick={() => setShown(true)}>Bring the banner back</button>
      )}
      {status && <p className="text-sm text-ink-gray-5">{status}</p>}
    </div>
  );
}
