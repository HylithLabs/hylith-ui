'use client';

// Password example stories, ported from frappe-ui's Password/stories/*.vue.
import { useState } from 'react';
import { Lock } from 'lucide-react';
import { Button } from '@/components/Button';
import { Password } from '@/components/Password';
import { TextInput } from '@/components/TextInput';

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <form className="flex w-full max-w-xs flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
      <TextInput
        value={email}
        onValueChange={setEmail}
        type="email"
        label="Email"
        placeholder="jane@example.com"
        autoComplete="email"
      />
      <Password value={password} onValueChange={setPassword} label="Password" autoComplete="current-password" prefix={<Lock className="size-4 text-ink-gray-5" aria-hidden />} />
      <Button variant="solid" type="submit">
        Sign in
      </Button>
    </form>
  );
}

export function NewPassword() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function validate() {
    setError(password.length < 8 ? 'Use at least 8 characters.' : '');
  }

  return (
    <Password
      value={password}
      onValueChange={setPassword}
      label="New password"
      description="At least 8 characters."
      autoComplete="new-password"
      required
      error={error}
      className="w-full max-w-xs"
      onBlur={validate}
    />
  );
}
