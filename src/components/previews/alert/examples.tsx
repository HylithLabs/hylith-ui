'use client';

import { ComponentPreview } from '../playground';
import { DismissibleRows, ThemedRows, Banners, ImportProgress } from './stories';

export function AlertDismissibleRows() {
  return (
    <ComponentPreview code={`<Alert title="Contacts added successfully" icon={false} dismissible onDismiss={remove} />`}>
      <DismissibleRows />
    </ComponentPreview>
  );
}

export function AlertThemedRows() {
  return (
    <ComponentPreview code={`<Alert title="SLA timer has started" theme="blue"
  primaryAction={{ label: 'View SLA', onClick: openSla }} />`}>
      <ThemedRows />
    </ComponentPreview>
  );
}

export function AlertBanners() {
  return (
    <ComponentPreview minHeight="240px" code={`<Alert
  title="SLA due soon for #58281"
  description="The SLA for #58281 will breach in 1 hour"
  theme="amber"
  primaryAction={{ label: 'Respond now', onClick: respond }}
  secondaryAction={{ label: 'Dismiss', onClick: ({ dismiss }) => dismiss() }}
  onDismiss={hide}
/>`}>
      <Banners />
    </ComponentPreview>
  );
}

export function AlertImportProgress() {
  return (
    <ComponentPreview code={`<Alert
  title="Contact import is in progress"
  theme="blue"
  prefix={<Spinner size="md" className="text-ink-blue-5" />}
  descriptionContent={<>Importing <b>contacts.csv</b> …</>}
  primaryAction={{ label: 'View progress', onClick: view }}
  secondaryAction={{ label: 'Dismiss', onClick: ({ dismiss }) => dismiss() }}
/>`}>
      <ImportProgress />
    </ComponentPreview>
  );
}
