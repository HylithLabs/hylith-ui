'use client';

// Divider example stories, ported from frappe-ui's Divider/stories/*.vue.
// OlderComments uses a simple initials circle in place of the Avatar component
// (not yet ported).
import { useState } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/Button';
import { Divider } from '@/components/Divider';

export function Toolbar() {
  return (
    <div className="flex items-center gap-1 rounded-5 border border-outline-gray-2 bg-surface-base p-1">
      <Button variant="ghost" icon={<Bold />} label="Bold" />
      <Button variant="ghost" icon={<Italic />} label="Italic" />
      <Button variant="ghost" icon={<Underline />} label="Underline" />
      <Divider orientation="vertical" flexItem className="mx-1" />
      <Button variant="ghost" icon={<List />} label="Bullet list" />
      <Button variant="ghost" icon={<ListOrdered />} label="Numbered list" />
      <Divider orientation="vertical" flexItem className="mx-1" />
      <Button variant="ghost" icon={<LinkIcon />} label="Link" />
      <Button variant="ghost" icon={<ImageIcon />} label="Image" />
    </div>
  );
}

type Comment = { name: string; text: string; time: string };
const older: Comment[] = [
  { name: 'Priya Shah', text: 'Can we move the launch to Thursday?', time: '3 days ago' },
  { name: 'Tom Baker', text: 'Thursday works for the design team.', time: '2 days ago' },
];
const recent: Comment[] = [{ name: 'Jane Cooper', text: 'Release notes are ready for review.', time: '1 hour ago' }];

export function OlderComments() {
  const [showOlder, setShowOlder] = useState(false);
  const list = showOlder ? [...older, ...recent] : recent;
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {!showOlder && <Divider action={{ label: `Show ${older.length} older comments`, onClick: () => setShowOlder(true) }} />}
      {list.map((c) => (
        <div key={c.text} className="flex gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-gray-3 text-xs-medium text-ink-gray-7">
            {c.name.split(' ').map((w) => w[0]).join('')}
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-base-medium text-ink-gray-8">{c.name}</span>
              <span className="text-sm text-ink-gray-5">{c.time}</span>
            </div>
            <p className="mt-1 text-p-base text-ink-gray-7">{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
