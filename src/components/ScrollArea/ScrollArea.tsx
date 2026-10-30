'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from 'react';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';
import { cn } from '@/lib/cn';
import type { ScrollAreaHandle, ScrollAreaProps } from './types';

// Ported from frappe-ui's ScrollArea.vue + ScrollBar.vue.

function ScrollBar({
  orientation,
  scrollHideDelay,
  rootRef,
  viewportRef,
}: {
  orientation: 'vertical' | 'horizontal';
  scrollHideDelay: number;
  rootRef: RefObject<HTMLDivElement | null>;
  viewportRef: RefObject<HTMLDivElement | null>;
}) {
  const [visible, setVisible] = useState(false);
  const pointerDown = useRef(false);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    if (!root) return;

    function clearIdle() {
      if (!idle.current) return;
      clearTimeout(idle.current);
      idle.current = undefined;
    }
    function scheduleHide() {
      clearIdle();
      idle.current = setTimeout(() => {
        setVisible(false);
        idle.current = undefined;
      }, scrollHideDelay);
    }
    function showThumb() {
      setVisible(true);
      if (!pointerDown.current) scheduleHide();
    }
    function hideThumb() {
      if (pointerDown.current) return;
      clearIdle();
      setVisible(false);
    }
    function handlePointerDown() {
      pointerDown.current = true;
      clearIdle();
      setVisible(true);
    }
    function handlePointerUp() {
      if (!pointerDown.current) return;
      pointerDown.current = false;
      scheduleHide();
    }

    root.addEventListener('pointerenter', showThumb);
    root.addEventListener('pointermove', showThumb);
    root.addEventListener('pointerdown', handlePointerDown);
    root.addEventListener('pointerleave', hideThumb);
    viewport?.addEventListener('scroll', showThumb);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      clearIdle();
      root.removeEventListener('pointerenter', showThumb);
      root.removeEventListener('pointermove', showThumb);
      root.removeEventListener('pointerdown', handlePointerDown);
      root.removeEventListener('pointerleave', hideThumb);
      viewport?.removeEventListener('scroll', showThumb);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [rootRef, viewportRef, scrollHideDelay]);

  return (
    <ScrollAreaPrimitive.Scrollbar
      orientation={orientation}
      data-slot="scroll-area-scrollbar"
      className="pointer-events-none z-20 flex touch-none select-none bg-transparent p-0.5 transition-colors duration-150 ease-out data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:w-2.5"
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 rounded-6 bg-gray-400 transition-opacity duration-150 ease-out before:absolute before:left-1/2 before:top-1/2 before:h-full before:w-full before:-translate-x-1/2 before:-translate-y-1/2 before:content-[''] dark:bg-gray-700",
          visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
          orientation === 'horizontal' ? 'before:min-w-[44px]' : 'before:min-h-[44px]',
        )}
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export const ScrollArea = forwardRef<ScrollAreaHandle, ScrollAreaProps>(function ScrollArea(
  { orientation = 'vertical', scrollHideDelay = 600, viewportClass, className, children },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    get viewportElement() {
      return viewportRef.current;
    },
  }));

  return (
    <ScrollAreaPrimitive.Root
      ref={rootRef}
      data-slot="scroll-area"
      className={cn('relative overflow-hidden', className)}
    >
      <ScrollAreaPrimitive.Viewport
        ref={viewportRef}
        data-slot="scroll-area-viewport"
        className={cn('h-full w-full', viewportClass)}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {orientation !== 'horizontal' && (
        <ScrollBar orientation="vertical" scrollHideDelay={scrollHideDelay} rootRef={rootRef} viewportRef={viewportRef} />
      )}
      {(orientation === 'horizontal' || orientation === 'both') && (
        <ScrollBar orientation="horizontal" scrollHideDelay={scrollHideDelay} rootRef={rootRef} viewportRef={viewportRef} />
      )}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
});
