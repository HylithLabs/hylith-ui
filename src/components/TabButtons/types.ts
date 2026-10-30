import type { ReactNode } from 'react';
import type { TabsEdge, TabsSize, TabsVariant, TabValue } from '../shared/tabs/types';

export type TabButtonValue = TabValue;

export interface TabButton {
  value: TabButtonValue;
  label: string;
  /** Icon-only tab; `label` becomes accessibility text. */
  icon?: ReactNode;
  /** Leading accent icon, rendered next to the visible label. */
  iconLeft?: ReactNode;
  disabled?: boolean;
  /** Renders the tab as a Next.js link to the given target. */
  route?: string;
  /** Renders the tab as an `<a href>`, opens in a new tab. */
  href?: string;
  onClick?: (event: React.MouseEvent) => void;
}

export interface TabButtonsProps {
  /** List of options to render. */
  options?: TabButton[];
  /** Controlled selected value. */
  value?: TabButtonValue;
  /** Initial value when uncontrolled. */
  defaultValue?: TabButtonValue;
  /** Fired when the selection changes. */
  onValueChange?: (value: TabButtonValue) => void;
  /** Visual variant, shared with the Tabs family. */
  variant?: TabsVariant;
  size?: TabsSize;
  vertical?: boolean;
  /** browser-tab + vertical only: the edge the tabs attach to. */
  edge?: TabsEdge;
  /** Buttons stretch to fill the container width. */
  fluid?: boolean;
  className?: string;
  /** Content before each tab's label. Receives the tab context. */
  renderPrefix?: (ctx: { button: TabButton; active: boolean; disabled: boolean }) => ReactNode;
  /** Content after each tab's label. Receives the tab context. */
  renderSuffix?: (ctx: { button: TabButton; active: boolean; disabled: boolean }) => ReactNode;
}
