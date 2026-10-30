'use client';

// Textarea example stories, ported from frappe-ui's Textarea/stories/*.vue.
import { useState } from 'react';
import { Textarea } from '@/components/Textarea';
import { Button } from '@/components/Button';

export function CommentBox() {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<string[]>([]);
  const post = () => {
    setComments((c) => [...c, comment.trim()]);
    setComment('');
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {comments.map((text, i) => (
        <p key={i} className="rounded-4 bg-surface-gray-2 px-3 py-2 text-p-sm text-ink-gray-8">
          {text}
        </p>
      ))}
      <Textarea
        variant="outline"
        rows={3}
        placeholder="Add a comment"
        aria-label="Comment"
        value={comment}
        onValueChange={setComment}
      />
      <Button variant="solid" className="self-end" disabled={!comment.trim()} onClick={post}>
        Comment
      </Button>
    </div>
  );
}

export function Bio() {
  const limit = 160;
  const [bio, setBio] = useState('Designer at a small studio. I write about type and layout.');
  const left = limit - bio.length;
  const error = left < 0 ? `Shorten your bio by ${-left} characters.` : '';
  return (
    <Textarea
      label="Bio"
      description={`${left} characters left`}
      error={error}
      rows={4}
      className="w-full max-w-md"
      value={bio}
      onValueChange={setBio}
    />
  );
}
