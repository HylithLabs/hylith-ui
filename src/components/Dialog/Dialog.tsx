'use client';

import { useEffect, useMemo, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { isLucideIconString, warnUnsupportedIconString } from '@/utils/iconString';
import type { DialogAction, DialogProps, DialogReactiveAction, DialogSize, DialogTheme } from './types';
import './Dialog.css';

const sizeClass: Record<DialogSize, string> = {
  xs: 'max-w-xs', sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl',
  '2xl': 'max-w-2xl', '3xl': 'max-w-3xl', '4xl': 'max-w-4xl', '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl', '7xl': 'max-w-7xl',
};

const iconBg: Record<DialogTheme, string> = {
  amber: 'bg-surface-amber-2', blue: 'bg-surface-blue-2', red: 'bg-surface-red-2', green: 'bg-surface-green-2',
};
const iconFg: Record<DialogTheme, string> = {
  amber: 'text-ink-amber-5', blue: 'text-ink-blue-5', red: 'text-ink-red-7', green: 'text-ink-green-5',
};

let warnedBareTitle = false;
let warnedBareActions = false;

function render(node: DialogProps['children'], close: () => void) {
  return typeof node === 'function' ? node({ close }) : node;
}

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  title,
  message,
  icon,
  theme,
  size = 'lg',
  position = 'center',
  paddingTop,
  actions,
  dismissible = true,
  showCloseButton = true,
  bare = false,
  children,
  titleContent,
  actionsContent,
}: DialogProps) {
  const [inner, setInner] = useState(defaultOpen);
  const [loadingLabel, setLoadingLabel] = useState<string | null>(null);
  const isOpen = open ?? inner;

  function setOpen(next: boolean) {
    setInner(next);
    onOpenChange?.(next);
    if (!next) onClose?.();
  }
  function close() {
    setOpen(false);
  }

  if (typeof icon === 'string') warnUnsupportedIconString('Dialog', 'icon', icon);

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    if (bare && (title || icon) && !warnedBareTitle) {
      warnedBareTitle = true;
      console.warn('[hylith-ui] Dialog `title`/`icon` have no effect when `bare` is true. Render them yourself inside children.');
    }
    if (bare && actions?.length && !warnedBareActions) {
      warnedBareActions = true;
      console.warn('[hylith-ui] Dialog `actions` has no effect when `bare` is true. Render actions inside children.');
    }
  }, [bare, title, icon, actions]);

  const reactiveActions: DialogReactiveAction[] = useMemo(() => {
    if (bare || !actions?.length) return [];
    return actions.map((action) => ({ ...action, loading: loadingLabel === action.label }));
  }, [actions, bare, loadingLabel]);

  async function run(action: DialogAction) {
    if (!action.onClick) {
      close();
      return;
    }
    setLoadingLabel(action.label ?? null);
    try {
      await action.onClick({ close });
    } finally {
      setLoadingLabel(null);
    }
  }

  const singleFull = reactiveActions.length === 1 && ['xs', 'sm', 'md'].includes(size);
  const showHeader = !bare && Boolean(title || titleContent);
  const padTop = paddingTop != null ? (typeof paddingTop === 'number' ? `${paddingTop}px` : paddingTop) : undefined;

  const closeButton = (
    <DialogPrimitive.Close asChild>
      <Button variant="ghost" label="Close" icon={<X className="size-4 text-ink-gray-9" />} />
    </DialogPrimitive.Close>
  );

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="dialog-overlay fixed inset-0 z-50 bg-black-overlay-200 outline-none dark:bg-black-overlay-700"
          data-dialog={title}
        />
        <div className={cn('dialog-scroll-container fixed inset-0 z-50 overflow-y-auto', !isOpen && 'pointer-events-none')}>
          <div
            className={cn('flex min-h-screen flex-col items-center px-4 py-4 text-center', !padTop && (position === 'top' ? 'pt-[20vh]' : 'justify-center'))}
            style={padTop ? { paddingTop: padTop } : undefined}
            data-position={position}
          >
            <DialogPrimitive.Content
              data-slot="content"
              className={cn(
                'dialog-content my-8 inline-block w-full transform overflow-hidden rounded-7 bg-surface-elevation-1 text-start align-middle shadow-xl focus-visible:outline-none',
                sizeClass[size] ?? 'max-w-lg',
              )}
              onOpenAutoFocus={(event) => {
                const container = event.currentTarget as HTMLElement;
                if (container.querySelector('[autofocus]')) event.preventDefault();
              }}
              onEscapeKeyDown={(event) => { if (!dismissible) event.preventDefault(); }}
              onInteractOutside={(event) => { if (!dismissible) event.preventDefault(); }}
            >
              {bare ? render(children, close) : (
                <>
                  <div className="bg-surface-elevation-1 px-4 pb-6 pt-5 sm:px-6">
                    <div className="flex">
                      <div className="w-full flex-1">
                        {showHeader && (
                          <div className="mb-6 flex items-center justify-between">
                            <div className="flex flex-1 items-center space-x-2">
                              {icon && isLucideIconString(icon) || (icon && typeof icon !== 'string') ? (
                                <div
                                  data-slot="icon"
                                  className={cn('flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full', theme ? iconBg[theme] : 'bg-surface-gray-2')}
                                >
                                  <Icon icon={icon} className={cn('size-4', theme ? iconFg[theme] : 'text-ink-gray-5')} />
                                </div>
                              ) : null}
                              <DialogPrimitive.Title asChild>
                                <header className="flex-1">
                                  {titleContent ? render(titleContent, close) : title ? (
                                    <h3 className="text-2xl-semibold leading-6 text-ink-gray-8">{title}</h3>
                                  ) : null}
                                </header>
                              </DialogPrimitive.Title>
                            </div>
                            {showCloseButton && closeButton}
                          </div>
                        )}
                        {children ? render(children, close) : message ? (
                          <DialogPrimitive.Description asChild>
                            <p className="text-p-base text-ink-gray-7">{message}</p>
                          </DialogPrimitive.Description>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {(reactiveActions.length > 0 || actionsContent) && (
                    <div data-slot="actions" className="px-4 pb-7 pt-4 sm:px-6">
                      {actionsContent ? (
                        typeof actionsContent === 'function' ? actionsContent({ close, actions: reactiveActions }) : actionsContent
                      ) : (
                        <div className={singleFull ? '' : 'flex justify-end gap-2'}>
                          {reactiveActions.map((action) => (
                            <Button
                              key={action.label}
                              className={singleFull ? 'w-full' : ''}
                              disabled={action.disabled}
                              loading={action.loading}
                              variant={action.variant}
                              theme={action.theme}
                              onClick={() => run(action)}
                            >
                              {action.label}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  {showCloseButton && !showHeader && (
                    <DialogPrimitive.Close asChild>
                      <Button className="absolute right-4 top-4 z-10" variant="ghost" label="Close" icon={<X className="size-4 text-ink-gray-9" />} />
                    </DialogPrimitive.Close>
                  )}
                </>
              )}
            </DialogPrimitive.Content>
          </div>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
