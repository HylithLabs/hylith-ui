import type { TextInputProps } from '../TextInput';

export interface PasswordProps
  extends Omit<TextInputProps, 'type' | 'suffix' | 'value' | 'defaultValue' | 'onValueChange'> {
  /** The current password value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value on input. */
  onValueChange?: (value: string) => void;
}

export interface PasswordHandle {
  /** The native element the user types into. `null` before mount. */
  inputElement: HTMLInputElement | null;
  /** Moves focus to the password input. */
  focus: (options?: FocusOptions) => void;
}
