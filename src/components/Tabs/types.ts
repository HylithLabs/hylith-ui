import { createContext } from 'react';
import type { ReactNode } from 'react';
import type { TabsEdge, TabsSize, TabsVariant, TabValue } from '../shared/tabs/types';

export type { TabsEdge, TabsSize, TabsVariant, TabValue };

export interface TabItem {
  value: TabValue;
  label?: string;
  icon?: ReactNode;
  iconLeft?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  value?: TabValue;
  defaultValue?: TabValue;
  onValueChange?: (value: TabValue) => void;
  vertical?: boolean;
  /** Shorthand mode: generates TabList triggers (and panels via renderPanel). */
  tabs?: TabItem[];
  /** Shorthand mode: panel body for the selected tab. */
  renderPanel?: (tab: TabItem) => ReactNode;
  variant?: TabsVariant;
  size?: TabsSize;
  edge?: TabsEdge;
  className?: string;
  children?: ReactNode;
}

export interface TabsContextValue {
  value: TabValue | undefined;
  variant: TabsVariant;
  size: TabsSize;
  edge: TabsEdge;
  orientation: 'horizontal' | 'vertical';
}

export const TabsContext = createContext<TabsContextValue | null>(null);
