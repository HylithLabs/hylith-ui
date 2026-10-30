import { cloneElement, isValidElement, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { browserTabCardClasses, tabRadiusClasses } from './styles';
import type { PillProps } from './types';

// The pill inside each tab trigger. Ported 1:1 from frappe-ui's
// shared/tabs/Pill.vue. The pill never paints the active surface itself — the
// track owns a sliding indicator that carries it between selections, so an
// active pill differs from an inactive one only in text color.

function renderIcon(icon: ReactNode, className: string): ReactNode {
  if (isValidElement(icon)) {
    const el = icon as React.ReactElement<{ className?: string }>;
    return cloneElement(el, { className: cn(className, el.props.className) });
  }
  return icon;
}

function hasLabel(label: PillProps['label']) {
  return label !== undefined && label !== null && label !== '';
}

export function Pill({
  label,
  variant = 'subtle',
  size = 'md',
  active = false,
  icon,
  iconLeft,
  browserTabBase = 'none',
  orientation = 'horizontal',
  prefix,
  suffix,
  children,
  className,
}: PillProps) {
  const isSm = size === 'sm';
  const vertical = orientation === 'vertical';
  const isIconOnly = Boolean(icon) && !children;

  let sizeClasses: string;
  if (isIconOnly) {
    sizeClasses = isSm ? 'size-6.5 p-[5px]' : 'size-7 p-[5px]';
  } else if (variant === 'underline') {
    sizeClasses = vertical ? (isSm ? 'h-6.5 gap-2 px-2' : 'h-7 gap-2 px-2') : isSm ? 'h-7 gap-2' : 'h-8 gap-2';
  } else if (variant === 'browser-tab') {
    sizeClasses = vertical
      ? isSm
        ? 'h-6.5 gap-2 px-2'
        : 'h-7 gap-2 px-2.5'
      : isSm
        ? 'h-7 gap-2 px-2 py-[5px]'
        : 'h-8 gap-2 px-2.5 py-[7px]';
  } else {
    sizeClasses = isSm ? 'h-6.5 gap-2 px-2 py-[5px]' : 'h-7 gap-2 px-2.5 py-1.5';
  }

  const variantClasses =
    variant === 'browser-tab'
      ? active
        ? 'border border-transparent'
        : 'border border-transparent hover:text-ink-gray-8'
      : active
        ? ''
        : 'hover:text-ink-gray-8';

  const iconClass =
    isSm ? 'size-4 shrink-0' : variant === 'underline' && !isIconOnly ? 'size-4 shrink-0' : 'size-4.5 shrink-0';

  const rootClasses = cn(
    'inline-flex box-border shrink-0 select-none items-center justify-center whitespace-nowrap outline-none transition-[background-color,color,box-shadow] duration-150 ease-out motion-reduce:transition-none',
    variant === 'subtle' ? 'text-sm leading-[16.1px]' : 'text-base leading-tighter',
    active ? 'text-ink-gray-8' : 'text-ink-gray-5',
    size === 'md' && variant !== 'underline' && variant !== 'subtle' ? 'font-medium tracking-[0.015em]' : '',
    sizeClasses,
    tabRadiusClasses(variant, size, browserTabBase),
    variantClasses,
    className,
  );

  return (
    <span className={rootClasses} data-state={active ? 'active' : 'inactive'}>
      {icon ? renderIcon(icon, iconClass) : iconLeft ? renderIcon(iconLeft, iconClass) : null}
      {prefix != null && (
        <span data-slot="tab-prefix" className="inline-flex items-center empty:hidden">
          {prefix}
        </span>
      )}
      {(hasLabel(label) || children) && (
        <span className={cn('min-w-0 truncate', isIconOnly && 'sr-only')}>{children ?? label}</span>
      )}
      {suffix != null && (
        <span data-slot="tab-suffix" className="inline-flex items-center empty:hidden">
          {suffix}
        </span>
      )}
    </span>
  );
}
