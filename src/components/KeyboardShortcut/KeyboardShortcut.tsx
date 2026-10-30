'use client';

import { Fragment, useSyncExternalStore, type ReactNode } from 'react';
import {
  ArrowBigRightDash,
  ArrowBigUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Command,
  CornerDownLeft,
  Delete,
  Option,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  isMacPlatform,
  parseCombo,
  spellOut,
  type ComboPart,
} from '@/utils/keyboardShortcutCombo';
import type { KeyboardShortcutProps } from './types';

// Ported from frappe-ui's KeyboardShortcut.vue.

const keyIconMap: Record<string, LucideIcon> = {
  '↑': ArrowUp,
  '↓': ArrowDown,
  '←': ArrowLeft,
  '→': ArrowRight,
  '↵': CornerDownLeft,
  '⌫': Delete,
  '⌦': ArrowBigRightDash,
};

function iconNameFor(display: string): LucideIcon | null {
  return Object.hasOwn(keyIconMap, display) ? keyIconMap[display] : null;
}

function KeyGlyph({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon className="size-3" aria-hidden />;
}

function subscribe() {
  return () => {};
}

export function KeyboardShortcut({
  bg = false,
  combo,
  showPlus = 'auto',
  altCombos = [],
  useIcons = true,
  className,
  children,
  role,
  'aria-label': ariaLabelProp,
  ...rest
}: KeyboardShortcutProps) {
  const isMac = useSyncExternalStore(subscribe, isMacPlatform, () => false);

  const parsedParts = parseCombo(combo, isMac);

  function drawsIcon(part: ComboPart): boolean {
    return ['cmd', 'shift', 'alt'].includes(part.type) || iconFor(part) !== null;
  }

  function iconFor(part: ComboPart): LucideIcon | null {
    if (!useIcons) return null;
    if (['cmd', 'shift', 'alt'].includes(part.type)) return null;
    return iconNameFor(part.display);
  }

  function bgIconFor(part: ComboPart): LucideIcon | null {
    if (part.type === 'cmd') return Command;
    if (!useIcons) return null;
    return iconNameFor(part.display);
  }

  const plusAfter = parsedParts.slice(0, -1).map((part, idx) =>
    showPlus === 'auto' ? !(drawsIcon(part) || drawsIcon(parsedParts[idx + 1])) : showPlus,
  );

  const uniqueAltCombos = (() => {
    if (!altCombos?.length) return [] as string[];
    const seen = new Set<string>([parsedParts.map((p) => p.display).join('+')]);
    return altCombos.filter((alt) => {
      const key = parseCombo(alt, isMac)
        .map((p) => p.display)
        .join('+');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  })();

  const ariaLabel =
    ariaLabelProp ??
    (parsedParts.length
      ? 'Shortcut ' +
        [spellOut(parsedParts), ...uniqueAltCombos.map((alt) => spellOut(parseCombo(alt, isMac)))].join(', or ')
      : undefined);

  const resolvedRole = role ?? (parsedParts.length ? 'img' : undefined);

  let body: ReactNode;
  if (bg && parsedParts.length) {
    body = parsedParts.map((part, idx) => {
      const icon = bgIconFor(part);
      return (
        <kbd
          key={idx + '-' + part.raw}
          className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-4 bg-surface-gray-2 px-1.5 text-xs-medium text-ink-gray-7"
          data-slot="key"
          data-key-type={part.type}
        >
          {icon ? <KeyGlyph icon={icon} /> : part.display}
        </kbd>
      );
    });
  } else if (parsedParts.length) {
    body = parsedParts.map((part, idx) => {
      const icon =
        part.type === 'cmd' ? Command : part.type === 'shift' ? ArrowBigUp : part.type === 'alt' ? Option : iconFor(part);
      return (
        <Fragment key={idx + '-' + part.raw}>
          <span data-slot="key" data-key-type={part.type}>
            {icon ? <KeyGlyph icon={icon} /> : <span className="leading-none uppercase">{part.display}</span>}
          </span>
          {plusAfter[idx] ? (
            <span className="font-mono text-[10px] leading-none opacity-60" aria-hidden="true" data-slot="separator">
              +
            </span>
          ) : null}
        </Fragment>
      );
    });
  } else {
    body = children;
  }

  return (
    <span
      className={cn('inline-flex items-center gap-0.5', !bg && 'text-ink-gray-5 text-sm', className)}
      aria-label={ariaLabel}
      role={resolvedRole}
      data-slot="keyboard-shortcut"
      data-bg={bg ? 'true' : undefined}
      {...rest}
    >
      {body}
      {uniqueAltCombos.length > 0 && (
        <span className="ms-1 inline-flex items-center gap-1.5" data-slot="alt-combos">
          {uniqueAltCombos.map((altCombo, i) => (
            <Fragment key={'alt-' + i + altCombo}>
              <span className="text-xs text-ink-gray-4" aria-hidden="true">
                /
              </span>
              <KeyboardShortcut combo={altCombo} bg={bg} showPlus={showPlus} />
            </Fragment>
          ))}
        </span>
      )}
    </span>
  );
}
