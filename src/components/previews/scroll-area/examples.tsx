'use client';

import { ComponentPreview } from '../playground';
import { Default, WideTable } from './stories';

export function ScrollAreaDefault() {
  return (
    <ComponentPreview code={`<ScrollArea className="h-64 w-64 rounded-5 border bg-surface-base">
  ...
</ScrollArea>`}>
      <Default />
    </ComponentPreview>
  );
}

export function ScrollAreaWideTable() {
  return (
    <ComponentPreview code={`<ScrollArea orientation="both" className="h-72 w-full max-w-lg rounded-5 border">
  <table>...</table>
</ScrollArea>`}>
      <WideTable />
    </ComponentPreview>
  );
}
