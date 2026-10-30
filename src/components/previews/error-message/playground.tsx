'use client';

// ErrorMessage playground, ported from frappe-ui's ErrorMessage.playground.vue.
import { ErrorMessage } from '@/components/ErrorMessage';
import { PlaygroundFrame, type Knob } from '../playground';

const knobs: Knob[] = [
  {
    name: 'message',
    type: 'text',
    default: 'Email is required.',
  },
];

function buildCode(v: Record<string, unknown>) {
  return `<ErrorMessage message="${v.message}" />`;
}

export function ErrorMessagePlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      code={buildCode}
      previewMinHeight="80px"
      preview={(v) => <ErrorMessage message={String(v.message)} />}
    />
  );
}
