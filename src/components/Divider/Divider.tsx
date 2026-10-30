import { cn } from '@/lib/cn';
import { Button } from '@/components/Button';
import type { DividerProps } from './types';

// Ported from frappe-ui's Divider.vue.
export function Divider({
  orientation = 'horizontal',
  align = 'center',
  flexItem = false,
  action,
  className,
}: DividerProps) {
  if (action) {
    const { label, onClick, ...buttonProps } = action;

    const containerClasses =
      orientation === 'horizontal'
        ? cn(
            'relative flex min-h-7 w-full items-center whitespace-nowrap border-0 border-outline-gray-2',
            { start: 'justify-start pl-4', center: 'justify-center', end: 'justify-end pr-4' }[align],
          )
        : cn(
            'relative flex justify-center whitespace-nowrap border-0 border-outline-gray-2',
            flexItem ? 'self-stretch' : 'h-full',
            { start: 'items-start pt-4', center: 'items-center', end: 'items-end pb-4' }[align],
          );

    const lineClasses =
      orientation === 'horizontal'
        ? 'inset-x-0 top-1/2 -translate-y-1/2 border-t-[1px]'
        : 'inset-y-0 left-1/2 -translate-x-1/2 border-l-[1px]';

    return (
      <div className={cn(containerClasses, className)}>
        <div role="separator" aria-orientation={orientation} className={cn('absolute border-0 border-outline-gray-2', lineClasses)} />
        <Button size="sm" variant="outline" label={label} onClick={onClick} className="relative z-10" {...buttonProps} />
      </div>
    );
  }

  const dividerClasses = cn(
    'border-0 border-outline-gray-2',
    orientation === 'horizontal' ? 'w-full border-t-[1px]' : 'border-l-[1px]',
    flexItem ? 'h-auto self-stretch' : 'h-full',
  );

  return <hr className={cn(dividerClasses, className)} />;
}
