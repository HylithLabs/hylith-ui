'use client';

// One ready-to-drop preview per Badge example — mirrors frappe-ui's
// <ComponentPreview name='Badge-*' /> tags.
import { ComponentPreview } from '../playground';
import { EventStatus, CallMeta, ListStatus, RowTags, Reactions } from './stories';

export function BadgeEventStatus() {
  return (
    <ComponentPreview
      code={`<Badge theme="red" size="md" prefix={<Mail />}>
  Awaiting response
</Badge>`}
    >
      <EventStatus />
    </ComponentPreview>
  );
}

export function BadgeCallMeta() {
  return (
    <ComponentPreview
      code={`<Badge prefix={<Calendar />}>May 16, Friday</Badge>
<Badge prefix={<Timer />}>32:48</Badge>
<Badge prefix={<Play />}>Listen</Badge>
<Badge prefix={<StickyNote />}>Note</Badge>`}
    >
      <CallMeta />
    </ComponentPreview>
  );
}

export function BadgeListStatus() {
  return (
    <ComponentPreview
      minHeight="320px"
      code={`<Badge theme="gray" variant="outline">5 leads</Badge>
{/* per row */}
<Badge theme={lead.theme} prefix={<span className={\`size-1 rounded-full \${lead.dotClass}\`} />}>
  {lead.status}
</Badge>`}
    >
      <ListStatus />
    </ComponentPreview>
  );
}

export function BadgeRowTags() {
  return (
    <ComponentPreview
      code={`<Badge theme="green">App</Badge>
<Badge theme="amber">Frappe</Badge>
<Badge>+2</Badge>
<Badge theme="red" prefix={<Calendar />}>23 Feb</Badge>`}
    >
      <RowTags />
    </ComponentPreview>
  );
}

export function BadgeReactions() {
  return (
    <ComponentPreview
      code={`<Badge size="md" prefix={<span className="text-sm leading-none">😄</span>}>
  12
</Badge>`}
    >
      <Reactions />
    </ComponentPreview>
  );
}
