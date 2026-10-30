'use client';

import { useState } from 'react';
import typography from '@/tokens/tokens/typography.js';
import { TabButtons } from './tab-buttons';

// One weight drives the whole page. Ported from frappe-ui's docs
// TypographyPage (MIT).

type SizeMeta = { lineHeight?: string; letterSpacing?: string; fontWeight?: number };
type SizeEntry = [string, SizeMeta];
type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type TrackGroup = 'text' | 'paragraph';

const TEXT_KEYS = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl'];
const DISPLAY_KEYS = ['4xl', '5xl', '6xl', '7xl', '8xl', '9xl', '10xl', '11xl', '12xl'];
const PARAGRAPH_KEYS = ['xs', 'sm', 'base', 'lg', 'xl'];

const fontSizes = typography.fontSize as Record<string, SizeEntry>;
const tracking = typography.tracking as Record<
  TrackGroup,
  Record<string, Record<string, string>>
>;
const paragraphMeta = typography.paragraph as Record<
  string,
  { lineHeight?: string; letterSpacing?: string }
>;
const family = (typography.fontFamily as Record<string, string>).text || 'Inter';

// Figma stores line-height as px or a unitless ratio; normalize to a ratio.
function lineHeightRatio(size: string, lineHeight?: string): string | undefined {
  if (!lineHeight) return undefined;
  if (!lineHeight.endsWith('px')) return lineHeight.replace(/\.?0+$/, '');
  const sizePx = parseFloat(size);
  const lhPx = parseFloat(lineHeight);
  if (!sizePx || !lhPx) return undefined;
  return (lhPx / sizePx).toFixed(2).replace(/\.?0+$/, '');
}

const sample = 'The quick brown fox jumps over the lazy dog';
const displaySample = 'Build something great';
const paragraphSample =
  'Hylith UI uses one type scale across every screen, so the same sizes work in dense tables and on a marketing page without extra CSS.';

const weightButtons: { label: string; value: Weight }[] = [
  { label: 'Regular (420)', value: 'regular' },
  { label: 'Medium (500)', value: 'medium' },
  { label: 'Semibold (600)', value: 'semibold' },
  { label: 'Bold (700)', value: 'bold' },
];

export function TypographyPreview() {
  const [weight, setWeight] = useState<Weight>('regular');

  // Resolve the real token class for the current weight, so the sample carries
  // the exact utility. Missing pairings fall back to the bare regular token.
  const tokenClass = (prefix: string, group: TrackGroup, size: string) => {
    if (weight === 'regular') return `${prefix}${size}`;
    const byWeight = tracking[group]?.[size];
    return byWeight && weight in byWeight ? `${prefix}${size}-${weight}` : `${prefix}${size}`;
  };

  const entry = (key: string) => {
    const v = fontSizes[key];
    if (!v) return null;
    const [size, meta] = v;
    return { name: key, size, lhRatio: lineHeightRatio(size, meta?.lineHeight) };
  };

  const text = TEXT_KEYS.map(entry).filter(Boolean) as NonNullable<ReturnType<typeof entry>>[];
  const display = DISPLAY_KEYS.map(entry).filter(Boolean) as NonNullable<ReturnType<typeof entry>>[];
  const paragraph = PARAGRAPH_KEYS.map((key) => {
    const base = fontSizes[key];
    const p = paragraphMeta[key];
    if (!base || !p) return null;
    return { name: key, size: base[0], lhRatio: lineHeightRatio(base[0], p.lineHeight) };
  }).filter(Boolean) as { name: string; size: string; lhRatio?: string }[];

  const Row = ({
    cls,
    size,
    lhRatio,
    children,
    className,
    align = 'items-center',
  }: {
    cls: string;
    size: string;
    lhRatio?: string;
    children: string;
    className: string;
    align?: string;
  }) => (
    <div className={`flex gap-6 ${align}`}>
      <div className="grid w-44 shrink-0 gap-0.5">
        <span className="font-mono text-sm text-ink-gray-8">{cls}</span>
        <span className="font-mono text-2xs text-ink-gray-5">
          {size}
          {lhRatio ? ` · ${lhRatio}` : ''}
        </span>
      </div>
      <div className={className}>{children}</div>
    </div>
  );

  return (
    <div className="not-prose my-8 grid gap-14">
      <header className="grid gap-6">
        <div className="grid gap-3 rounded-7 border border-outline-gray-2 bg-surface-gray-1 px-6 py-5">
          <span className="text-xl font-semibold text-ink-gray-8">{family}</span>
          <div className="text-3xl leading-tight text-ink-gray-8">AaBbCcDdEe 0123456789</div>
        </div>
        <TabButtons value={weight} onChange={setWeight} options={weightButtons} />
      </header>

      <section className="grid gap-5">
        <div className="grid gap-1">
          <span className="text-base font-medium text-ink-gray-8">Text sizes</span>
          <p className="text-p-sm text-ink-gray-5">
            For labels, controls, table cells and body text.
          </p>
        </div>
        <div className="grid divide-y divide-outline-gray-1 border-y border-outline-gray-1">
          {text.map((item) => (
            <div key={item.name} className="py-4">
              <Row
                cls={tokenClass('text-', 'text', item.name)}
                size={item.size}
                lhRatio={item.lhRatio}
                className={`min-w-0 flex-1 truncate text-ink-gray-8 ${tokenClass('text-', 'text', item.name)}`}
              >
                {sample}
              </Row>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5">
        <div className="grid gap-1">
          <span className="text-base font-medium text-ink-gray-8">Display sizes</span>
          <p className="text-p-sm text-ink-gray-5">For headings and landing pages.</p>
        </div>
        <div className="grid divide-y divide-outline-gray-1 border-y border-outline-gray-1">
          {display.map((item) => (
            <div key={item.name} className="overflow-hidden py-6">
              <Row
                cls={tokenClass('text-', 'text', item.name)}
                size={item.size}
                lhRatio={item.lhRatio}
                className={`min-w-0 flex-1 truncate whitespace-nowrap leading-tight text-ink-gray-8 ${tokenClass('text-', 'text', item.name)}`}
              >
                {displaySample}
              </Row>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5">
        <div className="grid gap-1">
          <span className="text-base font-medium text-ink-gray-8">Paragraphs</span>
          <p className="text-p-sm text-ink-gray-5">For text that runs over several lines.</p>
        </div>
        <div className="grid divide-y divide-outline-gray-1 border-y border-outline-gray-1">
          {paragraph.map((item) => (
            <div key={item.name} className="py-5">
              <Row
                cls={tokenClass('text-p-', 'paragraph', item.name)}
                size={item.size}
                lhRatio={item.lhRatio}
                align="items-start"
                className={`min-w-0 max-w-xl flex-1 text-ink-gray-7 ${tokenClass('text-p-', 'paragraph', item.name)}`}
              >
                {paragraphSample}
              </Row>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
