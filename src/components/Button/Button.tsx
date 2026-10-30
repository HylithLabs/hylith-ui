import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { Spinner } from '@/components/Spinner';
import { Tooltip } from '@/components/Tooltip';
import type { ButtonProps, Size, Theme, ThemeVariant, Variant } from './types';

type NativeProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  keyof ButtonProps | 'children'
>;

export type ButtonComponentProps = ButtonProps &
  NativeProps & { className?: string; children?: ReactNode };

// Height class for custom prefix/suffix slot content, per size.
const slotSize: Record<Size, string> = {
  xs: '[&_svg]:size-3.5',
  sm: '[&_svg]:size-4',
  md: '[&_svg]:size-4.5',
  lg: '[&_svg]:size-5',
};

const spinnerSize: Record<Size, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-4.5',
  lg: 'size-5',
};

function buttonClasses(
  theme: Theme,
  variant: Variant,
  size: Size,
  isIconButton: boolean,
  isActive: boolean,
  disabled: boolean,
  loading: boolean,
): string {
  const solidClasses = {
    gray: 'text-ink-base bg-surface-gray-10 hover:bg-surface-gray-9 active:bg-surface-gray-8',
    blue: 'text-ink-base bg-surface-blue-6 hover:bg-surface-blue-7 active:bg-surface-blue-8',
    green:
      'text-ink-base bg-surface-green-7 hover:bg-surface-green-8 active:bg-surface-green-9',
    red: 'text-ink-base dark:text-ink-red-9 bg-surface-red-7 hover:bg-surface-red-8 active:bg-surface-red-9',
  }[theme];

  const subtleClasses = {
    gray: 'text-ink-gray-8 bg-surface-gray-2 hover:bg-surface-gray-3 active:bg-surface-gray-4',
    blue: 'text-ink-blue-5 bg-surface-blue-2 hover:bg-surface-blue-3 active:bg-surface-blue-4',
    green:
      'text-ink-green-8 bg-surface-green-2 hover:bg-surface-green-3 active:bg-surface-green-4',
    red: 'text-ink-red-7 bg-surface-red-2 hover:bg-surface-red-3 active:bg-surface-red-4',
  }[theme];

  const outlineClasses = {
    gray: 'text-ink-gray-8 bg-surface-base border border-outline-gray-2 hover:border-outline-gray-3 active:border-outline-gray-3 active:bg-surface-gray-4',
    blue: 'text-ink-blue-5 bg-surface-base border border-outline-blue-1 hover:border-outline-blue-4 active:border-outline-blue-4 active:bg-surface-blue-4',
    green:
      'text-ink-green-8 bg-surface-base border border-outline-green-3 hover:border-outline-green-5 active:border-outline-green-5 active:bg-surface-green-4',
    red: 'text-ink-red-7 bg-surface-base border border-outline-red-1 hover:border-outline-red-3 active:border-outline-red-3 active:bg-surface-red-3',
  }[theme];

  const ghostClasses = {
    gray: 'text-ink-gray-8 bg-transparent hover:bg-surface-gray-3 active:bg-surface-gray-4',
    blue: 'text-ink-blue-5 bg-transparent hover:bg-surface-blue-3 active:bg-surface-blue-4',
    green:
      'text-ink-green-8 bg-transparent hover:bg-surface-green-3 active:bg-surface-green-4',
    red: 'text-ink-red-7 bg-transparent hover:bg-surface-red-3 active:bg-surface-red-4',
  }[theme];

  const focusClasses = {
    gray: '',
    blue: 'focus-visible:focus-ring-blue',
    green: 'focus-visible:focus-ring-green',
    red: 'focus-visible:focus-ring-red',
  }[theme];

  const variantClasses = {
    subtle: subtleClasses,
    solid: solidClasses,
    outline: outlineClasses,
    ghost: ghostClasses,
  }[variant];

  const themeVariant: ThemeVariant = `${theme}-${variant}`;

  const disabledClassesMap: Record<ThemeVariant, string> = {
    'gray-solid': 'bg-surface-gray-2 text-ink-gray-4',
    'gray-subtle': 'bg-surface-gray-2 text-ink-gray-4',
    'gray-outline': 'bg-surface-gray-2 text-ink-gray-4 border border-outline-gray-2',
    'gray-ghost': 'text-ink-gray-4',

    'blue-solid': 'bg-surface-blue-4 text-ink-base',
    'blue-subtle': 'bg-surface-blue-2 text-ink-blue-link',
    'blue-outline': 'bg-surface-blue-2 text-ink-blue-link border border-outline-blue-1',
    'blue-ghost': 'text-ink-blue-link',

    'green-solid': 'bg-surface-green-2 text-ink-green-4',
    'green-subtle': 'bg-surface-green-2 text-ink-green-4',
    'green-outline': 'bg-surface-green-2 text-ink-green-4 border border-outline-green-3',
    'green-ghost': 'text-ink-green-4',

    'red-solid': 'bg-surface-red-2 text-ink-red-4',
    'red-subtle': 'bg-surface-red-2 text-ink-red-4',
    'red-outline': 'bg-surface-red-2 text-ink-red-4 border border-outline-red-1',
    'red-ghost': 'text-ink-red-4',
  };
  const disabledClasses = disabledClassesMap[themeVariant];

  // The pressed look, held. Same tokens the `active:` pseudo-class uses, minus
  // a hover state — an open menu shouldn't lighten under the cursor.
  const activeClassesMap: Record<ThemeVariant, string> = {
    'gray-solid': 'text-ink-base bg-surface-gray-8',
    'gray-subtle': 'text-ink-gray-8 bg-surface-gray-4',
    'gray-outline': 'text-ink-gray-8 bg-surface-gray-4 border border-outline-gray-3',
    'gray-ghost': 'text-ink-gray-8 bg-surface-gray-4',

    'blue-solid': 'text-ink-base bg-surface-blue-8',
    'blue-subtle': 'text-ink-blue-5 bg-surface-blue-4',
    'blue-outline': 'text-ink-blue-5 bg-surface-blue-4 border border-outline-blue-4',
    'blue-ghost': 'text-ink-blue-5 bg-surface-blue-4',

    'green-solid': 'text-ink-base bg-surface-green-9',
    'green-subtle': 'text-ink-green-8 bg-surface-green-4',
    'green-outline': 'text-ink-green-8 bg-surface-green-4 border border-outline-green-5',
    'green-ghost': 'text-ink-green-8 bg-surface-green-4',

    'red-solid': 'text-ink-base bg-surface-red-9',
    'red-subtle': 'text-ink-red-7 bg-surface-red-4',
    'red-outline': 'text-ink-red-7 bg-surface-red-3 border border-outline-red-3',
    'red-ghost': 'text-ink-red-7 bg-surface-red-4',
  };
  const activeClasses = activeClassesMap[themeVariant];

  // One of the three replaces the others outright rather than layering, so
  // conflicting `bg-*` utilities never race on stylesheet order.
  const stateClasses = disabled
    ? disabledClasses
    : isActive
      ? activeClasses
      : variantClasses;

  const sizeClasses = isIconButton
    ? {
        xs: 'h-6 w-6 rounded-3',
        sm: 'h-7 w-7 rounded-4',
        md: 'h-8 w-8 rounded-4',
        lg: 'h-10 w-10 rounded-5',
      }[size]
    : {
        xs: 'h-6 text-xs px-1.5 rounded-3',
        sm: 'h-7 text-base px-2 rounded-4',
        md: 'h-8 text-base-medium px-2.5 rounded-4',
        lg: 'h-10 text-lg-medium px-3 rounded-5',
      }[size];

  return cn(
    'inline-flex items-center justify-center gap-2 transition-colors shrink-0',
    // Only an explicit `disabled` dims the button. A `loading` button keeps its
    // normal look (still non-interactive via the native attr); `pointer-events-none`
    // suppresses hover/active visuals so it doesn't appear clickable while busy.
    stateClasses,
    loading && !disabled ? 'pointer-events-none' : '',
    focusClasses,
    sizeClasses,
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonComponentProps>(
  function Button(props, ref) {
    const {
      theme = 'gray',
      size = 'sm',
      variant = 'subtle',
      label,
      icon,
      iconLeft,
      iconRight,
      prefix: prefixSlot,
      suffix: suffixSlot,
      tooltip,
      loading = false,
      loadingText,
      disabled = false,
      route,
      href,
      type = 'button',
      className,
      children,
      ...rest
    } = props;

    const isDisabled = disabled || loading;
    const isIconButton = Boolean(icon);

    // The pressed look is driven by `data-state`, not a prop. A menu primitive
    // using this Button as its trigger stamps `data-state="open"` on it, so a
    // Dropdown/Popover/Select trigger holds the pressed look for free; a
    // standalone toggle sets `data-state="active"` itself.
    const state = (rest as Record<string, unknown>)['data-state'];
    const isActive = state === 'open' || state === 'active';

    const classes = cn(
      className,
      buttonClasses(theme, variant, size, isIconButton, isActive, disabled, loading),
    );

    const wrapIcon = (node: ReactNode) => (
      <span className={cn('inline-flex shrink-0', slotSize[size])}>{node}</span>
    );

    const prefix = loading ? (
      <Spinner className={spinnerSize[size]} />
    ) : prefixSlot ? (
      prefixSlot
    ) : iconLeft ? (
      wrapIcon(iconLeft)
    ) : null;

    const main =
      loading && loadingText ? (
        loadingText
      ) : isIconButton && !loading ? (
        wrapIcon(icon)
      ) : (
        <span className={cn('truncate leading-tighter', isIconButton && 'sr-only')}>
          {children ?? label}
        </span>
      );

    const suffix = suffixSlot ? suffixSlot : iconRight ? wrapIcon(iconRight) : null;

    const content = (
      <>
        {prefix}
        {main}
        {suffix}
      </>
    );

    const shared = {
      className: classes,
      'aria-label': label ?? (rest['aria-label'] as string | undefined),
      'aria-busy': loading || undefined,
    };

    let element: ReactNode;
    if (!isDisabled && route) {
      element = (
        <Link href={route} {...(rest as Record<string, unknown>)} {...shared}>
          {content}
        </Link>
      );
    } else if (!isDisabled && href) {
      element = (
        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          {...(rest as Record<string, unknown>)}
          {...shared}
        >
          {content}
        </a>
      );
    } else {
      element = (
        <button ref={ref} type={type} disabled={isDisabled} {...rest} {...shared}>
          {content}
        </button>
      );
    }

    if (!tooltip) return element;
    return <Tooltip text={tooltip}>{element}</Tooltip>;
  },
);
