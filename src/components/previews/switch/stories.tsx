'use client';

// Switch example stories, ported from frappe-ui's Switch/stories/*.vue.
// lucide-* classes -> lucide-react. `padded` is not yet ported, so the toolbar
// story uses a plain labeled switch.
import { useState } from 'react';
import { Bell, Mail, Settings2, ChevronDown } from 'lucide-react';
import { Switch } from '@/components/Switch';
import { Button } from '@/components/Button';

export function Icons() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Switch icon={<Bell />} label="Notifications" defaultChecked className="w-full" />
      <Switch
        icon={<Mail />}
        label="Email digest"
        description="A weekly summary delivered every Friday."
        defaultChecked
        className="w-full"
      />
    </div>
  );
}

export function Toolbar() {
  const [showActivity, setShowActivity] = useState(true);
  return (
    <div className="flex items-center gap-2">
      <Switch checked={showActivity} onCheckedChange={setShowActivity} label="Show activity" />
      <Button variant="subtle" iconLeft={<Settings2 />} label="Customize" />
      <Button variant="solid" iconRight={<ChevronDown />} label="New" />
    </div>
  );
}
