'use client';

// Tabs example stories, ported from frappe-ui's Tabs/stories/*.vue (composed +
// shorthand). Route mode and trigger prefix/suffix slots are not yet ported.
import { useState } from 'react';
import { Activity, Mail, Phone, CircleCheck, FileText, File, Search, Inbox, House, Users, Settings } from 'lucide-react';
import { Tabs, TabList, TabTrigger, TabPanel } from '@/components/Tabs';

export function Underline() {
  const [tab, setTab] = useState<string | number>('emails');
  const tabs = [
    { value: 'activity', label: 'Activity', icon: <Activity /> },
    { value: 'emails', label: 'Emails', icon: <Mail /> },
    { value: 'calls', label: 'Calls', icon: <Phone /> },
    { value: 'tasks', label: 'Tasks', icon: <CircleCheck /> },
    { value: 'notes', label: 'Notes', icon: <FileText /> },
    { value: 'files', label: 'Files', icon: <File /> },
  ];
  return (
    <div className="w-full max-w-2xl">
      <Tabs value={tab} onValueChange={setTab}>
        <TabList>
          {tabs.map((t) => (
            <TabTrigger key={String(t.value)} value={t.value} label={t.label} iconLeft={t.icon} />
          ))}
        </TabList>
        {tabs.map((t) => (
          <TabPanel key={String(t.value)} value={t.value}>
            <div className="py-4 text-base text-ink-gray-7">{t.label} content for this record shows up here.</div>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
}

export function IconRail() {
  const [tab, setTab] = useState<string | number>('home');
  const tabs = [
    { value: 'search', label: 'Search', icon: <Search /> },
    { value: 'inbox', label: 'Inbox', icon: <Inbox /> },
    { value: 'home', label: 'Home', icon: <House /> },
    { value: 'people', label: 'People', icon: <Users /> },
    { value: 'settings', label: 'Settings', icon: <Settings /> },
  ];
  return (
    <Tabs value={tab} onValueChange={setTab} vertical className="flex gap-4">
      <TabList>
        {tabs.map((t) => (
          <TabTrigger key={String(t.value)} value={t.value} label={t.label} icon={t.icon} />
        ))}
      </TabList>
      {tabs.map((t) => (
        <TabPanel key={String(t.value)} value={t.value}>
          <div className="w-40 p-4 text-base text-ink-gray-7">{t.label} panel</div>
        </TabPanel>
      ))}
    </Tabs>
  );
}

export function Shorthand() {
  const [tab, setTab] = useState<string | number>('discussions');
  const tabs = [
    { value: 'discussions', label: 'Discussions' },
    { value: 'pages', label: 'Pages' },
    { value: 'tasks', label: 'Tasks' },
  ];
  const content: Record<string, string> = {
    discussions: 'Discussions for this project show up here.',
    pages: 'Pages for this project show up here.',
    tasks: 'Tasks for this project show up here.',
  };
  return (
    <div className="w-full max-w-md">
      <Tabs
        value={tab}
        onValueChange={setTab}
        tabs={tabs}
        variant="subtle"
        className="rounded-4 border border-outline-gray-2 p-2"
        renderPanel={(t) => <div className="px-2 py-4 text-base text-ink-gray-7">{content[String(t.value)]}</div>}
      />
    </div>
  );
}
