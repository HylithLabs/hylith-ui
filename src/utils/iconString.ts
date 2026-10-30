/**
 * Helpers for classifying icon-name strings. Ported from frappe-ui's
 * utils/iconString.ts.
 *
 * Two flavors of string are supported:
 * - `lucide-*` — rendered as the matching lucide-react icon.
 * - Emoji / symbol glyphs — rendered as plain text.
 *
 * Anything else renders nothing and, in dev, warns once per (component, prop).
 */

export function isLucideIconString(icon: unknown): icon is string {
  return typeof icon === 'string' && icon.startsWith('lucide-');
}

export function isEmojiIconString(icon: unknown): icon is string {
  if (typeof icon !== 'string' || !icon) return false;
  if (icon.startsWith('lucide-')) return false;
  return !/[a-zA-Z0-9]/.test(icon);
}

const warnedIconStrings = new Set<string>();

export function warnUnsupportedIconString(component: string, prop: string, value: unknown) {
  if (typeof value !== 'string' || !value) return;
  if (isLucideIconString(value)) return;
  if (isEmojiIconString(value)) return;
  if (process.env.NODE_ENV === 'production') return;
  const key = `${component}.${prop}`;
  if (warnedIconStrings.has(key)) return;
  warnedIconStrings.add(key);
  console.warn(
    `[hylith-ui] ${component}.${prop}="${value}" is not a supported icon string — use a lucide-* string (e.g. "lucide-${value}") or a component. The icon will not render.`,
  );
}
