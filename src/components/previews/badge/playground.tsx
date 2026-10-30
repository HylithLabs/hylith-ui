'use client';

// Badge playground, ported from frappe-ui's Badge.playground.vue. Icons are
// lucide-react components here instead of `lucide-*` class strings.
import { Check, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { PlaygroundFrame, type Knob } from '../playground';
import type { BadgeProps } from '@/components/Badge/types';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Gamma' },
  {
    name: 'variant',
    type: 'tabs',
    default: 'solid',
    options: [
      { label: 'solid', value: 'solid' },
      { label: 'subtle', value: 'subtle' },
      { label: 'outline', value: 'outline' },
      { label: 'ghost', value: 'ghost' },
    ],
  },
  {
    name: 'theme',
    type: 'tabs',
    default: 'green',
    // Trimmed to four so the labels don't truncate in the narrow knob column
    // (Badge itself still supports amber and violet — see the API reference).
    options: [
      { label: 'gray', value: 'gray' },
      { label: 'blue', value: 'blue' },
      { label: 'green', value: 'green' },
      { label: 'red', value: 'red' },
    ],
  },
  {
    name: 'size',
    type: 'tabs',
    default: 'lg',
    options: [
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
      { label: 'lg', value: 'lg' },
    ],
  },
  { name: 'prefix', type: 'switch', default: true },
  { name: 'suffix', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [`variant="${v.variant}"`, `theme="${v.theme}"`, `size="${v.size}"`];
  if (v.prefix) attrs.push(`prefix={<Check />}`);
  if (v.suffix) attrs.push(`suffix={<ChevronDown />}`);
  return ['<Badge', ...attrs.map((a) => '  ' + a), `>`, `  ${v.label}`, '</Badge>'].join('\n');
}

export function BadgePlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      preview={(v) => (
        <Badge
          theme={v.theme as BadgeProps['theme']}
          variant={v.variant as BadgeProps['variant']}
          size={v.size as BadgeProps['size']}
          prefix={v.prefix ? <Check /> : undefined}
          suffix={v.suffix ? <ChevronDown /> : undefined}
        >
          {String(v.label)}
        </Badge>
      )}
    />
  );
}
