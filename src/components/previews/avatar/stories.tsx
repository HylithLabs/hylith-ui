'use client';

// Avatar example stories, ported from frappe-ui's Avatar/stories/*.vue.
import { Plus, Check } from 'lucide-react';
import { Avatar } from '@/components/Avatar';
import type { AvatarTheme } from '@/components/Avatar/types';

const avatarFor = (seed: string) => `https://i.pravatar.cc/80?u=${seed}`;

export function CommentThread() {
  const comments = [
    { author: 'Jane Cooper', image: avatarFor('jane@example.com'), time: '2h', text: 'Pushed the new pricing table. Can someone check the mobile layout?' },
    { author: 'Sara Khan', image: '', theme: 'violet' as AvatarTheme, time: '1h', text: 'Looks good on my phone. The last column wraps a little early.' },
    { author: 'Rahul Mehta', image: avatarFor('rahul@example.com'), time: '12m', text: 'Fixed the wrap. Merging after lunch.' },
  ];
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {comments.map((c) => (
        <div key={c.author} className="flex gap-2.5">
          <Avatar image={c.image || undefined} label={c.author} theme={c.theme} size="lg" />
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-medium text-ink-gray-9">{c.author}</span>
              <span className="text-sm text-ink-gray-5">{c.time}</span>
            </div>
            <p className="text-p-base text-ink-gray-7">{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Presence() {
  const dot: Record<string, string> = { online: 'bg-surface-green-5', away: 'bg-surface-amber-5', offline: 'bg-surface-gray-4' };
  const members = [
    { name: 'Jane Cooper', status: 'online', image: avatarFor('jane@example.com') },
    { name: 'Rahul Mehta', status: 'away', image: avatarFor('rahul@example.com') },
    { name: 'Sara Khan', status: 'offline', image: '' },
  ];
  return (
    <div className="flex w-60 flex-col gap-1">
      {members.map((m) => (
        <div key={m.name} className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-surface-gray-2">
          <Avatar image={m.image || undefined} label={m.name} size="lg" indicator={<span className={`block size-full rounded-full ${dot[m.status]}`} />} />
          <span className="flex-1 text-base text-ink-gray-8">{m.name}</span>
          <span className="text-sm capitalize text-ink-gray-5">{m.status}</span>
        </div>
      ))}
    </div>
  );
}

export function Workspaces() {
  const workspaces: { name: string; members: number; theme: AvatarTheme }[] = [
    { name: 'Acme Design', members: 12, theme: 'blue' },
    { name: 'Growth', members: 5, theme: 'green' },
    { name: 'Support', members: 8, theme: 'amber' },
  ];
  return (
    <div className="flex w-60 flex-col gap-1 rounded-lg bg-surface-elevation-2 p-1.5 shadow-xl ring-1 ring-black/5">
      {workspaces.map((w, i) => (
        <button key={w.name} type="button" className="flex items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-surface-gray-2">
          <Avatar label={w.name} theme={w.theme} shape="square" size="xl" />
          <span className="flex flex-1 flex-col">
            <span className="text-base font-medium text-ink-gray-8">{w.name}</span>
            <span className="text-sm text-ink-gray-5">{w.members} members</span>
          </span>
          {i === 0 && <Check className="size-4 text-ink-gray-7" aria-hidden="true" />}
        </button>
      ))}
      <div className="my-1 border-t border-outline-gray-1" />
      <button type="button" className="flex items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-surface-gray-2">
        <Avatar shape="square" size="xl">
          <Plus className="size-full" aria-hidden="true" />
        </Avatar>
        <span className="text-base text-ink-gray-8">New workspace</span>
      </button>
    </div>
  );
}
