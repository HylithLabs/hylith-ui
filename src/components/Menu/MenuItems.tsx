'use client';

import type { ReactNode } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Icon } from '../Icon';
import {
  menuBackground,
  menuContent,
  menuGroup,
  menuGroupLabel,
  menuIcon,
  menuItem,
  menuText,
  normalizeMenuOptions,
  type MenuOption,
  type MenuOptions,
} from './menu';

type Kind = 'dropdown' | 'context';

function parts(kind: Kind) {
  return kind === 'context' ? ContextMenuPrimitive : DropdownMenu;
}

export function MenuItems({
  options,
  kind = 'dropdown',
}: {
  options: MenuOptions;
  kind?: Kind;
}) {
  const P = parts(kind);
  const groups = normalizeMenuOptions(options);
  return (
    <>
      {groups.map((group, index) => (
        <P.Group key={group.key ?? group.group ?? index} className={menuGroup}>
          {!group.hideLabel && group.group ? (
            <P.Label className={menuGroupLabel}>{group.group}</P.Label>
          ) : null}
          {group.options.map((option) => (
            <MenuRow key={option.key ?? option.label} option={option} kind={kind} />
          ))}
        </P.Group>
      ))}
    </>
  );
}

function MenuRow({ option, kind }: { option: MenuOption; kind: Kind }) {
  const P = parts(kind);
  const classes = cn(
    'flex h-7 w-full items-center gap-2 px-2 text-base',
    menuItem,
    menuText(option.theme, option.disabled),
    menuBackground(option.theme),
  );

  if (option.submenu?.length) {
    return (
      <P.Sub>
        <P.SubTrigger className={classes} disabled={option.disabled}>
          <RowBody option={option} trailing={<ChevronRight className="size-4 text-ink-gray-5" />} />
        </P.SubTrigger>
        <P.Portal>
          <P.SubContent className={menuContent} sideOffset={8}>
            <MenuItems options={option.submenu} kind={kind} />
          </P.SubContent>
        </P.Portal>
      </P.Sub>
    );
  }

  if (option.component) return <>{option.component}</>;

  return (
    <P.Item className={classes} disabled={option.disabled} onSelect={(event) => option.onClick?.(event as never)}>
      <RowBody option={option} />
    </P.Item>
  );
}

function RowBody({ option, trailing }: { option: MenuOption; trailing?: ReactNode }) {
  return (
    <>
      {option.icon ? <Icon icon={option.icon} className={cn('size-4', menuIcon(option.theme, option.disabled))} /> : null}
      <span className="min-w-0 flex-1 truncate text-left">{option.label}</span>
      {option.shortcut ? <span className="text-sm text-ink-gray-4">{option.shortcut}</span> : null}
      {trailing}
    </>
  );
}

export { menuContent };
