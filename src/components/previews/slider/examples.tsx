'use client';

import { ComponentPreview } from '../playground';
import { NegativeValues, Range, ValueCommit } from './stories';

export function SliderRange() {
  return (
    <ComponentPreview code={`<Slider value={value} onValueChange={setValue} label="Price range" />`}>
      <Range />
    </ComponentPreview>
  );
}

export function SliderNegativeValues() {
  return (
    <ComponentPreview code={`<Slider value={exposure} onValueChange={setExposure} label="Exposure" min={-100} max={100} />`}>
      <NegativeValues />
    </ComponentPreview>
  );
}

export function SliderValueCommit() {
  return (
    <ComponentPreview code={`<Slider value={brightness} onValueChange={setBrightness} onValueCommit={save} label="Screen brightness" />`}>
      <ValueCommit />
    </ComponentPreview>
  );
}
