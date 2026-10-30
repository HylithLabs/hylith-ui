'use client';

import * as PopoverPrimitive from '@radix-ui/react-popover';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

// Ported from frappe-ui's Popover.vue + shared/popover/PopoverPanel.vue.
// reka Popover* -> @radix-ui/react-popover. The elevated panel shell is shared
// with the selection family.

const shellClass =
  'overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 will-change-[opacity]';

export type PopoverSide = 'top' | 'right' | 'bottom' | 'left';
export type PopoverAlign = 'start' | 'center' | 'end';

export interface PopoverProps {
  /** Trigger element (rendered as-child). */
  trigger: ReactNode;
  /** Popover content. */
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: PopoverSide;
  align?: PopoverAlign;
  offset?: number;
  collisionPadding?: number;
  /** Closes on outside click / Escape. */
  dismissible?: boolean;
  /** Content min-width matches the trigger width. */
  matchTriggerWidth?: boolean;
  /** Render content without the panel shell. */
  bare?: boolean;
  /** Render an arrow pointing at the trigger. */
  arrow?: boolean;
  className?: string;
}

export function Popover({
  trigger,
  children,
  open,
  defaultOpen,
  onOpenChange,
  side = 'bottom',
  align = 'start',
  offset = 4,
  collisionPadding = 10,
  dismissible = true,
  matchTriggerWidth = false,
  bare = false,
  arrow = false,
  className,
}: PopoverProps) {
  return (
    <PopoverPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverPrimitive.Trigger asChild data-slot="trigger">
        {trigger}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="content"
          className="z-[100]"
          side={side}
          align={align}
          sideOffset={offset}
          collisionPadding={collisionPadding}
          style={matchTriggerWidth ? { minWidth: 'var(--radix-popover-trigger-width)' } : undefined}
          onInteractOutside={(e) => { if (!dismissible) e.preventDefault(); }}
          onEscapeKeyDown={(e) => { if (!dismissible) e.preventDefault(); }}
        >
          {bare ? children : <div data-slot="content-body" className={cn(shellClass, className)}>{children}</div>}
          {arrow && <PopoverPrimitive.Arrow data-slot="arrow" className="fill-surface-elevation-2" />}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
