import type { ReactNode } from 'react';
import type { ButtonProps } from '../Button/types';

export type StatusTheme = 'gray' | 'blue' | 'green' | 'amber' | 'red';

/** Context passed to an alert action's `onClick`. */
export type AlertActionContext = { dismiss: () => void };

/** Button config for an alert action. Button props plus an onClick({ dismiss }). */
export type AlertAction = Partial<ButtonProps> & {
  label: string;
  onClick?: (ctx: AlertActionContext) => void | Promise<void>;
};

export interface AlertProps {
  /** Main heading text. Optional when `titleContent` is used. */
  title?: string;
  /** Supporting text; its presence switches to the banner layout. */
  description?: string;
  /** Color theme of the status icon and the row action label. */
  theme?: StatusTheme;
  /** Status icon: undefined/true = auto, false = hidden, ReactNode = custom. */
  icon?: boolean | ReactNode;
  /** Primary action button. */
  primaryAction?: AlertAction;
  /** Second action; its presence forces the banner layout. */
  secondaryAction?: AlertAction;
  /** Shows the dismiss (×) button. */
  dismissible?: boolean;
  /** Fired when dismissed (× or an action's dismiss()). The parent hides it. */
  onDismiss?: () => void;
  /** Overrides the status icon area. */
  prefix?: ReactNode;
  /** Rich title content (overrides `title`). */
  titleContent?: ReactNode;
  /** Rich description content; forces the banner layout. */
  descriptionContent?: ReactNode;
  className?: string;
}
