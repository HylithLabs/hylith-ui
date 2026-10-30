'use client';

import { ComponentPreview } from '../playground';
import { RealWorld, SlaPolicy } from './stories';

export function DurationRealWorld() {
  return (
    <ComponentPreview code={`<Duration value={draft} onValueChange={setDraft} label="Log time" placeholder="e.g. 45m" />`}>
      <RealWorld />
    </ComponentPreview>
  );
}

export function DurationSlaPolicy() {
  return (
    <ComponentPreview code={`<Duration value={firstResponse} onValueChange={setFirstResponse} format="long" className="w-44" />`}>
      <SlaPolicy />
    </ComponentPreview>
  );
}
