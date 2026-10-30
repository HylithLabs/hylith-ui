'use client';

import { ComponentPreview } from '../playground';
import { ColorField } from './stories';

export function FormLabelColorField() {
  return (
    <ComponentPreview
      code={`<FormLabel id="brand-color" label="Brand color" required />
<input id="brand-color" type="color" required value={color} onChange={...} />`}
    >
      <ColorField />
    </ComponentPreview>
  );
}
