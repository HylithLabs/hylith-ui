'use client';

// Progress example stories, ported from frappe-ui's Progress/stories/*.vue.
// useIntervalFn -> setInterval; FormControl -> TextInput; lucide-* -> lucide-react.
import { useEffect, useRef, useState } from 'react';
import { Cloud, Circle, CircleCheck, ChevronUp, ChevronDown } from 'lucide-react';
import { Progress } from '@/components/Progress';
import { Button } from '@/components/Button';
import { TextInput } from '@/components/TextInput';
import { cn } from '@/lib/cn';

export function Animated() {
  const [value, setValue] = useState(0);
  const [active, setActive] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) return;
    timer.current = setInterval(() => {
      setValue((v) => {
        if (v + 10 >= 100) {
          setActive(false);
          return 100;
        }
        return v + 10;
      });
    }, 660);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [active]);

  return (
    <div className="grid w-full max-w-[400px] gap-4">
      <Progress value={value} label="Uploading" hint size="md" />
      <div className="flex gap-2">
        <Button variant="solid" disabled={active} onClick={() => { setValue(0); setActive(true); }}>
          {value === 100 ? 'Restart' : 'Start'}
        </Button>
        <Button disabled={!active} onClick={() => setActive(false)}>Pause</Button>
      </div>
    </div>
  );
}

export function Storage() {
  const usedGB = 700;
  const totalGB = 2048;
  const percent = Math.round((usedGB / totalGB) * 100);
  const fmt = (g: number) => (g >= 1024 ? `${g / 1024} TB` : `${g} GB`);
  return (
    <div className="w-full max-w-[240px]">
      <Progress value={percent} label="Storage" size="md" />
      <div className="mt-3.5 flex items-center gap-2">
        <Cloud className="size-4 shrink-0 text-ink-gray-5" aria-hidden="true" />
        <span className="text-base text-ink-gray-5">{fmt(usedGB)} of {fmt(totalGB)}</span>
        <Button className="ml-auto" variant="ghost" size="sm">Manage</Button>
      </div>
    </div>
  );
}

export function MultiStepForm() {
  const steps = ['Payment mode', 'Billing address', 'Review'];
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ cardNumber: '', cardholderName: '', city: '', postalCode: '' });
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const percent = ((step + 1) / steps.length) * 100;
  return (
    <div className="w-full max-w-[400px] rounded-7 border border-outline-gray-1 p-4">
      <Progress value={percent} label={steps[step]} intervals={steps.length} hint hintContent={<span className="text-base text-ink-gray-5">Step {step + 1} of {steps.length}</span>} />
      {step === 0 && (
        <div className="mt-6 flex flex-col gap-4">
          <TextInput label="Card number" placeholder="1234 5678 9012 3456" value={form.cardNumber} onValueChange={set('cardNumber')} />
          <TextInput label="Name on card" placeholder="Full name" value={form.cardholderName} onValueChange={set('cardholderName')} />
        </div>
      )}
      {step === 1 && (
        <div className="mt-6 flex flex-col gap-4">
          <TextInput label="City" placeholder="City" value={form.city} onValueChange={set('city')} />
          <TextInput label="Postal code" placeholder="Postal code" value={form.postalCode} onValueChange={set('postalCode')} />
        </div>
      )}
      {step === 2 && <p className="mt-6 text-p-sm text-ink-gray-7">Confirm your details to authorize the subscription charge.</p>}
      <div className="mt-6 flex justify-end gap-2">
        <Button disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
        <Button variant="solid" onClick={() => setStep((s) => (s === steps.length - 1 ? 0 : s + 1))}>
          {step === steps.length - 1 ? 'Confirm' : 'Save & Continue'}
        </Button>
      </div>
    </div>
  );
}

export function Onboarding() {
  const [steps, setSteps] = useState([
    { title: 'Upload file or folder', description: 'Add content to start organizing your workspace.', action: 'Upload', done: true },
    { title: 'Share a file or folder', description: "Share content with someone you'd like to collaborate with.", action: 'Share', done: false },
    { title: 'Create a shared folder', description: 'Keep files your team uses together in one place.', action: 'Create', done: false },
  ]);
  const [expanded, setExpanded] = useState<number | null>(1);
  const percent = Math.round((steps.filter((s) => s.done).length / steps.length) * 100);

  const complete = (i: number) => {
    setSteps((arr) => arr.map((s, n) => (n === i ? { ...s, done: true } : s)));
    const next = steps.findIndex((s, n) => n > i && !s.done);
    setExpanded(next === -1 ? null : next);
  };

  return (
    <div className="w-full max-w-[320px] rounded-7 bg-surface-base p-2.5 shadow-lg">
      <Progress value={percent} label="Get started with Hylith Drive" size="md" />
      <div className="mt-6 flex flex-col gap-1">
        {steps.map((step, index) => (
          <div key={step.title} className={cn('rounded-6 p-2', expanded === index && 'bg-surface-gray-1')}>
            <button type="button" className="flex w-full items-center gap-2 text-left" aria-expanded={expanded === index} onClick={() => setExpanded(expanded === index ? null : index)}>
              {step.done ? <CircleCheck className="size-4 shrink-0 text-ink-green-5" aria-hidden="true" /> : <Circle className="size-4 shrink-0 text-ink-gray-4" aria-hidden="true" />}
              <span className="flex-1 text-base text-ink-gray-8">{step.title}</span>
              {expanded === index ? <ChevronUp className="size-4 shrink-0" aria-hidden="true" /> : <ChevronDown className="size-4 shrink-0" aria-hidden="true" />}
            </button>
            {expanded === index && (
              <div className="mt-1 px-6">
                <p className="text-p-sm text-ink-gray-6">{step.description}</p>
                <Button className="mt-2" variant="solid" size="sm" onClick={() => complete(index)}>{step.action}</Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
