'use client';

import { ComponentPreview } from '../playground';
import { Icons, Toolbar } from './stories';

export function SwitchIcons() {
  return (
    <ComponentPreview
      code={`<Switch icon={<Bell />} label="Notifications" />
<Switch
  icon={<Mail />}
  label="Email digest"
  description="A weekly summary delivered every Friday."
/>`}
    >
      <Icons />
    </ComponentPreview>
  );
}

export function SwitchToolbar() {
  return (
    <ComponentPreview
      code={`const [showActivity, setShowActivity] = useState(true)

<Switch checked={showActivity} onCheckedChange={setShowActivity} label="Show activity" />
<Button variant="subtle" iconLeft={<Settings2 />} label="Customize" />
<Button variant="solid" iconRight={<ChevronDown />} label="New" />`}
    >
      <Toolbar />
    </ComponentPreview>
  );
}
