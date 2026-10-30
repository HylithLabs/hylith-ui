import type { ReactNode } from 'react';

export type AvatarTheme = 'gray' | 'blue' | 'green' | 'amber' | 'red' | 'violet';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

export interface AvatarProps {
  /** Image URL. */
  image?: string;
  /** Fallback text shown when the image is missing. */
  label?: string;
  /** Overall size. */
  size?: AvatarSize;
  /** Shape. */
  shape?: 'circle' | 'square';
  /** Fallback color theme. */
  theme?: AvatarTheme;
  /** Custom content inside the avatar (icon / initials replacement). */
  children?: ReactNode;
  /** Small indicator at the bottom-right. */
  indicator?: ReactNode;
  className?: string;
}
