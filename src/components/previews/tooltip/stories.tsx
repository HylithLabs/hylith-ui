'use client';

import { useState } from 'react';
import { Bold, Italic, Strikethrough, Underline } from 'lucide-react';
import { Button } from '@/components/Button';
import { Tooltip, TooltipProvider } from '@/components/Tooltip';
import { KeyboardShortcut } from '@/components/KeyboardShortcut';
import { PlaygroundFrame, type Knob } from '../playground';
import { ComponentPreview } from '../playground';
import { PropsTable, type PropRow } from '../props-table';

const knobs: Knob[] = [
  { name: 'text', type: 'text', default: 'Save changes' },
  { name: 'side', type: 'tabs', default: 'top', options: ['top', 'right', 'bottom', 'left'].map((value) => ({ label: value, value })) },
  { name: 'hoverDelay', type: 'number', default: 500, min: 0, step: 100 },
  { name: 'disabled', type: 'switch', default: false },
];

export function TooltipPlayground() {
  return (
    <PlaygroundFrame
      knobs={knobs}
      previewMinHeight="160px"
      code={(v) => `<Tooltip text="${v.text}" side="${v.side}" hoverDelay={${v.hoverDelay}}${v.disabled ? ' disabled' : ''}>\n  <Button label="Hover me" />\n</Tooltip>`}
      preview={(values) => (
        <Tooltip text={String(values.text)} side={values.side as 'top'} hoverDelay={Number(values.hoverDelay)} disabled={Boolean(values.disabled)}>
          <Button label="Hover me" />
        </Tooltip>
      )}
    />
  );
}

export function TooltipGroup() {
  return (
    <TooltipProvider hoverDelay={500} skipDelay={300}>
      <div className="flex items-center gap-1">
        <Button icon={<Bold />} tooltip="Bold" label="Bold" />
        <Button icon={<Italic />} tooltip="Italic" label="Italic" />
        <Button icon={<Underline />} tooltip="Underline" label="Underline" />
        <Tooltip text="Strikethrough">
          <Button icon={<Strikethrough />} label="Strikethrough" />
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

export function TooltipShortcut() {
  return (
    <Tooltip content={<span className="flex items-center gap-2">Save <KeyboardShortcut combo="Mod+S" /></span>}>
      <Button label="Save" />
    </Tooltip>
  );
}

const props: PropRow[] = [
  { name: 'text', type: 'string', description: 'Plain tooltip text.' },
  { name: 'content', type: 'ReactNode', description: 'Rich tooltip body. Used when text is empty.' },
  { name: 'side', type: "'top' | 'right' | 'bottom' | 'left'", default: 'top', description: 'Preferred side of the trigger.' },
  { name: 'hoverDelay', type: 'number', default: '500', description: 'Delay in ms before the tooltip opens.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Renders the trigger with no tooltip.' },
  { name: 'bare', type: 'boolean', default: 'false', description: 'Drops the bubble shell.' },
];

export function TooltipApiReference() {
  return <PropsTable data={props} />;
}

export function TooltipExample() {
  return (
    <ComponentPreview code={'<Tooltip text="Save changes"><Button label="Save" /></Tooltip>'}>
      <Tooltip text="Save changes">
        <Button label="Save" />
      </Tooltip>
    </ComponentPreview>
  );
}
