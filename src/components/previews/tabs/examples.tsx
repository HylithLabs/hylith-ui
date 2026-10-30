'use client';

import { ComponentPreview } from '../playground';
import { Underline, IconRail, Shorthand } from './stories';

export function TabsUnderline() {
  return (
    <ComponentPreview minHeight="160px" code={`<Tabs value={tab} onValueChange={setTab}>
  <TabList>
    <TabTrigger value="emails" label="Emails" iconLeft={<Mail />} />
    {/* … */}
  </TabList>
  <TabPanel value="emails">…</TabPanel>
</Tabs>`}>
      <Underline />
    </ComponentPreview>
  );
}

export function TabsIconRail() {
  return (
    <ComponentPreview minHeight="180px" code={`<Tabs value={tab} onValueChange={setTab} vertical className="flex gap-4">
  <TabList>
    <TabTrigger value="home" label="Home" icon={<House />} />
    {/* icon-only triggers */}
  </TabList>
  <TabPanel value="home">…</TabPanel>
</Tabs>`}>
      <IconRail />
    </ComponentPreview>
  );
}

export function TabsShorthand() {
  return (
    <ComponentPreview minHeight="180px" code={`<Tabs
  value={tab}
  onValueChange={setTab}
  tabs={[{ value: 'discussions', label: 'Discussions' }, …]}
  variant="subtle"
  renderPanel={(t) => <div>{content[t.value]}</div>}
/>`}>
      <Shorthand />
    </ComponentPreview>
  );
}
