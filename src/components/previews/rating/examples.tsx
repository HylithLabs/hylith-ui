'use client';

import { ComponentPreview } from '../playground';
import { ReviewForm, HalfStep, CustomIcon, CustomSlot } from './stories';

export function RatingReviewForm() {
  return (
    <ComponentPreview minHeight="220px" code={`<Rating value={rating} onValueChange={setRating}
  label="Overall rating"
  description="Click a selected star again to clear it."
  size="md" required error={error}
/>`}>
      <ReviewForm />
    </ComponentPreview>
  );
}

export function RatingHalfStep() {
  return (
    <ComponentPreview code={`<Rating value={score} onValueChange={setScore} step={0.5} size="lg" label="Your score" />`}>
      <HalfStep />
    </ComponentPreview>
  );
}

export function RatingCustomIcon() {
  return (
    <ComponentPreview code={`<Rating value={spice} onValueChange={setSpice}
  icon={<Flame fill="currentColor" className="rating-icon" />}
  max={3} size="md" label="Spice level"
/>`}>
      <CustomIcon />
    </ComponentPreview>
  );
}

export function RatingCustomSlot() {
  return (
    <ComponentPreview code={`<Rating value={mood} onValueChange={setMood} label="How was your day?" size="lg"
  renderIcon={({ index, value, previewValue }) => (
    <span className={index === (previewValue ?? value) ? 'scale-110' : 'opacity-40'}>
      {moods[index - 1]}
    </span>
  )}
/>`}>
      <CustomSlot />
    </ComponentPreview>
  );
}
