'use client';

import { ComponentPreview } from '../playground';
import { CommentThread, Presence, Workspaces } from './stories';

export function AvatarCommentThread() {
  return (
    <ComponentPreview code={`<Avatar image={c.image} label={c.author} theme="violet" size="lg" />
{/* No image -> the theme-colored initial fallback shows. */}`}>
      <CommentThread />
    </ComponentPreview>
  );
}

export function AvatarPresence() {
  return (
    <ComponentPreview code={`<Avatar
  image={m.image}
  label={m.name}
  size="lg"
  indicator={<span className="block size-full rounded-full bg-surface-green-5" />}
/>`}>
      <Presence />
    </ComponentPreview>
  );
}

export function AvatarWorkspaces() {
  return (
    <ComponentPreview minHeight="240px" code={`<Avatar label={w.name} theme="blue" shape="square" size="xl" />
{/* children replace the initial, e.g. an icon */}
<Avatar shape="square" size="xl"><Plus className="size-full" /></Avatar>`}>
      <Workspaces />
    </ComponentPreview>
  );
}
