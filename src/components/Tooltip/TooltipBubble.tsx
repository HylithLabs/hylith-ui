'use client';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import type { ReactNode } from 'react';
import type { TooltipSide } from './types';

// Renders the styled tooltip popover (portal + content + arrow) so the bubble
// styling lives in exactly one place. Consumers supply the content via `text`
// or `content`, and drop the bubble shell with `bare`.
//
// Internal: not part of the public export surface. Style it from the outside
// through the `data-slot` hooks, not through class props.

export function TooltipBubble({
  side = 'top',
  offset = 4,
  text,
  content,
  bare = false,
}: {
  side?: TooltipSide;
  offset?: number;
  text?: string;
  content?: ReactNode;
  bare?: boolean;
}) {
  const body = content ?? text;
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content data-slot="content" side={side} sideOffset={offset} className="z-[100]">
        {bare ? (
          content
        ) : (
          <div
            data-slot="bubble"
            className="rounded-4 bg-surface-gray-10 px-2 py-1 text-xs text-ink-base shadow-xl"
          >
            {body}
          </div>
        )}
        <TooltipPrimitive.Arrow data-slot="arrow" className="fill-surface-gray-10" width={8} height={4} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
