import type { ButtonProps } from '../Button/types';

/** A button on the divider line. Button props plus a label and click handler. */
export type DividerAction = Partial<ButtonProps> & {
  label: string;
  onClick?: (event: React.MouseEvent) => void;
};

export interface DividerProps {
  /** Which way the rule runs. */
  orientation?: 'horizontal' | 'vertical';
  /** Where the action sits along the rule. Ignored without an `action`. */
  align?: 'start' | 'center' | 'end';
  /** Stretches a vertical divider to its flex parent's cross-axis size. */
  flexItem?: boolean;
  /** Renders a button on the rule instead of a bare `<hr>`. */
  action?: DividerAction;
  className?: string;
}
