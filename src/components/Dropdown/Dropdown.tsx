'use client';

import { cloneElement, isValidElement, type ReactNode } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/cn';
import { Button } from '@/components/Button';
import type { DropdownGroup, DropdownItem, DropdownOption, DropdownProps } from './types';

// Ported from frappe-ui's Dropdown.vue + Menu styling (Menu/utils menuClasses).
// reka DropdownMenu* -> @radix-ui/react-dropdown-menu (which already opens on
// pointerdown, so frappe's pointerdown workaround is unnecessary). Submenus and
// switch rows are not yet ported.

const menuContent =
  'menu-content z-[100] min-w-40 divide-y divide-outline-elevation-2 rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none';

function isGroup(o: DropdownOption): o is DropdownGroup {
  return 'group' in o && 'options' in o;
}

// Flat items collapse into implicit unlabelled groups; group objects stay.
function normalize(options: DropdownOption[]): DropdownGroup[] {
  const groups: DropdownGroup[] = [];
  let current: DropdownGroup | null = null;
  let n = 0;
  const flush = () => {
    if (current && current.options.length) groups.push(current);
    current = null;
  };
  for (const opt of options) {
    if (!opt) continue;
    if (isGroup(opt)) {
      flush();
      const items = opt.options.filter((i) => (i.condition ? i.condition() : true));
      if (items.length) groups.push({ ...opt, key: opt.key ?? `g${n++}`, options: items });
      continue;
    }
    if (opt.condition && !opt.condition()) continue;
    if (!current) current = { key: `implicit-${n++}`, group: '', hideLabel: true, options: [] };
    current.options.push(opt);
  }
  flush();
  return groups;
}

function iconColor(item: DropdownItem) {
  if (item.disabled) return 'text-ink-gray-4';
  return item.theme === 'red' ? 'text-ink-red-7' : 'text-ink-gray-6';
}
function textColor(item: DropdownItem) {
  if (item.disabled) return 'text-ink-gray-4';
  return item.theme === 'red' ? 'text-ink-red-7' : 'text-ink-gray-8';
}

export function Dropdown({
  button,
  trigger,
  options = [],
  open,
  defaultOpen,
  onOpenChange,
  side = 'bottom',
  align = 'start',
  offset = 4,
  matchTriggerWidth = false,
}: DropdownProps) {
  const groups = normalize(options);

  return (
    <DropdownMenu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DropdownMenu.Trigger asChild data-slot="trigger">
        {trigger ?? <Button {...button}>{button?.label ?? 'Options'}</Button>}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          data-slot="content"
          className={menuContent}
          side={side}
          align={align}
          sideOffset={offset}
          style={matchTriggerWidth ? { width: 'var(--radix-dropdown-menu-trigger-width)' } : undefined}
        >
          {groups.map((group) => (
            <div key={group.key} className="p-1.5">
              {group.group && !group.hideLabel && (
                <div className="flex h-7 items-center px-2 text-sm font-medium leading-tighter text-ink-gray-4">
                  {group.group}
                </div>
              )}
              {group.options.map((item, i) => (
                <DropdownMenu.Item
                  key={`${item.label}-${i}`}
                  disabled={item.disabled}
                  onSelect={() => item.onClick?.()}
                  className={cn(
                    'flex h-7 cursor-pointer items-center gap-2 rounded-4 px-2 text-base outline-none',
                    'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-surface-gray-3',
                    textColor(item),
                  )}
                >
                  {item.icon ? (
                    <span className={cn('grid size-4 shrink-0 place-items-center [&_svg]:size-4', iconColor(item))}>
                      {isValidElement(item.icon)
                        ? cloneElement(item.icon as React.ReactElement<{ className?: string }>, {})
                        : item.icon}
                    </span>
                  ) : null}
                  <span className="truncate">{item.label}</span>
                </DropdownMenu.Item>
              ))}
            </div>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
