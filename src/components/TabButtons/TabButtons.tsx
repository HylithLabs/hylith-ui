'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import * as RadioGroup from '@radix-ui/react-radio-group';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { Pill } from '../shared/tabs/Pill';
import {
  browserTabCardClasses,
  tabIndicatorClipClasses,
  tabIndicatorMotionClasses,
  tabIndicatorSurfaceClasses,
  tabRadiusClasses,
  tabShellClasses,
  tabTrackClasses,
} from '../shared/tabs/styles';
import type { BrowserTabBase } from '../shared/tabs/types';
import type { TabButton, TabButtonsProps, TabButtonValue } from './types';

// Ported 1:1 from frappe-ui's TabButtons.vue. RadioGroup semantics, with a
// sliding indicator that carries the active surface between selections
// (RadioGroup has no indicator primitive, so the checked item is measured
// directly). reka-ui -> @radix-ui/react-radio-group.

const NO_SELECTION = '__hylith-ui-tab-buttons-none__';
// Radix RadioGroupItem stamps its own data-state="checked/unchecked" on the
// (asChild) trigger, so the active tab is marked with a private attribute the
// indicator measures instead.
const TAB_BUTTON = '[data-slot="tab-button"]';
const ACTIVE_TAB_BUTTON = `${TAB_BUTTON}[data-tab-state="active"]`;

type Rect = { x: number; y: number; w: number; h: number };

