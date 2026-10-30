'use client';

import { useState } from 'react';
import { Badge } from '@/components/Badge';
import { Slider } from '@/components/Slider';

export function Range() {
  const [value, setValue] = useState([20, 80]);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Slider value={value} onValueChange={setValue} label="Price range" />
      <Badge className="w-fit !rounded-1">{value.join(' – ')}</Badge>
    </div>
  );
}

export function NegativeValues() {
  const [exposure, setExposure] = useState([-20]);
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Slider value={exposure} onValueChange={setExposure} label="Exposure" min={-100} max={100} />
      <span className="text-sm text-ink-gray-5 tabular-nums">
        {exposure[0] > 0 ? '+' : ''}
        {exposure[0]}
      </span>
    </div>
  );
}

export function ValueCommit() {
  const [brightness, setBrightness] = useState([60]);
  const [saved, setSaved] = useState<number | null>(null);
  const [saves, setSaves] = useState(0);
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Slider
        value={brightness}
        onValueChange={setBrightness}
        label="Screen brightness"
        onValueCommit={([next]) => {
          setSaved(next);
          setSaves((n) => n + 1);
        }}
      />
      <p className="text-p-sm text-ink-gray-5">
        Showing {brightness[0]}.{' '}
        {saved !== null ? `Saved ${saved} (${saves} ${saves === 1 ? 'save' : 'saves'}).` : 'Not saved yet.'}
      </p>
    </div>
  );
}
