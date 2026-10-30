'use client';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { Fragment, useContext } from 'react';
import { TooltipBubble } from './TooltipBubble';
import { HasTooltipProvider } from './TooltipProvider';
import type { TooltipProps } from './types';

export function Tooltip({
  text = '',
  content,
  side = 'top',
  offset = 4,
  hoverDelay = 500,
  bare = false,
  disabled = false,
  children,
}: TooltipProps) {
  // When already inside a <TooltipProvider> (a button group), reuse that shared
  // context so the group's skip-delay spans this tooltip too, instead of
  // mounting a private provider that would isolate it.
  const hasParentProvider = useContext(HasTooltipProvider);

  if (disabled) return <>{children}</>;

  const Provider = hasParentProvider ? Fragment : TooltipPrimitive.Provider;
  const providerProps = hasParentProvider ? {} : { delayDuration: hoverDelay };

  return (
    <Provider {...providerProps}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild data-slot="trigger">
          {children}
        </TooltipPrimitive.Trigger>
        {(text || content) && (
          <TooltipBubble side={side} offset={offset} text={text} content={content} bare={bare} />
        )}
      </TooltipPrimitive.Root>
    </Provider>
  );
}
