export type SelectionSize = 'xs' | 'sm' | 'md' | 'lg';
export type SelectionVariant = 'subtle' | 'outline' | 'ghost';

const triggerSize: Record<SelectionSize, string> = {
  xs: 'min-h-6 rounded-3 px-1.5',
  sm: 'min-h-7 rounded-4 px-2',
  md: 'min-h-8 rounded-4 px-2.5',
  lg: 'min-h-10 rounded-5 px-3',
};
const fontSize: Record<SelectionSize, string> = {
  xs: 'text-xs', sm: 'text-base', md: 'text-base', lg: 'text-lg',
};

export function triggerSizeClasses(size: SelectionSize = 'sm') {
  return triggerSize[size] ?? triggerSize.sm;
}
export function inputFontSizeClasses(size: SelectionSize = 'sm') {
  return fontSize[size] ?? fontSize.sm;
}
export function itemRootSizeClasses(size: SelectionSize = 'sm') {
  return ({ xs: 'min-h-6', sm: 'min-h-7', md: 'min-h-8', lg: 'min-h-10' } as const)[size] ?? 'min-h-7';
}

export const itemClasses =
  'select-none rounded-4 border-0 text-base text-ink-gray-9 transition-colors duration-100 ease-out data-[disabled]:text-ink-gray-4 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=checked]:bg-surface-gray-3 data-[highlighted]:data-[state=checked]:bg-surface-gray-4';

export function matchesByLabelOrValue(item: { label: string; value: string | number }, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return item.label.toLowerCase().includes(q) || String(item.value).toLowerCase().includes(q);
}
