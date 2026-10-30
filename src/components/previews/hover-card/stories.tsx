'use client';

import { Avatar } from '@/components/Avatar';
import { HoverCard } from '@/components/HoverCard';

const people = [
  { name: 'Jane Cooper', email: 'jane@example.com', role: 'Designer' },
  { name: 'Wade Warren', email: 'wade@example.com', role: 'Engineer' },
  { name: 'Esther Howard', email: 'esther@example.com', role: 'Product manager' },
];

export function Example() {
  return (
    <HoverCard
      trigger={
        <a href="#" className="text-ink-gray-9 underline underline-offset-2">
          @jane
        </a>
      }
    >
      <div className="flex w-64 gap-3 p-3">
        <Avatar label="Jane Doe" image="https://i.pravatar.cc/80?u=jane@example.com" size="2xl" />
        <div>
          <p className="text-p-base font-medium text-ink-gray-9">Jane Doe</p>
          <p className="mt-1 text-p-sm text-ink-gray-6">Product designer on the Mobile team.</p>
        </div>
      </div>
    </HoverCard>
  );
}

export function LinkPreview() {
  return (
    <p className="max-w-sm text-p-base text-ink-gray-8">
      Before you start, read the{' '}
      <HoverCard
        side="top"
        arrow
        trigger={
          <a href="#" className="text-ink-blue-link underline underline-offset-2" onClick={(event) => event.preventDefault()}>
            release checklist
          </a>
        }
      >
        <div className="w-72 p-3">
          <p className="text-sm text-ink-gray-5">wiki.example.com</p>
          <p className="mt-1 text-base-medium text-ink-gray-8">Release checklist</p>
          <p className="mt-1 text-p-sm text-ink-gray-6">
            The steps to follow before every release: tests, changelog, version bump and the announcement.
          </p>
        </div>
      </HoverCard>{' '}
      and assign yourself a step.
    </p>
  );
}

export function Assignees() {
  return (
    <div className="flex items-center gap-1">
      {people.map((person) => (
        <HoverCard
          key={person.email}
          hoverDelay={100}
          leaveDelay={100}
          trigger={
            <button type="button" className="rounded-full" aria-label={person.name}>
              <Avatar label={person.name} image={`https://i.pravatar.cc/80?u=${person.email}`} size="md" />
            </button>
          }
        >
          <div className="flex w-60 items-center gap-3 p-3">
            <Avatar label={person.name} image={`https://i.pravatar.cc/80?u=${person.email}`} size="xl" />
            <div className="min-w-0">
              <p className="text-base-medium text-ink-gray-8">{person.name}</p>
              <p className="mt-1 text-sm text-ink-gray-5">{person.role}</p>
              <p className="mt-1 truncate text-sm text-ink-gray-5">{person.email}</p>
            </div>
          </div>
        </HoverCard>
      ))}
    </div>
  );
}
