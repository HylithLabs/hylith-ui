'use client';

// Avatar playground, ported from frappe-ui's Avatar.playground.vue.
import { Avatar } from '@/components/Avatar';
import { PlaygroundFrame, type Knob } from '../playground';
import type { AvatarSize, AvatarTheme } from '@/components/Avatar/types';

const knobs: Knob[] = [
  { name: 'label', type: 'text', default: 'John Doe' },
  { name: 'image', type: 'text', default: '' },
  { name: 'size', type: 'tabs', default: 'md', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].map((v) => ({ label: v, value: v })) },
  { name: 'shape', type: 'tabs', default: 'circle', options: [{ label: 'circle', value: 'circle' }, { label: 'square', value: 'square' }] },
  { name: 'theme', type: 'tabs', default: 'gray', options: ['gray', 'blue', 'green', 'amber', 'red', 'violet'].map((v) => ({ label: v, value: v })) },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [`label="${v.label}"`];
  if (v.image) attrs.push(`image="${v.image}"`);
  if (v.size !== 'md') attrs.push(`size="${v.size}"`);
  if (v.shape !== 'circle') attrs.push(`shape="${v.shape}"`);
  if (v.theme !== 'gray') attrs.push(`theme="${v.theme}"`);
  return ['<Avatar', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function AvatarPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="120px"
      preview={(v) => (
        <Avatar
          label={v.label as string}
          image={(v.image as string) || undefined}
          size={v.size as AvatarSize}
          shape={v.shape as 'circle' | 'square'}
          theme={v.theme as AvatarTheme}
        />
      )}
    />
  );
}
