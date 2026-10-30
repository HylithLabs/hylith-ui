'use client';

import { ComponentPreview } from '../playground';
import { ServerError, SeveralMessages } from './stories';

export function ErrorMessageServerError() {
  return (
    <ComponentPreview
      code={`<ErrorMessage message={error} />
<Button variant="solid" onClick={save}>Save contact</Button>`}
    >
      <ServerError />
    </ComponentPreview>
  );
}

export function ErrorMessageSeveralMessages() {
  return (
    <ComponentPreview
      code={`const errors = []
if (!email) errors.push('Email is required.')
if (password.length < 8) errors.push('Password must be at least 8 characters.')

<ErrorMessage message={errors} />`}
    >
      <SeveralMessages />
    </ComponentPreview>
  );
}
