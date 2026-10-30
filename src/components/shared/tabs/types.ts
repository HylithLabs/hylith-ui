import type { ReactNode } from 'react';

export type TabValue = string | number;
export type TabsVariant = 'underline' | 'subtle' | 'ghost' | 'browser-tab';
export type TabsSize = 'sm' | 'md';
export type TabsEdge = 'start' | 'end';

export type BrowserTabBase = 'none' | 'default' | 'start' | 'end';
export type PillOrientation = 'horizontal' | 'vertical';

export interface PillProps {
  /** Text shown inside the pill. */
  label?: string | number;
  /** Visual variant, shared with TabList / TabButtons. */
  variant?: TabsVariant;
  /** Size of the pill. */
  size?: TabsSize;
  /** Active/selected state. */
  active?: boolean;
  /** Icon-only content; any `label` becomes sr-only. */
  icon?: ReactNode;
  /** Leading accent icon, rendered next to a visible label. */
  iconLeft?: ReactNode;
  /** Browser-tab attached-edge shape. */
  browserTabBase?: BrowserTabBase;
  /** Axis of the surrounding track. */
  orientation?: PillOrientation;
  /** Extra content before the label. */
  prefix?: ReactNode;
  /** Extra content after the label. */
  suffix?: ReactNode;
  children?: ReactNode;
  className?: string;
}
