'use client';

// FormLabel example story, ported from frappe-ui's FormLabel/stories/ColorField.vue.
import { useState } from 'react';
import { FormLabel } from '@/components/FormLabel';

export function ColorField() {
  const [color, setColor] = useState('#2563eb');
  return (
    <div className="flex flex-col gap-1.5">
      <FormLabel id="brand-color" label="Brand color" required />
      <div className="flex items-center gap-2">
        <input
          id="brand-color"
          value={color}
          onChange={(event) => setColor(event.target.value)}
          type="color"
          required
          className="h-7 w-10 cursor-pointer rounded-4 border border-outline-gray-2 bg-surface-base p-0.5"
        />
        <span className="text-base text-ink-gray-7 tabular-nums">{color}</span>
      </div>
    </div>
  );
}
