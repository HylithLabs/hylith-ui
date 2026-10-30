'use client';

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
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
import { TabsContext, type TabItem, type TabsProps } from './types';

// Ported from frappe-ui's Tabs family (Tabs/TabList/TabTrigger/TabPanel). reka
// Tabs* -> @radix-ui/react-tabs; the sliding indicator is measured from the
// active trigger (as in TabButtons). Vue-router route mode is not ported.

const ACTIVE_TRIGGER = '[data-slot="tab-trigger"][data-tab-state="active"]';
type Rect = { x: number; y: number; w: number; h: number };

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  vertical = false,
  tabs,
  renderPanel,
  variant = 'underline',
  size = 'sm',
  edge = 'start',
  className,
  children,
}: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? tabs?.[0]?.value);
  const selected = value !== undefined ? value : internal;
  const orientation = vertical ? 'vertical' : 'horizontal';

  const handle = (raw: string) => {
    const next = tabs?.find((t) => String(t.value) === raw)?.value ?? raw;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ value: selected, variant, size, edge, orientation }}>
      <TabsPrimitive.Root
        value={selected !== undefined ? String(selected) : undefined}
        onValueChange={handle}
        orientation={orientation}
        className={cn(tabs && 'flex', tabs && vertical ? 'flex-row' : tabs ? 'flex-col' : undefined, className)}
      >
        {tabs ? (
          <>
            <TabList>
              {tabs.map((t) => (
                <TabTrigger key={String(t.value)} value={t.value} label={t.label} icon={t.icon} iconLeft={t.iconLeft} disabled={t.disabled} />
              ))}
            </TabList>
            {renderPanel && tabs.map((t) => <TabPanel key={String(t.value)} value={t.value}>{renderPanel(t)}</TabPanel>)}
          </>
        ) : (
          children
        )}
      </TabsPrimitive.Root>
    </TabsContext.Provider>
  );
}

export function TabList({ children, className }: { children: ReactNode; className?: string }) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('[hylith-ui] <TabList> must be used inside <Tabs>.');
  const { variant, size, edge, orientation, value } = ctx;
  const vertical = orientation === 'vertical';

  const pillTrack = variant === 'subtle' || variant === 'ghost';
  const underlineTrack = variant === 'underline';
  const browserTrack = variant === 'browser-tab';
  const hasIndicator = pillTrack || underlineTrack || browserTrack;

  const ref = useRef<HTMLDivElement | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [animated, setAnimated] = useState(false);

  const measure = useCallback(() => {
    const track = ref.current;
    if (!track || !hasIndicator) return setRect(null);
    const active = track.querySelector<HTMLElement>(ACTIVE_TRIGGER);
    if (!active) return setRect(null);
    const tr = track.getBoundingClientRect();
    const r = active.getBoundingClientRect();
    const s = getComputedStyle(track);
    const bl = parseFloat(s.borderLeftWidth) || 0;
    const bt = parseFloat(s.borderTopWidth) || 0;
    const x = r.left - tr.left - bl;
    const y = r.top - tr.top - bt;
    if (underlineTrack) {
      if (vertical) setRect({ x: tr.width - bl - (parseFloat(s.borderRightWidth) || 0), y, w: 1, h: r.height });
      else setRect({ x, y: tr.height - bt - (parseFloat(s.borderBottomWidth) || 0), w: r.width, h: 1 });
      return;
    }
    setRect({ x, y, w: r.width, h: r.height });
  }, [hasIndicator, underlineTrack, vertical]);

  useEffect(() => { measure(); }, [measure, value, variant, size, vertical]);
  useEffect(() => {
    const track = ref.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimated(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  const browserBase: BrowserTabBase = vertical ? edge : 'default';
  const indicatorClasses = cn(
    'pointer-events-none absolute left-0 top-0 motion-reduce:transition-none',
    animated && `transition-[width,height,transform] ${tabIndicatorMotionClasses}`,
    underlineTrack
      ? 'bg-[var(--outline-gray-8)]'
      : browserTrack
        ? cn('-z-10', tabRadiusClasses('browser-tab', size, browserBase), browserTabCardClasses(browserBase))
        : cn('-z-10', ...tabIndicatorSurfaceClasses(variant, size)),
  );
  const indicatorStyle: CSSProperties = rect ? { width: `${rect.w}px`, height: `${rect.h}px`, transform: `translate(${rect.x}px, ${rect.y}px)` } : { display: 'none' };

  const indicator = <div data-slot="tab-indicator" className={indicatorClasses} style={indicatorStyle} />;

  return (
    <TabsPrimitive.List
      ref={ref}
      data-slot="tab-list"
      className={cn(
        pillTrack ? 'relative isolate inline-flex shrink-0 self-start' : browserTrack ? 'relative isolate flex' : 'relative flex',
        vertical ? 'flex-col' : 'items-center',
        ...tabTrackClasses({ variant, size, orientation, edge }),
        className,
      )}
    >
      {pillTrack ? (
        <div aria-hidden="true" className={cn(...tabIndicatorClipClasses(variant, size))}>{indicator}</div>
      ) : hasIndicator ? (
        indicator
      ) : null}
      {children}
    </TabsPrimitive.List>
  );
}

export function TabTrigger({ value, label, icon, iconLeft, disabled }: TabItem) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('[hylith-ui] <TabTrigger> must be used inside <Tabs>.');
  const { variant, size, edge, orientation, value: selected } = ctx;
  const active = selected === value;
  const vertical = orientation === 'vertical';
  const browserBase: BrowserTabBase = variant !== 'browser-tab' ? 'none' : !vertical ? 'default' : active ? edge : 'default';

  return (
    <TabsPrimitive.Trigger value={String(value)} disabled={disabled} asChild>
      <button
        type="button"
        data-slot="tab-trigger"
        data-tab-state={active ? 'active' : 'inactive'}
        className={cn(tabShellClasses, tabRadiusClasses(variant, size, browserBase), vertical && 'w-full')}
      >
        <Pill
          className={vertical ? 'w-full !justify-start' : ''}
          label={label}
          icon={icon}
          iconLeft={iconLeft}
          active={active}
          variant={variant}
          size={size}
          browserTabBase={browserBase}
          orientation={orientation}
        />
      </button>
    </TabsPrimitive.Trigger>
  );
}

export function TabPanel({ value, children, className }: { value: TabItem['value']; children: ReactNode; className?: string }) {
  return (
    <TabsPrimitive.Content value={String(value)} data-slot="tab-panel" className={className}>
      {children}
    </TabsPrimitive.Content>
  );
}
