import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';
import './popoverPanel.css';

// Ported from frappe-ui's shared/popover/PopoverPanel.vue.
const shellClass =
  'overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 will-change-[opacity]';

export function PopoverPanel({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div data-slot="content-body" data-panel data-motion="instant" className={cn(shellClass, className)}>
      {children}
    </div>
  );
}
