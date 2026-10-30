'use client';

import { ComponentPreview } from '../playground';
import { ComponentIcon, Lucide, Spaces } from './stories';

export function IconLucide() {
  return (
    <ComponentPreview code={`<Icon icon="lucide-plus" className="size-5" />
<Icon icon="🎉" className="text-xl" />`}>
      <Lucide />
    </ComponentPreview>
  );
}

export function IconSpaces() {
  return (
    <ComponentPreview code={`<Icon icon={space.icon} className="size-4 text-ink-gray-6" />`}>
      <Spaces />
    </ComponentPreview>
  );
}

export function IconComponentIcon() {
  return (
    <ComponentPreview code={`<Icon icon={CustomIcon} className="size-5 text-ink-gray-8" />`}>
      <ComponentIcon />
    </ComponentPreview>
  );
}
