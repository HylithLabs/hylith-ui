import { Spinner } from '../Spinner';
import type { LoadingTextProps } from './types';

// Ported from frappe-ui's LoadingText.vue.
export function LoadingText({ text = 'Loading...' }: LoadingTextProps) {
  return (
    <div className="flex items-center text-base text-ink-gray-4">
      <Spinner className="-ml-1 mr-2 h-3 w-3" /> {text}
    </div>
  );
}
