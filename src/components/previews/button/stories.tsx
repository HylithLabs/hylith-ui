// The Button example stories, ported 1:1 from frappe-ui's Button/stories/*.vue
// (MIT). lucide-* icon classes become lucide-react components; the #suffix slot
// becomes the `suffix` prop.
import {
  Plus,
  ChevronDown,
  ChevronRight,
  EyeOff,
  ListFilter,
  ArrowUpDown,
  Ellipsis,
  Calendar,
  Clock,
  Video,
  X,
  Download,
  CornerUpRight,
  Share2,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/Button';

export function SectionControls() {
  return (
    <div className="flex w-full max-w-[1100px] items-center gap-8">
      <div className="flex flex-1 items-center gap-1.5">
        <Button>Lead owner</Button>
        <Button iconRight={<ChevronDown />}>Status</Button>
        <Button iconRight={<ChevronDown />}>Organisation</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button iconLeft={<EyeOff />}>Columns</Button>
        <Button
          iconLeft={<ListFilter />}
          suffix={
            <span className="inline-flex h-4.5 items-center justify-center rounded-1 bg-surface-base px-1.5 text-xs text-ink-gray-7 shadow-sm ring-1 ring-black/5">
              1
            </span>
          }
        >
          Filter
        </Button>
        <Button iconLeft={<ArrowUpDown />}>Sort</Button>
        <Button icon={<Ellipsis />} label="More" />
      </div>
    </div>
  );
}

export function SectionAction() {
  return (
    <div className="flex w-full max-w-[352px] items-center gap-2 p-3">
      <Button variant="ghost" iconLeft={<ChevronDown />} className="-ml-2 font-medium">
        Contacts
      </Button>
      <div className="flex-1" />
      <Button iconLeft={<Plus />}>Add contact</Button>
    </div>
  );
}

export function SelectionToolbar() {
  return (
    <div className="inline-flex items-center gap-3.5 rounded-6 bg-surface-base p-1.5 shadow-[0px_0px_1.5px_rgba(0,0,0,0.16),0px_2px_5px_rgba(0,0,0,0.14)]">
      <Button variant="ghost" iconLeft={<X />}>
        2 selected
      </Button>
      <div className="h-5 border-l border-outline-gray-1" />
      <div className="flex items-center gap-1">
        <Button variant="ghost" iconLeft={<Download />}>
          Download
        </Button>
        <Button variant="ghost" iconLeft={<CornerUpRight />}>
          Move
        </Button>
        <Button variant="ghost" iconLeft={<Share2 />}>
          Share
        </Button>
        <Button variant="ghost" theme="red" iconLeft={<Trash2 />}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export function InlineActions() {
  return (
    <div className="flex items-center gap-2">
      <Button>Join</Button>
      <Button variant="solid">Reschedule</Button>
    </div>
  );
}

export function StackedActions() {
  return (
    <div className="flex w-58 flex-col items-stretch gap-2">
      <Button className="w-full">Join</Button>
      <Button variant="solid" className="w-full">
        Reschedule
      </Button>
    </div>
  );
}

export function LiveClassCard() {
  return (
    <div className="flex w-96 flex-col gap-6 rounded-6 bg-surface-base p-4 shadow-[0px_0px_0.75px_rgba(0,0,0,0.16),0px_2px_2.5px_rgba(0,0,0,0.14)]">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <p className="text-md-semibold text-ink-gray-7">Frappe january - 2023</p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-base text-ink-gray-7">
              <Calendar className="size-4" aria-hidden="true" />
              <span>Wed, Dec 27, 2023</span>
            </div>
            <div className="flex items-center gap-2 text-base text-ink-gray-7">
              <Clock className="size-4" aria-hidden="true" />
              <span>03:45 PM - 04:15 PM (30 min)</span>
            </div>
          </div>
        </div>
        <p className="text-base leading-normal text-ink-gray-7">
          Digital products are more abstract and complex than any product we&rsquo;v&hellip;
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button className="flex-1">Start</Button>
        <Button variant="solid" className="flex-1" iconLeft={<Video />}>
          Join
        </Button>
      </div>
    </div>
  );
}
