import type { BrowserTabBase, PillOrientation, TabsEdge, TabsSize, TabsVariant } from './types';

// Single source of styling truth for tab tracks and triggers, shared by
// TabList and TabButtons. Ported 1:1 from frappe-ui's shared/tabs/styles.ts.

export function tabTrackClasses(opts: {
  variant: TabsVariant;
  size: TabsSize;
  orientation: PillOrientation;
  edge: TabsEdge;
}): string[] {
  const { variant, size, orientation, edge } = opts;
  const isSm = size === 'sm';
  const vertical = orientation === 'vertical';

  switch (variant) {
    case 'subtle':
      return ['bg-surface-gray-2', isSm ? 'gap-1 p-px' : 'gap-1.5 p-px', tabTrackRadiusClasses(variant, size)];
    case 'ghost':
      return ['bg-surface-base', isSm ? 'gap-1 p-px' : 'gap-1.5 p-0.5', tabTrackRadiusClasses(variant, size)];
    case 'underline':
      return vertical ? ['gap-1.5 border-e border-outline-gray-1'] : ['gap-6 border-b border-outline-gray-1'];
    case 'browser-tab':
      if (!vertical) return ['gap-1 border-b border-outline-gray-1'];
      return ['gap-1', edge === 'end' ? 'border-e border-outline-gray-1' : 'border-s border-outline-gray-1'];
  }
}

export function tabIndicatorSurfaceClasses(variant: TabsVariant, size: TabsSize): string[] {
  return [
    variant === 'ghost' ? 'bg-surface-gray-2' : 'bg-surface-elevation-3 shadow-base',
    tabRadiusClasses(variant, size),
  ];
}

export function tabTrackRadiusClasses(variant: TabsVariant, size: TabsSize): string {
  if (size === 'sm') return 'rounded-4';
  return variant === 'ghost' ? 'rounded-5' : 'rounded-[10px]';
}

export function tabIndicatorClipClasses(variant: TabsVariant, size: TabsSize): string[] {
  return ['pointer-events-none absolute inset-0 overflow-hidden', tabTrackRadiusClasses(variant, size)];
}

export function tabIndicatorInsetClasses(opts: {
  variant: TabsVariant;
  size: TabsSize;
  orientation: PillOrientation;
}): string {
  const { variant, size, orientation } = opts;
  const thick = variant === 'ghost' && size === 'md';
  return orientation === 'vertical'
    ? thick
      ? 'inset-x-0.5'
      : 'inset-x-px'
    : thick
      ? 'inset-y-0.5'
      : 'inset-y-px';
}

export function browserTabCardClasses(base: BrowserTabBase): string {
  if (base === 'start') {
    return 'border border-outline-gray-1 border-s-transparent bg-surface-base after:absolute after:-inset-y-px after:-start-[2px] after:w-px after:bg-surface-base';
  }
  if (base === 'end') {
    return 'border border-outline-gray-1 border-e-transparent bg-surface-base after:absolute after:-inset-y-px after:-end-[2px] after:w-px after:bg-surface-base';
  }
  return 'border border-outline-gray-1 border-b-transparent bg-surface-base after:absolute after:-inset-x-px after:-bottom-[2px] after:h-px after:bg-surface-base';
}

export const tabIndicatorMotionClasses = 'duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]';

export const tabShellClasses =
  'inline-flex appearance-none border-0 bg-transparent p-0 text-inherit no-underline focus-visible:ring-0 focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-60';

export function tabRadiusClasses(variant: TabsVariant, size: TabsSize, browserTabBase: BrowserTabBase = 'none'): string {
  if (variant === 'underline') return '';
  if (variant === 'subtle') {
    return size === 'sm' ? 'rounded-[7px]' : 'rounded-[9px]';
  }
  if (variant === 'browser-tab') {
    if (browserTabBase === 'start') return 'rounded-e-4';
    if (browserTabBase === 'end') return 'rounded-s-4';
    if (browserTabBase === 'default') return 'rounded-t-4';
  }
  return size === 'sm' ? 'rounded-[7px]' : 'rounded-4';
}
