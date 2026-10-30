'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from 'react';
import * as HoverCardPrimitive from '@radix-ui/react-hover-card';
import { PopoverPanel } from '@/components/shared/PopoverPanel';
import type { HoverCardHandle, HoverCardProps, HoverCardSlotProps } from './types';

// Ported from frappe-ui's HoverCard.vue.
// reka HoverCard* -> @radix-ui/react-hover-card.
export const HoverCard = forwardRef<HoverCardHandle, HoverCardProps>(function HoverCard(
  {
    trigger,
    children,
    side = 'bottom',
    align = 'start',
    offset = 4,
    portalTo,
    collisionPadding = 10,
    hoverDelay = 300,
    leaveDelay = 300,
    arrow = false,
    open,
    defaultOpen = false,
    onOpenChange,
  },
  ref,
) {
  const [inner, setInner] = useState(defaultOpen);
  const current = open ?? inner;
  const triggerRef = useRef<HTMLElement>(null);
  const [container, setContainer] = useState<HTMLElement | undefined>(undefined);

  function setOpen(value: boolean) {
    setInner(value);
    onOpenChange?.(value);
  }

  function close() {
    setOpen(false);
  }

  const slot: HoverCardSlotProps = { open: current, setOpen, close };

  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close,
  }));

  useEffect(() => {
    if (!portalTo) {
      setContainer(undefined);
      return;
    }
    if (typeof portalTo !== 'string') {
      setContainer(portalTo);
      return;
    }
    setContainer(document.querySelector(portalTo) ?? undefined);
  }, [portalTo]);

  const triggerNode = typeof trigger === 'function' ? trigger(slot) : trigger;
  const content: ReactNode = typeof children === 'function' ? children(slot) : children;

  return (
    <HoverCardPrimitive.Root open={current} onOpenChange={setOpen} openDelay={hoverDelay} closeDelay={leaveDelay}>
      <HoverCardPrimitive.Trigger asChild data-slot="trigger" ref={triggerRef as never}>
        {triggerNode}
      </HoverCardPrimitive.Trigger>
      <HoverCardPrimitive.Portal container={container}>
        <HoverCardPrimitive.Content
          data-slot="content"
          className="z-[100]"
          side={side}
          align={align}
          sideOffset={offset}
          collisionPadding={collisionPadding}
          onPointerDownOutside={(event) => {
            const target = event.target;
            if (target instanceof Node && triggerRef.current?.contains(target)) event.preventDefault();
          }}
        >
          <PopoverPanel>{content}</PopoverPanel>
          {arrow && <HoverCardPrimitive.Arrow data-slot="arrow" className="fill-surface-elevation-2" />}
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Portal>
    </HoverCardPrimitive.Root>
  );
});
