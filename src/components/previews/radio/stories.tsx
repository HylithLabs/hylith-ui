'use client';

// Radio example stories, ported from frappe-ui's Radio/stories/*.vue.
import { useState } from 'react';
import { Radio, RadioGroup } from '@/components/Radio';

export function Required() {
  const [plan, setPlan] = useState<string | number | boolean>();
  return (
    <RadioGroup value={plan} onValueChange={setPlan} label="Choose a plan" required className="w-96">
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
      <Radio value="enterprise" label="Enterprise" />
    </RadioGroup>
  );
}

export function SettingsList() {
  const [notify, setNotify] = useState<string | number | boolean>('all');
  return (
    <RadioGroup value={notify} onValueChange={setNotify} padded className="w-96">
      <Radio value="all" label="All new emails" />
      <Radio value="important" label="Important emails only" description="Only emails where you're mentioned or assigned." />
      <Radio value="off" label="Mail notifications off" disabled />
    </RadioGroup>
  );
}
