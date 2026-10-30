'use client';

import { ComponentPreview } from '../playground';
import { Assignees, Example, LinkPreview } from './stories';

export function HoverCardExample() {
  return (
    <ComponentPreview code={`<HoverCard trigger={<a href="#">@jane</a>}>
  <div className="flex w-64 gap-3 p-3">...</div>
</HoverCard>`}>
      <Example />
    </ComponentPreview>
  );
}

export function HoverCardLinkPreview() {
  return (
    <ComponentPreview code={`<HoverCard side="top" arrow trigger={<a href="#">release checklist</a>}>
  ...
</HoverCard>`}>
      <LinkPreview />
    </ComponentPreview>
  );
}

export function HoverCardAssignees() {
  return (
    <ComponentPreview code={`<HoverCard hoverDelay={100} leaveDelay={100} trigger={<button><Avatar /></button>}>
  ...
</HoverCard>`}>
      <Assignees />
    </ComponentPreview>
  );
}
