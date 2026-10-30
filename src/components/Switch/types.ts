import type { ReactNode } from 'react';
import type { InputLabelingProps, ToggleSize } from '../InputLabeling/labeling';

export type SwitchSize = ToggleSize;

export interface SwitchProps extends InputLabelingProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Size of the switch control. */
  size?: SwitchSize;
  /** Position of the control relative to the label. Defaults to `end`. */
  controlPosition?: 'start' | 'end';
  /** Optional icon rendered alongside the label. */
  icon?: ReactNode;
  className?: string;
  'aria-label'?: string;
}
