'use client';

import { Icon } from '@/components/Icon';

const spaces = [
  { name: 'Engineering', icon: 'lucide-code' },
  { name: 'Design', icon: '🎨' },
  { name: 'Marketing', icon: 'lucide-megaphone' },
  { name: 'Offsite 2026', icon: '🏝️' },
];

function CustomIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className ?? 'size-5'}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Lucide() {
  return (
    <div className="flex items-center gap-4 text-ink-gray-8">
      <Icon icon="lucide-plus" className="size-5" />
      <Icon icon="lucide-trash-2" className="size-5" />
      <Icon icon="lucide-check" className="size-5" />
      <Icon icon="🎉" className="text-xl" />
    </div>
  );
}

export function Spaces() {
  return (
    <div className="w-60 space-y-0.5">
      {spaces.map((space) => (
        <div key={space.name} className="flex h-7 items-center gap-2 rounded-4 px-2 text-base text-ink-gray-8 hover:bg-surface-gray-2">
          <Icon icon={space.icon} className="size-4 text-ink-gray-6" />
          {space.name}
        </div>
      ))}
    </div>
  );
}

export function ComponentIcon() {
  return <Icon icon={CustomIcon} className="size-5 text-ink-gray-8" />;
}
