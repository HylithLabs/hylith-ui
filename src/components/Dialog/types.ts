import type { ReactNode } from 'react';
import type { ButtonProps } from '../Button/types';
import type { IconSource } from '../Icon';

export type DialogSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl';
export type DialogTheme = 'amber' | 'blue' | 'red' | 'green';
export type DialogPosition = 'center' | 'top';

export type DialogActionContext = { close: () => void };

export type DialogAction = Omit<ButtonProps, 'onClick' | 'loading'> & {
  label?: string;
  disabled?: boolean;
  onClick?: (ctx: DialogActionContext) => void | Promise<void>;
};

export type DialogReactiveAction = DialogAction & { loading: boolean };

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Also called when the dialog closes. */
  onClose?: () => void;
  title?: string;
  message?: string;
  icon?: IconSource;
  theme?: DialogTheme;
  size?: DialogSize;
  position?: DialogPosition;
  paddingTop?: string | number;
  actions?: DialogAction[];
  dismissible?: boolean;
  showCloseButton?: boolean;
  bare?: boolean;
  children?: ReactNode | ((props: { close: () => void }) => ReactNode);
  titleContent?: ReactNode | ((props: { close: () => void }) => ReactNode);
  actionsContent?: ReactNode | ((props: { close: () => void; actions: DialogReactiveAction[] }) => ReactNode);
}
