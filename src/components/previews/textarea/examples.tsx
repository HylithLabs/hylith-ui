'use client';

import { ComponentPreview } from '../playground';
import { CommentBox, Bio } from './stories';

export function TextareaCommentBox() {
  return (
    <ComponentPreview
      code={`<Textarea
  variant="outline"
  rows={3}
  placeholder="Add a comment"
  aria-label="Comment"
  value={comment}
  onValueChange={setComment}
/>
<Button variant="solid" disabled={!comment.trim()} onClick={post}>Comment</Button>`}
    >
      <CommentBox />
    </ComponentPreview>
  );
}

export function TextareaBio() {
  return (
    <ComponentPreview
      code={`const left = 160 - bio.length
const error = left < 0 ? \`Shorten your bio by \${-left} characters.\` : ''

<Textarea
  label="Bio"
  description={\`\${left} characters left\`}
  error={error}
  rows={4}
  value={bio}
  onValueChange={setBio}
/>`}
    >
      <Bio />
    </ComponentPreview>
  );
}
