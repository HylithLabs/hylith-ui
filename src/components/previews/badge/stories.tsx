// Badge example stories, ported 1:1 from frappe-ui's Badge/stories/*.vue.
// lucide-* icon classes become lucide-react components; #prefix -> prefix prop.
import { Calendar, Timer, Play, StickyNote, Mail, SmilePlus, Circle } from 'lucide-react';
import { Badge } from '@/components/Badge';
import type { BadgeProps } from '@/components/Badge/types';

export function EventStatus() {
  return (
    <div className="w-96 rounded-r-5 border-l-2 border-outline-gray-3 px-3 py-2 transition-colors hover:bg-surface-gray-1">
      <Badge theme="red" size="md" prefix={<Mail aria-hidden="true" />}>
        Awaiting response
      </Badge>
      <p className="mt-2 text-base-medium leading-relaxed text-ink-gray-8">Supply Chain Sync</p>
      <p className="text-sm leading-relaxed text-ink-gray-6">2:30 PM - 3:00 PM</p>
    </div>
  );
}

export function CallMeta() {
  return (
    <div className="w-[28rem]">
      <p className="mb-2 text-base-medium text-ink-gray-8">Outbound Call</p>
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge prefix={<Calendar aria-hidden="true" />}>May 16, Friday</Badge>
        <Badge prefix={<Timer aria-hidden="true" />}>32:48</Badge>
        <Badge prefix={<Play aria-hidden="true" />}>Listen</Badge>
        <Badge prefix={<StickyNote aria-hidden="true" />}>Note</Badge>
      </div>
    </div>
  );
}

const leads: { name: string; owner: string; status: string; theme: BadgeProps['theme']; dotClass: string; value: string }[] = [
  { name: 'Acme Corp', owner: 'Jane Cooper', status: 'Qualified', theme: 'green', dotClass: 'bg-surface-green-7', value: '$24.5k' },
  { name: 'Globex', owner: 'Sammy Well', status: 'In Progress', theme: 'blue', dotClass: 'bg-surface-blue-7', value: '$18.2k' },
  { name: 'Initech', owner: 'Brian Robinson', status: 'On Hold', theme: 'amber', dotClass: 'bg-surface-amber-7', value: '$9.8k' },
  { name: 'Soylent', owner: 'Matt Clinton', status: 'Lost', theme: 'red', dotClass: 'bg-surface-red-7', value: '$4.1k' },
  { name: 'Umbrella', owner: 'Jane Cooper', status: 'New', theme: 'gray', dotClass: 'bg-surface-gray-8', value: '$12.0k' },
];

export function ListStatus() {
  const cols = 'grid grid-cols-[minmax(0,1fr)_7.5rem_6.5rem_5rem] gap-3';
  return (
    <div className="w-full max-w-[640px] overflow-hidden rounded-6 border border-outline-gray-1 bg-surface-base shadow-sm">
      <div className="flex items-center justify-between border-b border-outline-gray-1 px-3 py-2.5">
        <h3 className="m-0 text-base-medium text-ink-gray-8">Lead pipeline</h3>
        <Badge theme="gray" variant="outline">5 leads</Badge>
      </div>
      <div className={`${cols} border-b border-outline-gray-1 bg-surface-gray-1 px-3 py-1.5 text-sm-medium text-ink-gray-5`}>
        <span>Company</span>
        <span>Owner</span>
        <span>Status</span>
        <span>Value</span>
      </div>
      <div className="divide-y divide-outline-gray-1">
        {leads.map((lead) => (
          <div key={lead.name} className={`${cols} items-center px-3 py-2 transition-colors hover:bg-surface-gray-1`}>
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex size-6 shrink-0 items-center justify-center rounded-4 bg-surface-gray-2 text-xs-medium text-ink-gray-6">
                {lead.name.slice(0, 1)}
              </div>
              <span className="truncate text-sm text-ink-gray-8">{lead.name}</span>
            </div>
            <span className="truncate text-sm text-ink-gray-6">{lead.owner}</span>
            <Badge theme={lead.theme} className="justify-self-start" prefix={<span className={`size-1 rounded-full ${lead.dotClass}`} />}>
              {lead.status}
            </Badge>
            <span className="text-sm-medium text-ink-gray-7">{lead.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RowTags() {
  return (
    <div className="flex w-full max-w-[640px] flex-col divide-y divide-outline-gray-1">
      <div className="flex items-center gap-3 py-2.5">
        <Circle className="size-4 text-ink-gray-4" aria-hidden="true" />
        <span className="flex-1 text-base text-ink-gray-8">Hyper-verge landing page</span>
        <div className="flex items-center gap-1.5">
          <Badge theme="green">App</Badge>
          <Badge theme="amber">Frappe</Badge>
          <Badge>+2</Badge>
        </div>
        <Badge theme="red" prefix={<Calendar aria-hidden="true" />}>23 Feb</Badge>
      </div>
      <div className="flex items-center gap-3 py-2.5">
        <Circle className="size-4 text-ink-gray-4" aria-hidden="true" />
        <span className="flex-1 text-base text-ink-gray-8">Client feedback</span>
        <div className="flex items-center gap-1.5">
          <Badge theme="red">Opensource</Badge>
          <Badge>+3</Badge>
        </div>
        <Badge theme="red" prefix={<Calendar aria-hidden="true" />}>28 Feb</Badge>
      </div>
    </div>
  );
}

const reactions = [
  { emoji: '😄', count: 12 },
  { emoji: '🍩', count: 8 },
  { emoji: '🔥', count: 7 },
];

export function Reactions() {
  return (
    <div className="w-[28rem]">
      <p className="text-base text-ink-gray-8">
        The words breathing and ventilation are hyponyms, not synonyms, of respiration.
      </p>
      <div className="mt-2 flex items-center gap-1.5">
        {reactions.map((r) => (
          <Badge key={r.emoji} size="md" prefix={<span className="text-sm leading-none">{r.emoji}</span>}>
            {r.count}
          </Badge>
        ))}
        <button
          type="button"
          className="inline-flex h-5 items-center justify-center rounded-full px-1.5 text-ink-gray-5 hover:bg-surface-gray-2"
          aria-label="Add reaction"
        >
          <SmilePlus className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
