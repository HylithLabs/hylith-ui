'use client';

import { ComponentPreview } from '../playground';
import { Animated, Storage, MultiStepForm, Onboarding } from './stories';

export function ProgressAnimated() {
  return (
    <ComponentPreview code={`<Progress value={value} label="Uploading" hint size="md" />`}>
      <Animated />
    </ComponentPreview>
  );
}

export function ProgressStorage() {
  return (
    <ComponentPreview code={`<Progress value={34} label="Storage" size="md" />
{/* usage details below the bar */}`}>
      <Storage />
    </ComponentPreview>
  );
}

export function ProgressOnboarding() {
  return (
    <ComponentPreview minHeight="280px" code={`const percent = (doneCount / steps.length) * 100

<Progress value={percent} label="Get started" size="md" />`}>
      <Onboarding />
    </ComponentPreview>
  );
}

export function ProgressMultiStepForm() {
  return (
    <ComponentPreview minHeight="320px" code={`<Progress value={percent} label={steps[step]} intervals={steps.length}
  hint hintContent={<span>Step {step + 1} of {steps.length}</span>}
/>`}>
      <MultiStepForm />
    </ComponentPreview>
  );
}
