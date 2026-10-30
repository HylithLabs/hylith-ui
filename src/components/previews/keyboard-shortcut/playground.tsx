'use client';

// KeyboardShortcut playground, ported from frappe-ui's KeyboardShortcut.playground.vue.
import { KeyboardShortcut } from '@/components/KeyboardShortcut';
import { PlaygroundFrame, type Knob } from '../playground';

const knobs: Knob[] = [
  {
    name: 'combo',
    type: 'tabs',
    options: [
      'Mod+K',
      'Mod+Shift+P',
      'Ctrl+K',
      'Shift+Enter',
      'Alt+ArrowUp',
      'Mod+Backspace',
      'Mod+Slash',
      'Escape',
    ].map((combo) => ({ label: combo, value: combo })),
    default: 'Mod+K',
  },
  { name: 'bg', type: 'switch', default: false },
  { name: 'useIcons', type: 'switch', default: true },
];

function buildCode(v: Record<string, unknown>) {
  const attrs = [`combo="${v.combo}"`];
  if (v.bg) attrs.push('bg');
  if (!v.useIcons) attrs.push('useIcons={false}');
  return ['<KeyboardShortcut', ...attrs.map((a) => '  ' + a), '/>'].join('\n');
}

export function KeyboardShortcutPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="80px"
      preview={(v) => (
        <KeyboardShortcut combo={String(v.combo)} bg={Boolean(v.bg)} useIcons={Boolean(v.useIcons)} />
      )}
    />
  );
}
