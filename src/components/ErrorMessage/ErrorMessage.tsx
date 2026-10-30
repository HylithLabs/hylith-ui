'use client';

import { useEffect, useState } from 'react';
import { errorLines } from '../InputLabeling/labeling';
import type { ErrorMessageProps } from './types';

// Ported from frappe-ui's ErrorMessage.vue. DOMPurify needs a DOM, so the
// server (and the first client paint) escapes. The client then sanitizes,
// which keeps markup such as <b> and strips scripts.

const escapeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(line: string) {
  return line.replace(/[&<>"']/g, (char) => escapeMap[char]);
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  const lines = errorLines(message);
  const escaped = lines.map(escapeHtml).join('\n');
  const linesKey = JSON.stringify(lines);
  const [source, setSource] = useState(escaped);
  const [html, setHtml] = useState(escaped);

  if (escaped !== source) {
    setSource(escaped);
    setHtml(escaped);
  }

  useEffect(() => {
    const current = JSON.parse(linesKey) as string[];
    let cancelled = false;
    import('dompurify').then(({ default: DOMPurify }) => {
      if (cancelled || !DOMPurify.isSupported) return;
      setHtml(current.map((line) => DOMPurify.sanitize(line)).join('\n'));
    });
    return () => {
      cancelled = true;
    };
  }, [linesKey]);

  if (!lines.length) return null;

  return (
    <div
      className="whitespace-pre-line text-sm text-ink-red-7"
      role="alert"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
