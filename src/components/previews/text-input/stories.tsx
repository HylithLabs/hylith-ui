'use client';

// TextInput example stories, ported from frappe-ui's TextInput/stories/*.vue.
// #prefix/#suffix slots -> prefix/suffix props. The #label slot (Slots.vue) is
// not ported, so a Types showcase stands in its place.
import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { TextInput } from '@/components/TextInput';

export function Search() {
  const [query, setQuery] = useState('');
  return (
    <TextInput
      type="search"
      placeholder="Search tasks"
      aria-label="Search tasks"
      className="w-full max-w-xs"
      value={query}
      onValueChange={setQuery}
      prefix={<SearchIcon className="size-4 text-ink-gray-5" aria-hidden="true" />}
    />
  );
}

export function Price() {
  const [price, setPrice] = useState('49');
  const n = price === '' ? '' : Number(price);
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <TextInput
        type="number"
        label="Monthly price"
        placeholder="0"
        value={price}
        onValueChange={setPrice}
        suffix={<span className="text-sm text-ink-gray-5">USD</span>}
      />
      <p className="text-p-sm text-ink-gray-5">
        Yearly: {n === '' ? '—' : `${n * 12} USD`}
      </p>
    </div>
  );
}

export function EmailField() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const validate = () => {
    if (!email) setError('Enter your work email.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setError('This does not look like an email address.');
    else setError('');
  };
  return (
    <TextInput
      type="email"
      label="Work email"
      description="We send a confirmation link to this address."
      placeholder="jane@example.com"
      name="email"
      required
      error={error}
      className="w-full max-w-xs"
      value={email}
      onValueChange={setEmail}
      onBlur={validate}
    />
  );
}

export function Types() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TextInput type="text" placeholder="text" />
      <TextInput type="number" placeholder="number" />
      <TextInput type="email" placeholder="email" />
      <TextInput type="date" placeholder="date" />
      <TextInput type="search" placeholder="search" />
      <TextInput type="tel" placeholder="tel" />
      <TextInput type="time" placeholder="time" />
      <TextInput type="url" placeholder="url" />
    </div>
  );
}
