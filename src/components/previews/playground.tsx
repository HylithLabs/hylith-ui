'use client';

// Docs playground + example-preview chrome, ported from frappe-ui's vitepress
// PlaygroundFrame/ComponentPreview (MIT). Not part of the component library —
// it is the documentation harness that renders live examples with their code.

import { type ReactNode, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';
import { TabButtons } from '@/components/TabButtons';
import { Switch } from '@/components/Switch';
import { TextInput } from '@/components/TextInput';

export type KnobOption = { label: string; value: string };
type VisibleWhen = (values: Record<string, unknown>) => boolean;

export type Knob =
  | { name: string; type: 'text'; default: string; visibleWhen?: VisibleWhen }
  | { name: string; type: 'number'; default: number; min?: number; max?: number; step?: number; visibleWhen?: VisibleWhen }
  | { name: string; type: 'tabs'; options: KnobOption[]; default: string; visibleWhen?: VisibleWhen }
  | { name: string; type: 'switch'; default: boolean; disabledWhen?: (v: Record<string, unknown>) => boolean };

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      title={copied ? 'Copied' : 'Copy code'}
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      className="absolute right-2 top-2 grid size-7 place-items-center rounded-4 text-ink-gray-6 hover:bg-surface-gray-3 hover:text-ink-gray-8"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  );
}

function CodePanel({ code }: { code: string }) {
  return (
    <div className="relative bg-surface-gray-2">
      <pre className="overflow-auto p-4 text-xs leading-relaxed text-ink-gray-8">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}

// A single live example with a "View Code" reveal (frappe's ComponentPreview).
export function ComponentPreview({
  code,
  minHeight = '160px',
  children,
}: {
  code: string;
  minHeight?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="not-prose my-4 overflow-hidden rounded-7 border border-outline-gray-1">
      <div
        className="dot-grid flex min-w-0 items-center justify-center overflow-auto bg-surface-base p-8"
        style={{ minHeight }}
      >
        {children}
      </div>
      <div className="border-t border-outline-gray-1">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-center bg-surface-base py-2.5 text-sm font-medium text-ink-gray-6 hover:text-ink-gray-8"
        >
          {open ? 'Hide Code' : 'View Code'}
        </button>
        {open && <CodePanel code={code} />}
      </div>
    </div>
  );
}

// The interactive knobs playground (frappe's PlaygroundFrame).
export function PlaygroundFrame({
  knobs,
  code,
  preview,
  previewMinHeight = '200px',
}: {
  knobs: Knob[];
  code: (values: Record<string, unknown>) => string;
  preview: (values: Record<string, unknown>) => ReactNode;
  previewMinHeight?: string;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(
    Object.fromEntries(knobs.map((k) => [k.name, k.default])),
  );
  const set = (name: string, value: unknown) =>
    setValues((v) => ({ ...v, [name]: value }));

  const rowKnobs = knobs.filter(
    (k) => k.type !== 'switch' && (k.visibleWhen?.(values) ?? true),
  );
  const switchKnobs = knobs.filter((k) => k.type === 'switch') as Extract<
    Knob,
    { type: 'switch' }
  >[];

  const generated = code(values);

  return (
    <div className="not-prose my-6">
      <div className="divide-y divide-outline-gray-1 overflow-hidden rounded-7 border border-outline-gray-1">
        <div className="grid divide-y divide-outline-gray-1 lg:grid-cols-[minmax(0,1fr)_17rem] lg:divide-x lg:divide-y-0">
          <div
            className="dot-grid flex min-w-0 items-center justify-center overflow-auto bg-surface-base p-8"
            style={{ minHeight: previewMinHeight }}
          >
            {preview(values)}
          </div>

          <div className="flex flex-col gap-4 bg-surface-base p-4">
            {rowKnobs.map((knob) => (
              <div key={knob.name} className="flex flex-col gap-1.5">
                <span className="font-mono text-[13px] text-ink-gray-6">{knob.name}</span>
                {knob.type === 'text' ? (
                  <TextInput
                    aria-label={knob.name}
                    variant="outline"
                    value={String(values[knob.name] ?? '')}
                    onValueChange={(v) => set(knob.name, v)}
                  />
                ) : knob.type === 'number' ? (
                  <TextInput
                    aria-label={knob.name}
                    type="number"
                    variant="outline"
                    min={knob.min}
                    max={knob.max}
                    step={knob.step}
                    value={String(values[knob.name] ?? '')}
                    onValueChange={(v) => set(knob.name, v === '' ? null : Number(v))}
                  />
                ) : (
                  <TabButtons
                    value={String(values[knob.name])}
                    onValueChange={(v) => set(knob.name, v)}
                    options={knob.options.map((o) => ({ label: o.label, value: o.value }))}
                    fluid
                  />
                )}
              </div>
            ))}

            {switchKnobs.length > 0 && (
              <div className="flex flex-col gap-2.5 border-t border-outline-gray-1 pt-4">
                {switchKnobs.map((knob) => {
                  const disabled = knob.disabledWhen?.(values) ?? false;
                  return (
                    <label
                      key={knob.name}
                      className={cn(
                        'flex items-center justify-between gap-4',
                        disabled ? 'opacity-60' : 'cursor-pointer',
                      )}
                    >
                      <span className="font-mono text-[13px] text-ink-gray-6">{knob.name}</span>
                      <Switch
                        aria-label={knob.name}
                        checked={Boolean(values[knob.name])}
                        disabled={disabled}
                        onCheckedChange={(v) => set(knob.name, v)}
                      />
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <CodePanel code={generated} />
      </div>
    </div>
  );
}
