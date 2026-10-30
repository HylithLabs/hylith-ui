'use client';

import { useEffect, useState, type ReactNode } from 'react';
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu';
import { MenuItems, menuContent } from '../Menu/MenuItems';
import type { MenuOptions } from '../Menu/menu';

export interface ContextMenuProps {
  options: MenuOptions;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode | ((slot: { open: boolean; setOpen: (open: boolean) => void; close: () => void }) => ReactNode);
}

export function ContextMenu({ options, open, onOpenChange, children }: ContextMenuProps) {
  const [inner, setInner] = useState(false);
  const isOpen = open ?? inner;

  function setOpen(next: boolean) {
    setInner(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (!isOpen) return;
    function block(event: Event) {
      const target = event.target as Node | null;
      if (target && (target as HTMLElement).closest?.('[role="menu"]')) return;
      event.preventDefault();
    }
    window.addEventListener('wheel', block, { capture: true, passive: false });
    window.addEventListener('touchmove', block, { capture: true, passive: false });
    return () => {
      window.removeEventListener('wheel', block, { capture: true });
      window.removeEventListener('touchmove', block, { capture: true });
    };
  }, [isOpen]);

  const slot = { open: isOpen, setOpen, close: () => setOpen(false) };

  return (
    <ContextMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <ContextMenuPrimitive.Trigger asChild>
        <div>{typeof children === 'function' ? children(slot) : children}</div>
      </ContextMenuPrimitive.Trigger>
      <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Content className={menuContent}>
          <MenuItems options={options} kind="context" />
        </ContextMenuPrimitive.Content>
      </ContextMenuPrimitive.Portal>
    </ContextMenuPrimitive.Root>
  );
}
