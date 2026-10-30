'use client';

import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cn } from '@/lib/cn';
import type { AvatarProps, AvatarSize, AvatarTheme } from './types';

// Ported from frappe-ui's Avatar.vue. Uses @radix-ui/react-avatar, whose
// Fallback shows automatically when the image is missing or fails to load.

const fallbackThemeClasses: Record<AvatarTheme, string> = {
  gray: 'bg-surface-gray-2 text-ink-gray-5',
  blue: 'bg-surface-blue-2 text-ink-blue-7',
  green: 'bg-surface-green-2 text-ink-green-7',
  amber: 'bg-surface-amber-2 text-ink-amber-7',
  red: 'bg-surface-red-2 text-ink-red-7',
  violet: 'bg-surface-violet-2 text-ink-violet-7',
};

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'w-4 h-4', sm: 'w-5 h-5', md: 'w-6 h-6', lg: 'w-7 h-7', xl: 'w-8 h-8', '2xl': 'w-10 h-10', '3xl': 'w-11.5 h-11.5',
};
const squareRadius: Record<AvatarSize, string> = {
  xs: 'rounded-[4px]', sm: 'rounded-[5px]', md: 'rounded-[5px]', lg: 'rounded-[6px]', xl: 'rounded-[6px]', '2xl': 'rounded-[8px]', '3xl': 'rounded-[10px]',
};
const labelSize: Record<AvatarSize, string> = {
  xs: 'text-2xs', sm: 'text-sm', md: 'text-base', lg: 'text-base', xl: 'text-lg', '2xl': 'text-2xl', '3xl': 'text-3xl',
};
const indicatorContainer: Record<AvatarSize, string> = {
  xs: '-mr-[.1rem] -mb-[.1rem] h-2 w-2', sm: '-mr-[.1rem] -mb-[.1rem] h-[9px] w-[9px]', md: '-mr-[.1rem] -mb-[.1rem] h-2.5 w-2.5',
  lg: '-mr-[.1rem] -mb-[.1rem] h-3 w-3', xl: '-mr-[.1rem] -mb-[.1rem] h-3 w-3', '2xl': '-mr-[.1rem] -mb-[.1rem] h-3.5 w-3.5', '3xl': '-mr-[.2rem] -mb-[.2rem] h-4 w-4',
};
const indicatorInner: Record<AvatarSize, string> = {
  xs: 'h-1 w-1', sm: 'h-[5px] w-[5px]', md: 'h-1.5 w-1.5', lg: 'h-2 w-2', xl: 'h-2 w-2', '2xl': 'h-2.5 w-2.5', '3xl': 'h-3 w-3',
};
const iconClasses: Record<AvatarSize, string> = {
  xs: 'h-2.5 w-2.5', sm: 'h-3 w-3', md: 'h-4 w-4', lg: 'h-4 w-4', xl: 'h-4 w-4', '2xl': 'h-5 w-5', '3xl': 'h-5 w-5',
};

// True when the className sizes the avatar itself (so the enum w/h is dropped).
function hasSizeOverride(className?: string) {
  if (!className) return false;
  return className.split(/\s+/).some((t) => !t.includes(':') && /^-?(size|w|h|min-w|max-w|min-h|max-h)-/.test(t));
}

export function Avatar({ image, label, size = 'md', shape = 'circle', theme = 'gray', children, indicator, className }: AvatarProps) {
  const shapeClass = shape === 'circle' ? 'rounded-full' : squareRadius[size];
  const rootSize = hasSizeOverride(className) ? '' : sizeClasses[size];

  return (
    <AvatarPrimitive.Root className={cn('relative inline-block shrink-0', rootSize, shapeClass, className)}>
      {image && (
        <AvatarPrimitive.Image src={image} alt={label} className={cn(shapeClass, 'h-full w-full object-cover')} />
      )}
      <AvatarPrimitive.Fallback
        delayMs={image ? 0 : undefined}
        className={cn('flex h-full w-full select-none items-center justify-center uppercase', 'font-medium', labelSize[size], fallbackThemeClasses[theme], shapeClass)}
      >
        {children ? <div className={iconClasses[size]}>{children}</div> : label?.[0]}
      </AvatarPrimitive.Fallback>
      {indicator && (
        <div className={cn('absolute bottom-0 right-0 grid place-items-center rounded-full bg-surface-base', indicatorContainer[size])}>
          <div className={indicatorInner[size]}>{indicator}</div>
        </div>
      )}
    </AvatarPrimitive.Root>
  );
}
