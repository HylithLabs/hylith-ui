'use client';

// ErrorMessage example stories, ported from frappe-ui's ErrorMessage/stories/*.vue.
import { useState } from 'react';
import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { TextInput } from '@/components/TextInput';

export function ServerError() {
  const [error, setError] = useState<Error | null>(null);

  function save() {
    setError(
      Object.assign(new Error('Validation failed'), {
        messages: [
          'Email <b>jane@example.com</b> is already in use.',
          'Phone number must include a country code.',
        ],
      }),
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ErrorMessage message={error ?? undefined} />
      <div className="flex gap-2">
        <Button variant="solid" onClick={save}>
          Save contact
        </Button>
        {error && (
          <Button onClick={() => setError(null)}>Dismiss</Button>
        )}
      </div>
    </div>
  );
}

export function SeveralMessages() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const errors: string[] = [];
  if (submitted) {
    if (!email) errors.push('Email is required.');
    if (password.length < 8) errors.push('Password must be at least 8 characters.');
  }

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <TextInput value={email} onValueChange={setEmail} type="email" placeholder="Email" aria-label="Email" />
      <TextInput
        value={password}
        onValueChange={setPassword}
        type="password"
        placeholder="Password"
        aria-label="Password"
      />
      <ErrorMessage message={errors} />
      <Button variant="solid" type="submit">
        Create account
      </Button>
    </form>
  );
}
