'use client';

// One ready-to-drop preview per Button example, each pairing the live story
// with its source for "View Code" — mirrors frappe-ui's
// <ComponentPreview name='Button-*' /> tags.
import { ComponentPreview } from '../playground';
import {
  SectionControls,
  SectionAction,
  SelectionToolbar,
  InlineActions,
  StackedActions,
  LiveClassCard,
} from './stories';

export function ButtonSectionControls() {
  return (
    <ComponentPreview
      code={`<div className="flex items-center gap-8">
  <div className="flex flex-1 items-center gap-1.5">
    <Button>Lead owner</Button>
    <Button iconRight={<ChevronDown />}>Status</Button>
    <Button iconRight={<ChevronDown />}>Organisation</Button>
  </div>
  <div className="flex items-center gap-2">
    <Button iconLeft={<EyeOff />}>Columns</Button>
    <Button iconLeft={<ListFilter />} suffix={<Badge>1</Badge>}>Filter</Button>
    <Button iconLeft={<ArrowUpDown />}>Sort</Button>
    <Button icon={<Ellipsis />} label="More" />
  </div>
</div>`}
    >
      <SectionControls />
    </ComponentPreview>
  );
}

export function ButtonSectionAction() {
  return (
    <ComponentPreview
      code={`<div className="flex w-full max-w-[352px] items-center gap-2 p-3">
  <Button variant="ghost" iconLeft={<ChevronDown />} className="-ml-2 font-medium">
    Contacts
  </Button>
  <div className="flex-1" />
  <Button iconLeft={<Plus />}>Add contact</Button>
</div>`}
    >
      <SectionAction />
    </ComponentPreview>
  );
}

export function ButtonSelectionToolbar() {
  return (
    <ComponentPreview
      code={`<div className="inline-flex items-center gap-3.5 rounded-6 bg-surface-base p-1.5 shadow-lg">
  <Button variant="ghost" iconLeft={<X />}>2 selected</Button>
  <div className="h-5 border-l border-outline-gray-1" />
  <div className="flex items-center gap-1">
    <Button variant="ghost" iconLeft={<Download />}>Download</Button>
    <Button variant="ghost" iconLeft={<CornerUpRight />}>Move</Button>
    <Button variant="ghost" iconLeft={<Share2 />}>Share</Button>
    <Button variant="ghost" theme="red" iconLeft={<Trash2 />}>Delete</Button>
  </div>
</div>`}
    >
      <SelectionToolbar />
    </ComponentPreview>
  );
}

export function ButtonInlineActions() {
  return (
    <ComponentPreview
      code={`<div className="flex items-center gap-2">
  <Button>Join</Button>
  <Button variant="solid">Reschedule</Button>
</div>`}
    >
      <InlineActions />
    </ComponentPreview>
  );
}

export function ButtonStackedActions() {
  return (
    <ComponentPreview
      code={`<div className="flex w-58 flex-col items-stretch gap-2">
  <Button className="w-full">Join</Button>
  <Button variant="solid" className="w-full">Reschedule</Button>
</div>`}
    >
      <StackedActions />
    </ComponentPreview>
  );
}

export function ButtonLiveClassCard() {
  return (
    <ComponentPreview
      code={`<div className="flex items-center gap-2">
  <Button className="flex-1">Start</Button>
  <Button variant="solid" className="flex-1" iconLeft={<Video />}>Join</Button>
</div>`}
    >
      <LiveClassCard />
    </ComponentPreview>
  );
}