export function TabButtons({
  options,
  value,
  defaultValue,
  onValueChange,
  variant = 'subtle',
  size = 'sm',
  vertical = false,
  edge = 'start',
  fluid = false,
  className,
  renderPrefix,
  renderSuffix,
}: TabButtonsProps) {
  const items = options ?? [];

  // A bound value wins; otherwise the component holds its own so the group is
  // always controlled and the indicator can measure the checked item.
  const [internal, setInternal] = useState<TabButtonValue | undefined>(defaultValue);
  const selected = value !== undefined ? value : internal;
  const radioValue = selected !== undefined ? String(selected) : NO_SELECTION;

  const handleChange = (raw: string) => {
    if (raw === NO_SELECTION) return;
    const match = items.find((b) => String(b.value) === raw);
    const next = match ? match.value : raw;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const pillTrack = variant === 'subtle' || variant === 'ghost';
  const underlineTrack = variant === 'underline';
  const browserTrack = variant === 'browser-tab';
  const hasIndicator = pillTrack || underlineTrack || browserTrack;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [animated, setAnimated] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !hasIndicator) {
      setRect(null);
      return;
    }
    const checked = track.querySelector<HTMLElement>(ACTIVE_TAB_BUTTON);
    if (!checked) {
      setRect(null);
      return;
    }
    const trackRect = track.getBoundingClientRect();
    const r = checked.getBoundingClientRect();
    const style = getComputedStyle(track);
    const border = {
      top: parseFloat(style.borderTopWidth) || 0,
      bottom: parseFloat(style.borderBottomWidth) || 0,
      left: parseFloat(style.borderLeftWidth) || 0,
      right: parseFloat(style.borderRightWidth) || 0,
    };
    const x = r.left - trackRect.left - border.left;
    const y = r.top - trackRect.top - border.top;

    if (underlineTrack) {
      if (vertical) {
        const innerW = trackRect.width - border.left - border.right;
        setRect({ x: style.direction === 'rtl' ? -1 : innerW, y, w: 1, h: r.height });
      } else {
        const innerH = trackRect.height - border.top - border.bottom;
        setRect({ x, y: innerH, w: r.width, h: 1 });
      }
      return;
    }
    setRect({ x, y, w: r.width, h: r.height });
  }, [hasIndicator, underlineTrack, vertical]);

  // Re-measure on selection / layout changes.
  useEffect(() => {
    measure();
  }, [measure, selected, variant, size, vertical, fluid, items.length]);

  // Follow track resize.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  // Turn transitions on only after the first paint so nothing slides in on mount.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimated(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  const browserCardBase: BrowserTabBase = vertical ? edge : 'default';

  const rootClasses = cn(
    fluid ? 'flex w-full' : 'inline-flex shrink-0',
    vertical ? 'flex-col' : 'items-center',
    (pillTrack || browserTrack) && 'relative isolate',
    underlineTrack && 'relative',
    ...tabTrackClasses({ variant, size, orientation: vertical ? 'vertical' : 'horizontal', edge }),
  );

  const indicatorClasses = cn(
    'pointer-events-none absolute left-0 top-0 motion-reduce:transition-none',
    animated && `transition-[width,height,transform] ${tabIndicatorMotionClasses}`,
    underlineTrack
      ? 'bg-[var(--outline-gray-8)]'
      : browserTrack
        ? cn('-z-10', tabRadiusClasses('browser-tab', size, browserCardBase), browserTabCardClasses(browserCardBase))
        : cn('-z-10', ...tabIndicatorSurfaceClasses(variant, size)),
  );

  const indicatorStyle: CSSProperties = rect
    ? { width: `${rect.w}px`, height: `${rect.h}px`, transform: `translate(${rect.x}px, ${rect.y}px)` }
    : { display: 'none' };

  const browserTabBase = (checked: boolean): BrowserTabBase => {
    if (variant !== 'browser-tab') return 'none';
    if (!vertical) return 'default';
    return checked ? edge : 'default';
  };

  const indicator = (
    <div data-slot="tab-indicator" className={indicatorClasses} style={indicatorStyle} />
  );

  return (
    <RadioGroup.Root
      value={radioValue}
      onValueChange={handleChange}
      orientation={vertical ? 'vertical' : 'horizontal'}
      asChild
    >
      <div ref={trackRef} data-slot="tab-buttons" className={cn(rootClasses, className)}>
        {pillTrack ? (
          <div aria-hidden="true" className={cn(...tabIndicatorClipClasses(variant, size))}>
            {indicator}
          </div>
        ) : hasIndicator ? (
          indicator
        ) : null}

        {items.map((button) => {
          const checked = selected !== undefined && button.value === selected;
          const isIconOnly = Boolean(button.icon);
          const accessibleLabel = button.label && isIconOnly ? button.label : undefined;

          const ctx = { button, active: checked, disabled: Boolean(button.disabled) };
          const inner: ReactNode = (
            <Pill
              className={cn(vertical && 'w-full !justify-start', fluid && 'w-full')}
              label={button.label}
              icon={button.icon}
              iconLeft={button.iconLeft}
              active={checked}
              size={size}
              variant={variant}
              browserTabBase={browserTabBase(checked)}
              orientation={vertical ? 'vertical' : 'horizontal'}
              prefix={renderPrefix?.(ctx)}
              suffix={renderSuffix?.(ctx)}
            />
          );

          const shared = {
            'data-slot': 'tab-button',
            'data-value': String(button.value),
            'data-tab-state': checked ? 'active' : 'inactive',
            'data-disabled': button.disabled ? '' : undefined,
            'aria-label': accessibleLabel,
            title: accessibleLabel,
            className: cn(
              tabShellClasses,
              tabRadiusClasses(variant, size, browserTabBase(checked)),
              vertical && 'w-full',
              fluid && 'flex-1 min-w-0',
            ),
            onClick: button.onClick,
          };

          let el: ReactNode;
          if (!button.disabled && button.route) {
            el = (
              <Link href={button.route} {...shared}>
                {inner}
              </Link>
            );
          } else if (!button.disabled && button.href) {
            el = (
              <a href={button.href} target="_blank" rel="noreferrer noopener" {...shared}>
                {inner}
              </a>
            );
          } else {
            el = (
              <button type="button" disabled={button.disabled} {...shared}>
                {inner}
              </button>
            );
          }

          return (
            <RadioGroup.Item key={String(button.value)} value={String(button.value)} disabled={button.disabled} asChild>
              {el}
            </RadioGroup.Item>
          );
        })}
      </div>
    </RadioGroup.Root>
  );
}
