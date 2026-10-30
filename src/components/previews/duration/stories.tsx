'use client';

import { useState } from 'react';
import { Button } from '@/components/Button';
import { Duration, formatDuration } from '@/components/Duration';

export function RealWorld() {
  const [entries, setEntries] = useState([
    { label: 'Discovery call', seconds: 2700 },
    { label: 'Proposal draft', seconds: 5445 },
  ]);
  const [draft, setDraft] = useState<number | null>(null);
  const total = entries.reduce((sum, entry) => sum + entry.seconds, 0);

  return (
    <div className="flex w-80 flex-col gap-4">
      <div className="flex flex-col gap-2">
        {entries.map((entry, index) => (
          <div key={index} className="flex items-center justify-between text-base text-ink-gray-7">
            <span>{entry.label}</span>
            <span className="text-ink-gray-9">{formatDuration(entry.seconds)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-2">
        <Duration value={draft} onValueChange={setDraft} label="Log time" placeholder="e.g. 45m" />
        <Button
          label="Log time"
          onClick={() => {
            if (!draft) return;
            setEntries((list) => [...list, { label: 'Follow-up', seconds: draft }]);
            setDraft(null);
          }}
        />
      </div>
      <div className="flex items-center justify-between border-t border-outline-gray-1 pt-3 text-base font-medium text-ink-gray-9">
        <span>Total logged</span>
        <span>{formatDuration(total, 'long')}</span>
      </div>
    </div>
  );
}

export function SlaPolicy() {
  const [firstResponse, setFirstResponse] = useState<number | null>(4 * 3600);
  const [resolution, setResolution] = useState<number | null>(24 * 3600);
  return (
    <div className="flex w-full max-w-md flex-col divide-y divide-outline-gray-1">
      <div className="flex items-center justify-between gap-6 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-base font-medium text-ink-gray-8">First response</span>
          <span className="text-p-sm text-ink-gray-5">Reply to a new ticket within</span>
        </div>
        <Duration value={firstResponse} onValueChange={setFirstResponse} format="long" className="w-44" />
      </div>
      <div className="flex items-center justify-between gap-6 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-base font-medium text-ink-gray-8">Resolution</span>
          <span className="text-p-sm text-ink-gray-5">Close the ticket within</span>
        </div>
        <Duration value={resolution} onValueChange={setResolution} format="long" className="w-44" />
      </div>
    </div>
  );
}
