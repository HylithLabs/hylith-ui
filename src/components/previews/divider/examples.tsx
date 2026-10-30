'use client';

import { ComponentPreview } from '../playground';
import { Toolbar, OlderComments } from './stories';

export function DividerToolbar() {
  return (
    <ComponentPreview code={`<Button variant="ghost" icon={<Bold />} label="Bold" />
<Button variant="ghost" icon={<Italic />} label="Italic" />
<Divider orientation="vertical" flexItem className="mx-1" />
<Button variant="ghost" icon={<List />} label="Bullet list" />`}>
      <Toolbar />
    </ComponentPreview>
  );
}

export function DividerOlderComments() {
  return (
    <ComponentPreview code={`<Divider action={{ label: 'Show 2 older comments', onClick: showOlder }} />`}>
      <OlderComments />
    </ComponentPreview>
  );
}
