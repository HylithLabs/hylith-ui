'use client';

import { ComponentPreview } from '../playground';
import { Required, SettingsList } from './stories';

export function RadioRequired() {
  return (
    <ComponentPreview code={`<RadioGroup value={plan} onValueChange={setPlan} label="Choose a plan" required>
  <Radio value="free" label="Free" />
  <Radio value="pro" label="Pro" />
  <Radio value="enterprise" label="Enterprise" />
</RadioGroup>`}>
      <Required />
    </ComponentPreview>
  );
}

export function RadioSettingsList() {
  return (
    <ComponentPreview code={`<RadioGroup value={notify} onValueChange={setNotify} padded>
  <Radio value="all" label="All new emails" />
  <Radio value="important" label="Important emails only"
    description="Only emails where you're mentioned or assigned." />
  <Radio value="off" label="Mail notifications off" disabled />
</RadioGroup>`}>
      <SettingsList />
    </ComponentPreview>
  );
}
