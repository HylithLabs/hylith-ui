import { cn } from '@/lib/cn';

// Ported from frappe-ui's Skeleton.vue. Takes no props of its own — set size and
// shape with classes, e.g. `className="h-5 w-48"` or `className="size-10 rounded-full"`.
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse bg-surface-gray-3', className)} aria-hidden="true" />;
}
