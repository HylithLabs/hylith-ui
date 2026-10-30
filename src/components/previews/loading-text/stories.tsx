'use client';

// LoadingText example stories, ported from frappe-ui's LoadingText/stories/*.vue.
import { useState } from 'react';
import { Button } from '@/components/Button';
import { LoadingText } from '@/components/LoadingText';
import { TextInput } from '@/components/TextInput';

export function ActivityFeed() {
  return (
    <div className="w-80 rounded-6 border border-outline-gray-1 bg-surface-base">
      <div className="border-b border-outline-gray-1 px-4 py-3">
        <div className="text-base-medium text-ink-gray-8">Activity</div>
      </div>
      <div className="px-4 py-6">
        <LoadingText text="Loading activity..." />
      </div>
    </div>
  );
}

export function Autosave() {
  const [title, setTitle] = useState('Quarterly planning notes');
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  }

  return (
    <div className="w-80 space-y-3">
      <TextInput value={title} onValueChange={setTitle} label="Title" />
      <div className="flex items-center justify-between">
        {saving ? <LoadingText text="Saving..." /> : <span className="text-base text-ink-gray-4">All changes saved</span>}
        <Button label="Save" disabled={saving} onClick={save} />
      </div>
    </div>
  );
}
