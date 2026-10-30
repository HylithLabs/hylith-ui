import type { ReactNode } from 'react';
import type { ButtonProps } from '../Button/types';

export type DropdownTheme = 'gray' | 'red';

/** A single action row. */
export interface DropdownItem {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  theme?: DropdownTheme;
  disabled?: boolean;
  /** Render only when this returns true. */
  condition?: () => boolean;
}

/** A labelled group of rows. */
export interface DropdownGroup {
  group: string;
  hideLabel?: boolean;
  options: DropdownItem[];
  key?: string | number;
}

export type DropdownOption = DropdownItem | DropdownGroup;

export type DropdownSide = 'top' | 'right' | 'bottom' | 'left';
export type DropdownAlign = 'start' | 'center' | 'end';

export interface DropdownProps {
  /** Button config for the default trigger. */
  button?: Partial<ButtonProps> & { label?: string };
  /** Custom trigger element (rendered as-child). Overrides `button`. */
  trigger?: ReactNode;
  /** Flat or grouped options. */
  options?: DropdownOption[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: DropdownSide;
  align?: DropdownAlign;
  offset?: number;
  /** Content width matches the trigger. */
  matchTriggerWidth?: boolean;
}
