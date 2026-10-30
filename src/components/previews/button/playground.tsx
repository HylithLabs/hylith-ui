'use client';

// Button playground, ported from frappe-ui's Button.playground.vue (MIT).
// Icons are lucide-react components here instead of `lucide-*` class strings.
import { Plus, ChevronRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { PlaygroundFrame, type Knob } from '../playground';
import type { Size, Theme, Variant } from '@/components/Button/types';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'Save' },
  {
    name: 'variant',
    type: 'tabs',
    default: 'subtle',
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
    default: 'gray',
    options: [
      { label: 'gray', value: 'gray' },
      { label: 'red', value: 'red' },
    ],
  },
  {
    name: 'size',
    type: 'tabs',
    default: 'sm',
    options: [
      { label: 'xs', value: 'xs' },
      { label: 'sm', value: 'sm' },
      { label: 'md', value: 'md' },
      { label: 'lg', value: 'lg' },
    ],
  },
  { name: 'iconLeft', type: 'switch', default: false, disabledWhen: (v) => Boolean(v.icon) },
  { name: 'icon', type: 'switch', default: false },
  { name: 'iconRight', type: 'switch', default: false, disabledWhen: (v) => Boolean(v.icon) },
  { name: 'disabled', type: 'switch', default: false },
  { name: 'loading', type: 'switch', default: false },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [
    `variant="${v.variant}"`,
    `theme="${v.theme}"`,
    `size="${v.size}"`,
    `label="${v.label}"`,
  ];
  if (v.icon) {
    attrs.push(`icon={<Plus />}`);
  } else {
    if (v.iconLeft) attrs.push(`iconLeft={<Plus />}`);
    if (v.iconRight) attrs.push(`iconRight={<ChevronRight />}`);
  }
  if (v.disabled) attrs.push('disabled');
  if (v.loading) attrs.push('loading');
  return ['<Button', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function ButtonPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      preview={(v) => (
        <Button
          theme={v.theme as Theme}
          variant={v.variant as Variant}
          size={v.size as Size}
          label={v.label as string}
          iconLeft={!v.icon && v.iconLeft ? <Plus /> : undefined}
          icon={v.icon ? <Plus /> : undefined}
          iconRight={!v.icon && v.iconRight ? <ChevronRight /> : undefined}
          loading={Boolean(v.loading)}
          disabled={Boolean(v.disabled)}
        />
      )}
    />
  );
}
