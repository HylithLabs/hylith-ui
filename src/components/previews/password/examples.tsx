'use client';

import { ComponentPreview } from '../playground';
import { NewPassword, SignIn } from './stories';

export function PasswordSignIn() {
  return (
    <ComponentPreview
      code={`<Password
  value={password}
  onValueChange={setPassword}
  label="Password"
  autoComplete="current-password"
  prefix={<Lock className="size-4 text-ink-gray-5" />}
/>`}
    >
      <SignIn />
    </ComponentPreview>
  );
}

export function PasswordNewPassword() {
  return (
    <ComponentPreview
      code={`<Password
  label="New password"
  description="At least 8 characters."
  autoComplete="new-password"
  required
  error={error}
  onBlur={validate}
/>`}
    >
      <NewPassword />
    </ComponentPreview>
  );
}
