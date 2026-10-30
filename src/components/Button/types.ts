import type { ReactNode } from 'react';

export type Theme = 'gray' | 'blue' | 'green' | 'red';
export type Size = 'xs' | 'sm' | 'md' | 'lg';
export type Variant = 'solid' | 'subtle' | 'outline' | 'ghost';

/** Combined theme and variant key. */
export type ThemeVariant = `${Theme}-${Variant}`;

export interface ButtonProps {
  /** Visual color theme of the button. */
  theme?: Theme;
  /** Controls the button size. */
  size?: Size;
  /** Visual style of the button. */
  variant?: Variant;
  /** Text label displayed inside the button. Overridden by children. */
  label?: string;
  /** Icon shown when no left or right icon is specified (icon-only button). */
  icon?: ReactNode;
  /** Icon shown before the label. */
  iconLeft?: ReactNode;
  /** Icon shown after the label. */
  iconRight?: ReactNode;
  /** Custom content before the label (overrides `iconLeft`). */
  prefix?: ReactNode;
  /** Custom content after the label (overrides `iconRight`). */
  suffix?: ReactNode;
  /** Tooltip text shown on hover. */
  tooltip?: string;
  /** Shows a loading state and disables interaction. */
  loading?: boolean;
  /** Text shown while the button is loading. */
  loadingText?: string;
  /** Disables the button. */
  disabled?: boolean;
  /** Router destination when used as a link (Next.js route). */
  route?: string;
  /** External URL, opened in a new tab. */
  href?: string;
  /** Native button type. */
  type?: 'button' | 'submit' | 'reset';
}
