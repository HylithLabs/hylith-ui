'use client';

// Skeleton examples, ported from frappe-ui's Skeleton/stories/*.vue.
import { ComponentPreview } from '../playground';
import { Skeleton } from '@/components/Skeleton';

function ListDemo() {
  return (
    <div className="w-64 space-y-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function CardDemo() {
  return (
    <div className="w-64 space-y-4">
      <Skeleton className="h-40 w-full rounded-6" />
      <Skeleton className="h-5 w-3/5" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </div>
  );
}

function TextDemo() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="h-5 w-72" />
      <Skeleton className="h-5 w-60" />
    </div>
  );
}

export function SkeletonList() {
  return (
    <ComponentPreview code={`<div className="flex items-center gap-3">
  <Skeleton className="size-10 rounded-full" />
  <div className="flex-1 space-y-2">
    <Skeleton className="h-4 w-40" />
    <Skeleton className="h-4 w-24" />
  </div>
</div>`}>
      <ListDemo />
    </ComponentPreview>
  );
}

export function SkeletonCard() {
  return (
    <ComponentPreview code={`<Skeleton className="h-40 w-full rounded-6" />
<Skeleton className="h-5 w-3/5" />
<Skeleton className="h-4 w-full" />
<Skeleton className="h-4 w-4/5" />`}>
      <CardDemo />
    </ComponentPreview>
  );
}

export function SkeletonText() {
  return (
    <ComponentPreview code={`<Skeleton className="h-5 w-48" />
<Skeleton className="h-5 w-72" />
<Skeleton className="h-5 w-60" />`}>
      <TextDemo />
    </ComponentPreview>
  );
}
