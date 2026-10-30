import type { ReactNode } from 'react';

export type HoverCardSide = 'top' | 'right' | 'bottom' | 'left';
export type HoverCardAlign = 'start' | 'center' | 'end';

export interface HoverCardSlotProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  close: () => void;
}

export interface HoverCardProps {
  /** Trigger. A function receives `{ open, setOpen, close }`. */
  trigger: ReactNode | ((slot: HoverCardSlotProps) => ReactNode);
  /** Card contents, inside the popover panel. A function receives the same slot props. */
  children?: ReactNode | ((slot: HoverCardSlotProps) => ReactNode);
  side?: HoverCardSide;
  align?: HoverCardAlign;
  offset?: number;
  /** CSS selector or element. Unset portals to `document.body`. */
  portalTo?: string | HTMLElement;
  collisionPadding?: number;
  /** Delay before the card opens. Default 300. */
  hoverDelay?: number;
  /** Delay before the card closes. Default 300. */
  leaveDelay?: number;
  arrow?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export interface HoverCardHandle {
  open: () => void;
  close: () => void;
}
