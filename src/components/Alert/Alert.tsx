'use client';

import { cloneElement, isValidElement, useState, type ReactNode } from 'react';
import { Info, CircleCheck, TriangleAlert, CircleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/Button';
import type { AlertAction, AlertProps, StatusTheme } from './types';

// Ported from frappe-ui's Alert.vue. Row when the content fits one line; banner
// when a description or a second action needs the stacked layout.

const iconColorClasses: Record<StatusTheme, string> = {
  gray: 'text-ink-gray-7',
  blue: 'text-ink-blue-5',
  green: 'text-ink-green-5',
  amber: 'text-ink-amber-5',
  red: 'text-ink-red-5',
};

const autoIcons: Record<StatusTheme, ReactNode> = {
  gray: <Info className="size-4" />,
  blue: <Info className="size-4" />,
  green: <CircleCheck className="size-4" />,
  amber: <TriangleAlert className="size-4" />,
  red: <CircleAlert className="size-4" />,
};

const rowActionLabelClasses: Record<StatusTheme, string> = {
  gray: '!text-ink-gray-7',
  blue: '!text-ink-blue-6',
  green: '!text-ink-green-6',
  amber: '!text-ink-amber-6',
  red: '!text-ink-red-6',
};

export function Alert({
  title,
  description,
  theme = 'gray',
  icon,
  primaryAction,
  secondaryAction,
  dismissible = false,
  onDismiss,
  prefix,
  titleContent,
  descriptionContent,
  className,
}: AlertProps) {
  const [pending, setPending] = useState({ primary: false, secondary: false });
  const dismiss = () => onDismiss?.();

  async function handleAction(slot: 'primary' | 'secondary', action?: AlertAction) {
    if (!action?.onClick || pending[slot]) return;
    setPending((p) => ({ ...p, [slot]: true }));
    try {
      await action.onClick({ dismiss });
    } finally {
      setPending((p) => ({ ...p, [slot]: false }));
    }
  }

  const layout = description || descriptionContent || secondaryAction ? 'banner' : 'row';
  const role = theme === 'red' || theme === 'amber' ? 'alert' : 'status';
  const iconColor = iconColorClasses[theme];

  // Resolve the status icon: prefix slot > false (none) > custom node > auto.
  const iconNode: ReactNode = (() => {
    if (prefix) return prefix;
    if (icon === false) return null;
    const node = icon === undefined || icon === true ? autoIcons[theme] : icon;
    if (isValidElement(node)) {
      const el = node as React.ReactElement<{ className?: string }>;
      return cloneElement(el, { className: cn('size-4', iconColor, el.props.className) });
    }
    return node;
  })();

  const showTitle = Boolean(title || titleContent);
  const showDescription = Boolean(description || descriptionContent);
  const showBannerActions = Boolean(primaryAction || secondaryAction);

  const dismissBtn = (extraClass: string, size: 'xs' | 'sm') =>
    dismissible ? (
      <Button
        data-slot="dismiss"
        className={cn('shrink-0', extraClass)}
        variant="ghost"
        theme="gray"
        size={size}
        icon={<CloseIcon />}
        aria-label="Dismiss"
        onClick={dismiss}
      />
    ) : null;

  const renderRowAction = () => {
    if (!primaryAction) return null;
    const { label, onClick, variant, theme: aTheme, ...rest } = primaryAction;
    const labelClass = !variant && !aTheme ? rowActionLabelClasses[theme] : undefined;
    return (
      <Button
        data-slot="action"
        variant={variant ?? 'ghost'}
        theme={aTheme ?? 'gray'}
        size="sm"
        label={label}
        loading={primaryAction.loading ?? pending.primary}
        className={labelClass}
        onClick={() => handleAction('primary', primaryAction)}
        {...rest}
      />
    );
  };

  if (layout === 'row') {
    return (
      <div role={role} data-layout="row" data-color={theme} className={cn('flex h-10 items-center rounded-6 bg-surface-gray-1 py-1.5 pl-3.5 pr-1.5', className)}>
        {iconNode && (
          <div data-slot="prefix" className="mr-2 flex size-4 shrink-0 items-center justify-center">
            {iconNode}
          </div>
        )}
        {showTitle && (
          <div data-slot="title" className="min-w-0 flex-1 truncate text-base-medium text-ink-gray-8">
            {titleContent ?? title}
          </div>
        )}
        {primaryAction && (
          <div data-slot="actions" className="ml-1.5 flex shrink-0 items-center gap-1">
            {renderRowAction()}
          </div>
        )}
        {dismissBtn(primaryAction ? 'ml-1' : 'ml-1.5', 'sm')}
      </div>
    );
  }

  // Banner
  const bannerPrimary = () => {
    if (!primaryAction) return null;
    const { label, onClick, variant, theme: aTheme, ...rest } = primaryAction;
    const extra = !variant ? 'shadow-sm !border-transparent' : undefined;
    return (
      <Button
        data-slot="action"
        variant={variant ?? 'outline'}
        theme={aTheme ?? 'gray'}
        size="md"
        label={label}
        loading={primaryAction.loading ?? pending.primary}
        className={extra}
        onClick={() => handleAction('primary', primaryAction)}
        {...rest}
      />
    );
  };
  const bannerSecondary = () => {
    if (!secondaryAction) return null;
    const { label, onClick, variant, theme: aTheme, ...rest } = secondaryAction;
    const extra = !variant && !aTheme ? '!text-ink-gray-7' : undefined;
    return (
      <Button
        data-slot="action"
        variant={variant ?? 'ghost'}
        theme={aTheme ?? 'gray'}
        size="md"
        label={label}
        loading={secondaryAction.loading ?? pending.secondary}
        className={extra}
        onClick={() => handleAction('secondary', secondaryAction)}
        {...rest}
      />
    );
  };

  return (
    <div role={role} data-layout="banner" data-color={theme} className={cn('relative rounded-6 bg-surface-gray-1 p-3', className)}>
      <div className={cn('flex items-center gap-1.5', dismissible && 'pr-8')}>
        {iconNode && (
          <div data-slot="prefix" className="flex size-4 shrink-0 items-center justify-center">
            {iconNode}
          </div>
        )}
        {showTitle && (
          <div data-slot="title" className="min-w-0 text-base-medium text-ink-gray-8">
            {titleContent ?? title}
          </div>
        )}
      </div>
      {(showDescription || showBannerActions) && (
        <div className="mt-1 flex flex-col items-start gap-3">
          {showDescription && (
            <p data-slot="description" className="text-p-base text-ink-gray-6">
              {descriptionContent ?? description}
            </p>
          )}
          {showBannerActions && (
            <div data-slot="actions" className="flex items-center gap-1">
              {bannerPrimary()}
              {bannerSecondary()}
            </div>
          )}
        </div>
      )}
      {dismissBtn('absolute right-1.5 top-1.5', 'xs')}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
