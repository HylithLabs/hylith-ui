'use client';

import { ComponentPreview } from '../playground';
import { DeleteRow, PaletteFooter, SearchTrigger } from './stories';

export function KeyboardShortcutSearchTrigger() {
  return (
    <ComponentPreview code={`<KeyboardShortcut combo="Mod+K" />`}>
      <SearchTrigger />
    </ComponentPreview>
  );
}

export function KeyboardShortcutPaletteFooter() {
  return (
    <ComponentPreview code={`<KeyboardShortcut combo="ArrowUp" altCombos={['ArrowDown']} bg />`}>
      <PaletteFooter />
    </ComponentPreview>
  );
}

export function KeyboardShortcutDeleteRow() {
  return (
    <ComponentPreview code={`<KeyboardShortcut combo="Mod+Backspace" altCombos={['Delete']} />`}>
      <DeleteRow />
    </ComponentPreview>
  );
}
