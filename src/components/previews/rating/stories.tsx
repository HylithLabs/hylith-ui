'use client';

// Rating example stories, ported from frappe-ui's Rating/stories/*.vue.
import { useState } from 'react';
import { Flame } from 'lucide-react';
import { Rating } from '@/components/Rating';
import { Textarea } from '@/components/Textarea';
import { Button } from '@/components/Button';
import { cn } from '@/lib/cn';

export function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && rating === 0 ? 'Pick a rating to post your review.' : '';
  return (
    <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
      <Rating value={rating} onValueChange={setRating} label="Overall rating" description="Click a selected star again to clear it." size="md" required error={error} />
      <Textarea value={review} onValueChange={setReview} label="Your review" placeholder="What did you like or dislike?" />
      <Button variant="solid" type="submit" className="self-start">Post review</Button>
    </form>
  );
}

export function HalfStep() {
  const [score, setScore] = useState(3.5);
  return (
    <div className="flex items-end gap-3">
      <Rating value={score} onValueChange={setScore} step={0.5} size="lg" label="Your score" />
      <span className="flex h-6 items-center text-base tabular-nums text-ink-gray-7">{score.toFixed(1)} / 5</span>
    </div>
  );
}

export function CustomIcon() {
  const [spice, setSpice] = useState(2);
  const levels = ['Not rated', 'Mild', 'Medium', 'Hot'];
  return (
    <div className="flex items-end gap-3">
      <Rating value={spice} onValueChange={setSpice} icon={<Flame fill="currentColor" className="rating-icon" />} max={3} size="md" label="Spice level" />
      <span className="flex h-5 items-center text-base text-ink-gray-7">{levels[spice]}</span>
    </div>
  );
}

export function CustomSlot() {
  const [mood, setMood] = useState(3);
  const moods = ['😞', '🙁', '😐', '🙂', '😊'];
  return (
    <Rating
      value={mood}
      onValueChange={setMood}
      label="How was your day?"
      size="lg"
      renderIcon={({ index, value, previewValue }) => (
        <span className={cn('text-3xl leading-none transition-transform', index === (previewValue ?? value) ? 'scale-110' : 'opacity-40')}>
          {moods[index - 1]}
        </span>
      )}
    />
  );
}
