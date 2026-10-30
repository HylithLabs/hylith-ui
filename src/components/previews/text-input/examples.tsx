'use client';

import { ComponentPreview } from '../playground';
import { Search, Price, EmailField, Types } from './stories';

export function TextInputSearch() {
  return (
    <ComponentPreview
      code={`<TextInput
  type="search"
  placeholder="Search tasks"
  aria-label="Search tasks"
  prefix={<Search className="size-4 text-ink-gray-5" />}
/>`}
    >
      <Search />
    </ComponentPreview>
  );
}

export function TextInputPrice() {
  return (
    <ComponentPreview
      code={`<TextInput
  type="number"
  label="Monthly price"
  value={price}
  onValueChange={setPrice}
  suffix={<span className="text-sm text-ink-gray-5">USD</span>}
/>`}
    >
      <Price />
    </ComponentPreview>
  );
}

export function TextInputEmailField() {
  return (
    <ComponentPreview
      code={`<TextInput
  type="email"
  label="Work email"
  description="We send a confirmation link to this address."
  required
  error={error}
  value={email}
  onValueChange={setEmail}
  onBlur={validate}
/>`}
    >
      <EmailField />
    </ComponentPreview>
  );
}

export function TextInputTypes() {
  return (
    <ComponentPreview
      minHeight="360px"
      code={`<TextInput type="text" placeholder="text" />
<TextInput type="number" placeholder="number" />
<TextInput type="email" placeholder="email" />
<TextInput type="date" placeholder="date" />
{/* search, tel, time, url … */}`}
    >
      <Types />
    </ComponentPreview>
  );
}
