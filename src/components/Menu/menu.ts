import type { MouseEvent, ReactNode } from 'react';
import type { IconSource } from '../Icon';

export type MenuTheme = 'gray' | 'red';

export interface MenuOption {
  label: string;
  value?: string;
  icon?: IconSource;
  theme?: MenuTheme;
  disabled?: boolean;
  selected?: boolean;
  shortcut?: string;
  onClick?: (event: MouseEvent) => void;
  submenu?: MenuOptions;
  condition?: () => boolean;
  key?: string | number;
  component?: ReactNode;
}

export interface MenuGroup {
  group: string;
  options: MenuOption[];
  hideLabel?: boolean;
  key?: string | number;
}

export type MenuItem = MenuOption | MenuGroup;
export type MenuOptions = MenuItem[];

export function isMenuGroup(item: MenuItem): item is MenuGroup {
  return Boolean(item && typeof item === 'object' && 'group' in item && 'options' in item);
}

export function normalizeMenuOptions(options: MenuOptions): MenuGroup[] {
  const groups: MenuGroup[] = [];
  let loose: MenuOption[] = [];
  const flush = () => {
    if (!loose.length) return;
    groups.push({ group: '', hideLabel: true, options: loose });
    loose = [];
  };
  for (const item of options) {
    if (!item) continue;
    if (isMenuGroup(item)) {
      flush();
      groups.push(item);
    } else if (!item.condition || item.condition()) {
      loose.push(item);
    }
  }
  flush();
  return groups;
}

export const menuContent =
  'menu-content z-[100] min-w-40 divide-y divide-outline-elevation-2 rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none';
export const menuGroup = 'p-1.5';
export const menuGroupLabel =
  'flex h-7 items-center px-2 text-sm font-medium leading-tighter text-ink-gray-4';
export const menuItem =
  'cursor-pointer rounded-4 outline-none data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed';

export function menuText(theme: MenuTheme | undefined, disabled?: boolean) {
  if (disabled) return 'text-ink-gray-4';
  return theme === 'red' ? 'text-ink-red-6' : 'text-ink-gray-7';
}
export function menuIcon(theme: MenuTheme | undefined, disabled?: boolean) {
  if (disabled) return 'text-ink-gray-4';
  return theme === 'red' ? 'text-ink-red-6' : 'text-ink-gray-6';
}
export function menuBackground(theme: MenuTheme | undefined) {
  return theme === 'red'
    ? 'data-[highlighted]:bg-surface-red-2'
    : 'data-[highlighted]:bg-surface-alpha-gray-2';
}
