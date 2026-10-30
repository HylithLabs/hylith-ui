'use client';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { createContext, type ReactNode } from 'react';

// True when a TooltipProvider is mounted above. `<Tooltip>` reads it and skips
// mounting its own provider, so the group's skip-delay spans the whole group.
export const HasTooltipProvider = createContext(false);

/**
 * Groups multiple `<Tooltip>`s (and tooltip-bearing `<Button>`s) under a single
 * tooltip context. Once any tooltip in the group has opened, moving the pointer
 * to another trigger within `skipDelay` opens its tooltip instantly — no hover
 * delay between neighbouring buttons.
 */
export function TooltipProvider({
  hoverDelay = 500,
  skipDelay = 300,
  disableHoverableContent = false,
  children,
}: {
  /** Delay in ms before the first tooltip in the group opens. */
  hoverDelay?: number;
  /** Window in ms during which moving to another trigger opens with no delay. */
  skipDelay?: number;
  /** When true, hovering the tooltip body closes it as the pointer leaves the trigger. */
  disableHoverableContent?: boolean;
  children: ReactNode;
}) {
  return (
    <HasTooltipProvider.Provider value={true}>
      <TooltipPrimitive.Provider
        delayDuration={hoverDelay}
        skipDelayDuration={skipDelay}
        disableHoverableContent={disableHoverableContent}
      >
        {children}
      </TooltipPrimitive.Provider>
    </HasTooltipProvider.Provider>
  );
}
