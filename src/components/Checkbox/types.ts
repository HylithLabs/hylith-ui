import type { InputLabelingProps, ToggleSize } from '../InputLabeling/labeling';

export interface CheckboxProps extends InputLabelingProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Controls the size of the checkbox. */
  size?: ToggleSize;
  /** Wraps the control and label in a clickable surface with hover/active/focus. */
  padded?: boolean;
  /** Disables the checkbox interaction. */
  disabled?: boolean;
  /** Renders the mixed "—" state (visual only). */
  indeterminate?: boolean;
  className?: string;
  'aria-label'?: string;
}
