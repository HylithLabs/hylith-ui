import type { ComponentType, HTMLAttributes, SVGProps } from 'react';

export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

export type IconSource = string | IconComponent | null;

export interface IconProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Icon source. Supported forms:
   * - `lucide-*` string
   * - emoji / symbol string
   * - a React component
   * Any other string renders nothing and warns once in dev.
   */
  icon?: IconSource;
  /** Same values as `icon`. `icon` wins when both are set. */
  name?: IconSource;
}
