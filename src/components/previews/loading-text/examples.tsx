'use client';

import { ComponentPreview } from '../playground';
import { ActivityFeed, Autosave } from './stories';

export function LoadingTextActivityFeed() {
  return (
    <ComponentPreview code={`<LoadingText text="Loading activity..." />`}>
      <ActivityFeed />
    </ComponentPreview>
  );
}

export function LoadingTextAutosave() {
  return (
    <ComponentPreview code={`{saving ? <LoadingText text="Saving..." /> : <span>All changes saved</span>}`}>
      <Autosave />
    </ComponentPreview>
  );
}
