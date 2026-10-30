'use client';

import { RequiredIndicator } from '../InputLabeling/labeling';
import type { FormLabelProps } from './types';

// Ported from frappe-ui's FormLabel.vue. Label size and colour are fixed:
// text-sm, ink-gray-6.
export function FormLabel({ label, id, required }: FormLabelProps) {
  return (
    <label className="block text-sm leading-tighter text-ink-gray-6" htmlFor={id} data-slot="label">
      {label}
      <RequiredIndicator required={required} />
    </label>
  );
}
